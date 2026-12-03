import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const BoundingBoxSchema = Schema.Array(Schema.Number).annotate({
  description:
    'Quadrangle bounding box, with coordinates in original image. The eight numbers represent the four points (x-coordinate, y-coordinate from the left-top corner of the image) of the detected rectangle from the left-top corner in the clockwise direction. For images, coordinates are in pixels. For PDF, coordinates are in inches.',
})

export type BoundingBox = Schema.Schema.Type<typeof BoundingBoxSchema>

export const ComputerVisionErrorSchema = Schema.Struct({
  code: Schema.Literals([
    'InvalidImageFormat',
    'UnsupportedMediaType',
    'InvalidImageUrl',
    'NotSupportedFeature',
    'NotSupportedImage',
    'Timeout',
    'InternalServerError',
    'InvalidImageSize',
    'BadArgument',
    'DetectFaceError',
    'NotSupportedLanguage',
    'InvalidThumbnailSize',
    'InvalidDetails',
    'InvalidModel',
    'CancelledRequest',
    'NotSupportedVisualFeature',
    'FailedToProcess',
    'Unspecified',
    'StorageException',
  ]).annotate({ description: 'The error code.' }),
  message: Schema.String.annotate({
    description: 'A message explaining the error reported by the service.',
  }),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique request identifier.' }),
  ),
}).annotate({ description: 'Details about the API request error.' })

export type ComputerVisionError = Schema.Schema.Type<typeof ComputerVisionErrorSchema>

export const ImageUrlSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
})

export type ImageUrl = Schema.Schema.Type<typeof ImageUrlSchema>

export const WordSchema = Schema.Struct({
  boundingBox: BoundingBoxSchema,
  confidence: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['High', 'Low'])).annotate({
      description: 'Qualitative confidence measure.',
    }),
  ),
  text: Schema.String.annotate({ description: 'The text content of the word.' }),
}).annotate({ description: 'An object representing a recognized word.' })

export type Word = Schema.Schema.Type<typeof WordSchema>

export const LineSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(BoundingBoxSchema),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text content of the line.' }),
  ),
  words: Schema.optionalKey(
    Schema.Array(WordSchema).annotate({ description: 'List of words in the text line.' }),
  ),
}).annotate({ description: 'An object representing a recognized text line.' })

export type Line = Schema.Schema.Type<typeof LineSchema>

export const OperationStatusSchema = Schema.Literals([
  'NotStarted',
  'Running',
  'Failed',
  'Succeeded',
]).annotate({ description: 'Status code of the text operation.' })

export type OperationStatus = Schema.Schema.Type<typeof OperationStatusSchema>

export const TextRecognitionResultSchema = Schema.Struct({
  clockwiseOrientation: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The orientation of the image in degrees in the clockwise direction. Range between [0, 360).',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The height of the image in pixels or the PDF in inches.',
    }),
  ),
  lines: Schema.Array(LineSchema).annotate({ description: 'A list of recognized text lines.' }),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The 1-based page number of the recognition result.',
    }),
  ),
  unit: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['pixel', 'inch'])).annotate({
      description:
        "The unit used in the Width, Height and BoundingBox. For images, the unit is 'pixel'. For PDF, the unit is 'inch'.",
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The width of the image in pixels or the PDF in inches.',
    }),
  ),
}).annotate({ description: 'An object representing a recognized text region' })

export type TextRecognitionResult = Schema.Schema.Type<typeof TextRecognitionResultSchema>

export const ReadOperationResultSchema = Schema.Struct({
  recognitionResults: Schema.optionalKey(
    Schema.Array(TextRecognitionResultSchema).annotate({
      description: 'An array of text recognition result of the read operation.',
    }),
  ),
  status: Schema.optionalKey(OperationStatusSchema),
}).annotate({ description: 'OCR result of the read operation.' })

export type ReadOperationResult = Schema.Schema.Type<typeof ReadOperationResultSchema>

export const TextOperationResultSchema = Schema.Struct({
  recognitionResult: Schema.optionalKey(TextRecognitionResultSchema),
  status: Schema.optionalKey(OperationStatusSchema),
}).annotate({ description: 'Result of recognition text operation.' })

export type TextOperationResult = Schema.Schema.Type<typeof TextOperationResultSchema>

export const EndpointParamsSchema = Schema.String
export const TextRecognitionModeParamsSchema = Schema.Literals(['Handwritten', 'Printed'])

export const ApimKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const ImageUrlRequestBody = {
  content: { 'application/json': { schema: ImageUrlSchema } },
  description: 'A JSON document with a URL pointing to the image that is to be analyzed.',
  required: true,
  'x-ms-client-flatten': true,
  'x-ms-parameter-location': 'method',
}
export const RecognizeTextInStreamImageRequestBody = {
  content: { 'application/octet-stream': { schema: Schema.Struct({}) } },
  description: 'An image stream.',
  required: true,
  'x-ms-parameter-location': 'method',
}

