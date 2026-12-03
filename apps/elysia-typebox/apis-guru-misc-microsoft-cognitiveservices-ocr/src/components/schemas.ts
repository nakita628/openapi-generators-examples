import { t } from 'elysia'

export const BoundingBoxSchema = t.Array(t.Number(), {
  description:
    'Quadrangle bounding box, with coordinates in original image. The eight numbers represent the four points (x-coordinate, y-coordinate from the left-top corner of the image) of the detected rectangle from the left-top corner in the clockwise direction. For images, coordinates are in pixels. For PDF, coordinates are in inches.',
})

export const ComputerVisionErrorSchema = t.Object(
  {
    code: t.UnionEnum(
      [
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
      ],
      { description: 'The error code.', default: undefined },
    ),
    message: t.String({ description: 'A message explaining the error reported by the service.' }),
    requestId: t.Optional(t.String({ description: 'A unique request identifier.' })),
  },
  { description: 'Details about the API request error.' },
)

export const ImageUrlSchema = t.Object({
  url: t.String({ description: 'Publicly reachable URL of an image.' }),
})

export const WordSchema = t.Object(
  {
    boundingBox: BoundingBoxSchema,
    confidence: t.Optional(
      t.Union([
        t.UnionEnum(['High', 'Low'], {
          description: 'Qualitative confidence measure.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    text: t.String({ description: 'The text content of the word.' }),
  },
  { description: 'An object representing a recognized word.' },
)

export const LineSchema = t.Object(
  {
    boundingBox: t.Optional(BoundingBoxSchema),
    text: t.Optional(t.String({ description: 'The text content of the line.' })),
    words: t.Optional(t.Array(WordSchema, { description: 'List of words in the text line.' })),
  },
  { description: 'An object representing a recognized text line.' },
)

export const OperationStatusSchema = t.UnionEnum(['NotStarted', 'Running', 'Failed', 'Succeeded'], {
  description: 'Status code of the text operation.',
  default: undefined,
})

export const TextRecognitionResultSchema = t.Object(
  {
    clockwiseOrientation: t.Optional(
      t.Number({
        description:
          'The orientation of the image in degrees in the clockwise direction. Range between [0, 360).',
      }),
    ),
    height: t.Optional(
      t.Number({ description: 'The height of the image in pixels or the PDF in inches.' }),
    ),
    lines: t.Array(LineSchema, { description: 'A list of recognized text lines.' }),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The 1-based page number of the recognition result.',
      }),
    ),
    unit: t.Optional(
      t.Union([
        t.UnionEnum(['pixel', 'inch'], {
          description:
            "The unit used in the Width, Height and BoundingBox. For images, the unit is 'pixel'. For PDF, the unit is 'inch'.",
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    width: t.Optional(
      t.Number({ description: 'The width of the image in pixels or the PDF in inches.' }),
    ),
  },
  { description: 'An object representing a recognized text region' },
)

export const ReadOperationResultSchema = t.Object(
  {
    recognitionResults: t.Optional(
      t.Array(TextRecognitionResultSchema, {
        description: 'An array of text recognition result of the read operation.',
      }),
    ),
    status: t.Optional(OperationStatusSchema),
  },
  { description: 'OCR result of the read operation.' },
)

export const TextOperationResultSchema = t.Object(
  {
    recognitionResult: t.Optional(TextRecognitionResultSchema),
    status: t.Optional(OperationStatusSchema),
  },
  { description: 'Result of recognition text operation.' },
)
