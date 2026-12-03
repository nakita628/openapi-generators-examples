import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const BoundingBoxSchema = Type.Array(Type.Number(), {
  ref: 'BoundingBox',
  description:
    'Quadrangle bounding box, with coordinates in original image. The eight numbers represent the four points (x-coordinate, y-coordinate from the left-top corner of the image) of the detected rectangle from the left-top corner in the clockwise direction. For images, coordinates are in pixels. For PDF, coordinates are in inches.',
})

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const ComputerVisionErrorSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('InvalidImageFormat'),
        Type.Literal('UnsupportedMediaType'),
        Type.Literal('InvalidImageUrl'),
        Type.Literal('NotSupportedFeature'),
        Type.Literal('NotSupportedImage'),
        Type.Literal('Timeout'),
        Type.Literal('InternalServerError'),
        Type.Literal('InvalidImageSize'),
        Type.Literal('BadArgument'),
        Type.Literal('DetectFaceError'),
        Type.Literal('NotSupportedLanguage'),
        Type.Literal('InvalidThumbnailSize'),
        Type.Literal('InvalidDetails'),
        Type.Literal('InvalidModel'),
        Type.Literal('CancelledRequest'),
        Type.Literal('NotSupportedVisualFeature'),
        Type.Literal('FailedToProcess'),
        Type.Literal('Unspecified'),
        Type.Literal('StorageException'),
      ],
      { description: 'The error code.' },
    ),
    message: Type.String({
      description: 'A message explaining the error reported by the service.',
    }),
    requestId: Type.Optional(Type.String({ description: 'A unique request identifier.' })),
  },
  { ref: 'ComputerVisionError', description: 'Details about the API request error.' },
)

export type ComputerVisionError = Static<typeof ComputerVisionErrorSchema>

export const ImageUrlSchema = Type.Object(
  { url: Type.String({ description: 'Publicly reachable URL of an image.' }) },
  { ref: 'ImageUrl' },
)

export type ImageUrl = Static<typeof ImageUrlSchema>

export const WordSchema = Type.Object(
  {
    boundingBox: BoundingBoxSchema,
    confidence: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('High'), Type.Literal('Low')], {
          description: 'Qualitative confidence measure.',
        }),
        Type.Null(),
      ]),
    ),
    text: Type.String({ description: 'The text content of the word.' }),
  },
  { ref: 'Word', description: 'An object representing a recognized word.' },
)

export type Word = Static<typeof WordSchema>

export const LineSchema = Type.Object(
  {
    boundingBox: Type.Optional(BoundingBoxSchema),
    text: Type.Optional(Type.String({ description: 'The text content of the line.' })),
    words: Type.Optional(
      Type.Array(WordSchema, { description: 'List of words in the text line.' }),
    ),
  },
  { ref: 'Line', description: 'An object representing a recognized text line.' },
)

export type Line = Static<typeof LineSchema>

export const OperationStatusSchema = Type.Union(
  [
    Type.Literal('NotStarted'),
    Type.Literal('Running'),
    Type.Literal('Failed'),
    Type.Literal('Succeeded'),
  ],
  { ref: 'OperationStatus', description: 'Status code of the text operation.' },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const TextRecognitionResultSchema = Type.Object(
  {
    clockwiseOrientation: Type.Optional(
      Type.Number({
        description:
          'The orientation of the image in degrees in the clockwise direction. Range between [0, 360).',
      }),
    ),
    height: Type.Optional(
      Type.Number({ description: 'The height of the image in pixels or the PDF in inches.' }),
    ),
    lines: Type.Array(LineSchema, { description: 'A list of recognized text lines.' }),
    page: Type.Optional(
      Type.Integer({ description: 'The 1-based page number of the recognition result.' }),
    ),
    unit: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('pixel'), Type.Literal('inch')], {
          description:
            "The unit used in the Width, Height and BoundingBox. For images, the unit is 'pixel'. For PDF, the unit is 'inch'.",
        }),
        Type.Null(),
      ]),
    ),
    width: Type.Optional(
      Type.Number({ description: 'The width of the image in pixels or the PDF in inches.' }),
    ),
  },
  { ref: 'TextRecognitionResult', description: 'An object representing a recognized text region' },
)

export type TextRecognitionResult = Static<typeof TextRecognitionResultSchema>

export const ReadOperationResultSchema = Type.Object(
  {
    recognitionResults: Type.Optional(
      Type.Array(TextRecognitionResultSchema, {
        description: 'An array of text recognition result of the read operation.',
      }),
    ),
    status: Type.Optional(OperationStatusSchema),
  },
  { ref: 'ReadOperationResult', description: 'OCR result of the read operation.' },
)

export type ReadOperationResult = Static<typeof ReadOperationResultSchema>

export const TextOperationResultSchema = Type.Object(
  {
    recognitionResult: Type.Optional(TextRecognitionResultSchema),
    status: Type.Optional(OperationStatusSchema),
  },
  { ref: 'TextOperationResult', description: 'Result of recognition text operation.' },
)

export type TextOperationResult = Static<typeof TextOperationResultSchema>

export const EndpointParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TextRecognitionModeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('Handwritten'), Type.Literal('Printed')])),
)

export const ApimKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const ImageUrlRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) } },
  description: 'A JSON document with a URL pointing to the image that is to be analyzed.',
  required: true,
  'x-ms-client-flatten': true,
  'x-ms-parameter-location': 'method',
}
export const RecognizeTextInStreamImageRequestBody = {
  content: {
    'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
  },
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