export const SuccessfulGetReadOperationResultRequestExample = {
  value: {
    recognitionResults: [
      {
        clockwiseOrientation: 349.59,
        height: 400,
        lines: [
          {
            boundingBox: [202, 618, 2047, 643, 2046, 840, 200, 813],
            text: 'Our greatest glory is not',
            words: [
              { boundingBox: [204, 627, 481, 628, 481, 830, 204, 829], text: 'Our' },
              { boundingBox: [519, 628, 1057, 630, 1057, 832, 518, 830], text: 'greatest' },
              { boundingBox: [1114, 630, 1549, 631, 1548, 833, 1114, 832], text: 'glory' },
              { boundingBox: [1586, 631, 1785, 632, 1784, 834, 1586, 833], text: 'is' },
              { boundingBox: [1822, 632, 2115, 633, 2115, 835, 1822, 834], text: 'not' },
            ],
          },
          {
            boundingBox: [420, 1273, 2954, 1250, 2958, 1488, 422, 1511],
            text: 'but in rising every time we fall',
            words: [
              { boundingBox: [423, 1269, 634, 1268, 635, 1507, 424, 1508], text: 'but' },
              { boundingBox: [667, 1268, 808, 1268, 809, 1506, 668, 1507], text: 'in' },
              { boundingBox: [874, 1267, 1289, 1265, 1290, 1504, 875, 1506], text: 'rising' },
              { boundingBox: [1331, 1265, 1771, 1263, 1772, 1502, 1332, 1504], text: 'every' },
              { boundingBox: [1812, 1263, 2178, 1261, 2179, 1500, 1813, 1502], text: 'time' },
              { boundingBox: [2219, 1261, 2510, 1260, 2511, 1498, 2220, 1500], text: 'we' },
              { boundingBox: [2551, 1260, 3016, 1258, 3017, 1496, 2552, 1498], text: 'fall' },
            ],
          },
        ],
        page: 1,
        unit: 'pixel',
        width: 600,
      },
      {
        clockwiseOrientation: 1.32,
        height: 400,
        lines: [
          {
            boundingBox: [1612, 903, 2744, 935, 2738, 1139, 1607, 1107],
            text: 'in never failing ,',
            words: [
              { boundingBox: [1611, 934, 1707, 933, 1708, 1147, 1613, 1147], text: 'in' },
              { boundingBox: [1753, 933, 2132, 930, 2133, 1144, 1754, 1146], text: 'never' },
              { boundingBox: [2162, 930, 2673, 927, 2674, 1140, 2164, 1144], text: 'failing' },
              {
                boundingBox: [2703, 926, 2788, 926, 2790, 1139, 2705, 1140],
                confidence: 'Low',
                text: ',',
              },
            ],
          },
        ],
        page: 2,
        unit: 'pixel',
        width: 600,
      },
    ],
    status: 'Succeeded',
  },
}
export const SuccessfulGetTextOperationResultRequestExample = {
  value: {
    recognitionResult: {
      lines: [
        {
          boundingBox: [202, 618, 2047, 643, 2046, 840, 200, 813],
          text: 'Our greatest glory is not',
          words: [
            { boundingBox: [204, 627, 481, 628, 481, 830, 204, 829], text: 'Our' },
            { boundingBox: [519, 628, 1057, 630, 1057, 832, 518, 830], text: 'greatest' },
            { boundingBox: [1114, 630, 1549, 631, 1548, 833, 1114, 832], text: 'glory' },
            { boundingBox: [1586, 631, 1785, 632, 1784, 834, 1586, 833], text: 'is' },
            { boundingBox: [1822, 632, 2115, 633, 2115, 835, 1822, 834], text: 'not' },
          ],
        },
        {
          boundingBox: [420, 1273, 2954, 1250, 2958, 1488, 422, 1511],
          text: 'but in rising every time we fall',
          words: [
            { boundingBox: [423, 1269, 634, 1268, 635, 1507, 424, 1508], text: 'but' },
            { boundingBox: [667, 1268, 808, 1268, 809, 1506, 668, 1507], text: 'in' },
            { boundingBox: [874, 1267, 1289, 1265, 1290, 1504, 875, 1506], text: 'rising' },
            { boundingBox: [1331, 1265, 1771, 1263, 1772, 1502, 1332, 1504], text: 'every' },
            { boundingBox: [1812, 1263, 2178, 1261, 2179, 1500, 1813, 1502], text: 'time' },
            { boundingBox: [2219, 1261, 2510, 1260, 2511, 1498, 2220, 1500], text: 'we' },
            { boundingBox: [2551, 1260, 3016, 1258, 3017, 1496, 2552, 1498], text: 'fall' },
          ],
        },
        {
          boundingBox: [1612, 903, 2744, 935, 2738, 1139, 1607, 1107],
          text: 'in never failing ,',
          words: [
            { boundingBox: [1611, 934, 1707, 933, 1708, 1147, 1613, 1147], text: 'in' },
            { boundingBox: [1753, 933, 2132, 930, 2133, 1144, 1754, 1146], text: 'never' },
            { boundingBox: [2162, 930, 2673, 927, 2674, 1140, 2164, 1144], text: 'failing' },
            { boundingBox: [2703, 926, 2788, 926, 2790, 1139, 2705, 1140], text: ',' },
          ],
        },
      ],
    },
    status: 'Succeeded',
  },
}

export const postReadCoreAsyncBatchAnalyzeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
})

export const getReadOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ operationId: Schema.String })),
  response: Schema.toStandardSchemaV1(ReadOperationResultSchema),
})

export const postRecognizeTextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mode: Schema.Literals(['Handwritten', 'Printed']) }),
  ),
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
})

export const getTextOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ operationId: Schema.String })),
  response: Schema.toStandardSchemaV1(TextOperationResultSchema),
})
