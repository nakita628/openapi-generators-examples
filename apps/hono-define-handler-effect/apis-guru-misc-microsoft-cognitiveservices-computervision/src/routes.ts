import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AdultInfoSchema = Schema.NullOr(
  Schema.Struct({
    adultScore: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
      }),
    ),
    goreScore: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Score from 0 to 1 that indicates how gory is the image.',
      }),
    ),
    isAdultContent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A value indicating if the image contains adult-oriented content.',
      }),
    ),
    isGoryContent: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'A value indicating if the image is gory.' }),
    ),
    isRacyContent: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'A value indicating if the image is racy.' }),
    ),
    racyScore: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Score from 0 to 1 that indicates how suggestive is the image.',
      }),
    ),
  }),
).annotate({
  description:
    'An object describing whether the image contains adult-oriented content and/or is racy.',
})

export type AdultInfo = Schema.Schema.Type<typeof AdultInfoSchema>

export const BoundingRectSchema = Schema.Struct({
  h: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height measured from the top-left point of the area, in pixels.',
    }),
  ),
  w: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width measured from the top-left point of the area, in pixels.',
    }),
  ),
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'X-coordinate of the top left point of the area, in pixels.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Y-coordinate of the top left point of the area, in pixels.',
    }),
  ),
}).annotate({ description: 'A bounding box for an area inside an image.' })

export type BoundingRect = Schema.Schema.Type<typeof BoundingRectSchema>

export const ImageMetadataSchema = Schema.NullOr(
  Schema.Struct({
    format: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Image format.' }),
    ),
    height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Image height, in pixels.' }),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Image width, in pixels.' }),
    ),
  }),
).annotate({ description: 'Image metadata.' })

export type ImageMetadata = Schema.Schema.Type<typeof ImageMetadataSchema>

export const AreaOfInterestResultSchema = Schema.NullOr(
  Schema.Struct({
    areaOfInterest: Schema.optionalKey(BoundingRectSchema),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({ description: 'Result of AreaOfInterest operation.' })

export type AreaOfInterestResult = Schema.Schema.Type<typeof AreaOfInterestResultSchema>

export const FaceRectangleSchema = Schema.NullOr(
  Schema.Struct({
    height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Height measured from the top-left point of the face, in pixels.',
      }),
    ),
    left: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'X-coordinate of the top left point of the face, in pixels.',
      }),
    ),
    top: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Y-coordinate of the top left point of the face, in pixels.',
      }),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Width measured from the top-left point of the face, in pixels.',
      }),
    ),
  }),
).annotate({ description: 'An object describing face rectangle.' })

export type FaceRectangle = Schema.Schema.Type<typeof FaceRectangleSchema>

export const CelebritiesModelSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
      }),
    ),
    faceRectangle: Schema.optionalKey(FaceRectangleSchema),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the celebrity.' }),
    ),
  }),
).annotate({ description: 'An object describing possible celebrity identification.' })

export type CelebritiesModel = Schema.Schema.Type<typeof CelebritiesModelSchema>

export const LandmarksModelSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the landmark.' }),
    ),
  }),
).annotate({ description: 'A landmark recognized in the image.' })

export type LandmarksModel = Schema.Schema.Type<typeof LandmarksModelSchema>

export const CategoryDetailSchema = Schema.NullOr(
  Schema.Struct({
    celebrities: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CelebritiesModelSchema)).annotate({
        description: 'An array of celebrities if any identified.',
      }),
    ),
    landmarks: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LandmarksModelSchema)).annotate({
        description: 'An array of landmarks if any identified.',
      }),
    ),
  }),
).annotate({ description: 'An object describing additional category details.' })

export type CategoryDetail = Schema.Schema.Type<typeof CategoryDetailSchema>

export const CategorySchema = Schema.NullOr(
  Schema.Struct({
    detail: Schema.optionalKey(CategoryDetailSchema),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the category.' }),
    ),
    score: Schema.optionalKey(Schema.Number.annotate({ description: 'Scoring of the category.' })),
  }),
).annotate({ description: 'An object describing identified category.' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CelebrityResultsSchema = Schema.NullOr(
  Schema.Struct({
    celebrities: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CelebritiesModelSchema)).annotate({
        description: 'List of celebrities recognized in the image.',
      }),
    ),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({
  description: 'Result of domain-specific classifications for the domain of celebrities.',
})

export type CelebrityResults = Schema.Schema.Type<typeof CelebrityResultsSchema>

export const ColorInfoSchema = Schema.NullOr(
  Schema.Struct({
    accentColor: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Possible accent color.' }),
    ),
    dominantColorBackground: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Possible dominant background color.' }),
    ),
    dominantColorForeground: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Possible dominant foreground color.' }),
    ),
    dominantColors: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
        description: 'An array of possible dominant colors.',
      }),
    ),
    isBWImg: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A value indicating if the image is black and white.',
      }),
    ),
  }),
).annotate({ description: 'An object providing additional metadata describing color attributes.' })

export type ColorInfo = Schema.Schema.Type<typeof ColorInfoSchema>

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

type ObjectHierarchyType = {
  confidence?: number
  object?: string | null
  parent?: ObjectHierarchyType
} | null

export const ObjectHierarchySchema: Schema.Codec<ObjectHierarchyType, unknown> = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
      }),
    ),
    object: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Label for the object.' }),
    ),
    parent: Schema.optionalKey(Schema.suspend(() => ObjectHierarchySchema)),
  }),
).annotate({ description: 'An object detected inside an image.' })

export type ObjectHierarchy = Schema.Schema.Type<typeof ObjectHierarchySchema>

export const DetectedObjectSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
      }),
    ),
    object: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Label for the object.' }),
    ),
    parent: Schema.optionalKey(ObjectHierarchySchema),
    rectangle: Schema.optionalKey(BoundingRectSchema),
  }),
).annotate({ description: 'An object detected in an image.' })

export type DetectedObject = Schema.Schema.Type<typeof DetectedObjectSchema>

export const DetectResultSchema = Schema.NullOr(
  Schema.Struct({
    metadata: Schema.optionalKey(ImageMetadataSchema),
    objects: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DetectedObjectSchema)).annotate({
        description: 'An array of detected objects.',
        readOnly: true,
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({ description: 'Result of a DetectImage call.' })

export type DetectResult = Schema.Schema.Type<typeof DetectResultSchema>

export const DetectedBrandSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Label for the brand.',
        readOnly: true,
      }),
    ),
    rectangle: Schema.optionalKey(BoundingRectSchema),
  }),
).annotate({ description: 'A brand detected in an image.' })

export type DetectedBrand = Schema.Schema.Type<typeof DetectedBrandSchema>

export const DomainModelResultsSchema = Schema.NullOr(
  Schema.Struct({
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
    result: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Model-specific response.' }),
    ),
  }),
).annotate({
  description:
    'Result of image analysis using a specific domain model including additional metadata.',
})

export type DomainModelResults = Schema.Schema.Type<typeof DomainModelResultsSchema>

export const FaceDescriptionSchema = Schema.NullOr(
  Schema.Struct({
    age: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Possible age of the face.' }),
    ),
    faceRectangle: Schema.optionalKey(FaceRectangleSchema),
    gender: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['Male', 'Female'])).annotate({
        description: 'Possible gender of the face.',
      }),
    ),
  }),
).annotate({ description: 'An object describing a face identified in the image.' })

export type FaceDescription = Schema.Schema.Type<typeof FaceDescriptionSchema>

export const ImageCaptionSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The level of confidence the service has in the caption.',
      }),
    ),
    text: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The text of the caption.' }),
    ),
  }),
).annotate({ description: 'An image caption, i.e. a brief description of what the image depicts.' })

export type ImageCaption = Schema.Schema.Type<typeof ImageCaptionSchema>

export const ImageDescriptionDetailsSchema = Schema.NullOr(
  Schema.Struct({
    captions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageCaptionSchema)).annotate({
        description: 'A list of captions, sorted by confidence level.',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
        description: 'A collection of image tags.',
      }),
    ),
  }),
).annotate({
  description:
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
})

export type ImageDescriptionDetails = Schema.Schema.Type<typeof ImageDescriptionDetailsSchema>

export const ImageTypeSchema = Schema.NullOr(
  Schema.Struct({
    clipArtType: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Confidence level that the image is a clip art.',
      }),
    ),
    lineDrawingType: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Confidence level that the image is a line drawing.',
      }),
    ),
  }),
).annotate({
  description: 'An object providing possible image types and matching confidence levels.',
})

export type ImageType = Schema.Schema.Type<typeof ImageTypeSchema>

export const ImageTagSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The level of confidence that the entity was observed.',
      }),
    ),
    hint: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Optional hint/details for this tag.' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the entity.' }),
    ),
  }),
).annotate({ description: 'An entity observation in the image, along with the confidence score.' })

export type ImageTag = Schema.Schema.Type<typeof ImageTagSchema>

export const ImageAnalysisSchema = Schema.NullOr(
  Schema.Struct({
    adult: Schema.optionalKey(AdultInfoSchema),
    brands: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DetectedBrandSchema)).annotate({
        description: 'Array of brands detected in the image.',
      }),
    ),
    categories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CategorySchema)).annotate({
        description: 'An array indicating identified categories.',
      }),
    ),
    color: Schema.optionalKey(ColorInfoSchema),
    description: Schema.optionalKey(ImageDescriptionDetailsSchema),
    faces: Schema.optionalKey(
      Schema.NullOr(Schema.Array(FaceDescriptionSchema)).annotate({
        description: 'An array of possible faces within the image.',
      }),
    ),
    imageType: Schema.optionalKey(ImageTypeSchema),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    objects: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DetectedObjectSchema)).annotate({
        description: 'Array of objects describing what was detected in the image.',
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageTagSchema)).annotate({
        description: 'A list of tags with confidence level.',
      }),
    ),
  }),
).annotate({ description: 'Result of AnalyzeImage operation.' })

export type ImageAnalysis = Schema.Schema.Type<typeof ImageAnalysisSchema>

export const ImageDescriptionSchema = Schema.NullOr(
  Schema.Struct({
    description: Schema.optionalKey(ImageDescriptionDetailsSchema),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({
  description:
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
})

export type ImageDescription = Schema.Schema.Type<typeof ImageDescriptionSchema>

export const ImageUrlSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
})

export type ImageUrl = Schema.Schema.Type<typeof ImageUrlSchema>

export const LandmarkResultsSchema = Schema.NullOr(
  Schema.Struct({
    landmarks: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LandmarksModelSchema)).annotate({
        description: 'List of landmarks recognized in the image.',
      }),
    ),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({
  description: 'Result of domain-specific classifications for the domain of landmarks.',
})

export type LandmarkResults = Schema.Schema.Type<typeof LandmarkResultsSchema>

export const ModelDescriptionSchema = Schema.NullOr(
  Schema.Struct({
    categories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
        description: 'Categories of the model.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The name of the model.' }),
    ),
  }),
).annotate({ description: 'An object describing supported model by name and categories.' })

export type ModelDescription = Schema.Schema.Type<typeof ModelDescriptionSchema>

export const ListModelsResultSchema = Schema.NullOr(
  Schema.Struct({
    models: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ModelDescriptionSchema)).annotate({
        description: 'An array of supported models.',
        readOnly: true,
      }),
    ),
  }),
).annotate({ description: 'Result of the List Domain Models operation.' })

export type ListModelsResult = Schema.Schema.Type<typeof ListModelsResultSchema>

export const OcrWordSchema = Schema.NullOr(
  Schema.Struct({
    boundingBox: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      }),
    ),
    text: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'String value of a recognized word.' }),
    ),
  }),
).annotate({ description: 'Information on a recognized word.' })

export type OcrWord = Schema.Schema.Type<typeof OcrWordSchema>

export const OcrLineSchema = Schema.NullOr(
  Schema.Struct({
    boundingBox: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      }),
    ),
    words: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OcrWordSchema)).annotate({
        description: 'An array of objects, where each object represents a recognized word.',
      }),
    ),
  }),
).annotate({ description: 'An object describing a single recognized line of text.' })

export type OcrLine = Schema.Schema.Type<typeof OcrLineSchema>

export const OcrRegionSchema = Schema.NullOr(
  Schema.Struct({
    boundingBox: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      }),
    ),
    lines: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OcrLineSchema)).annotate({
        description: 'An array of recognized lines of text.',
      }),
    ),
  }),
).annotate({
  description:
    'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
})

export type OcrRegion = Schema.Schema.Type<typeof OcrRegionSchema>

export const OcrResultSchema = Schema.NullOr(
  Schema.Struct({
    language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The BCP-47 language code of the text in the image.',
      }),
    ),
    orientation: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
      }),
    ),
    regions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OcrRegionSchema)).annotate({
        description:
          'An array of objects, where each object represents a region of recognized text.',
      }),
    ),
    textAngle: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
      }),
    ),
  }),
)

export type OcrResult = Schema.Schema.Type<typeof OcrResultSchema>

export const TagResultSchema = Schema.NullOr(
  Schema.Struct({
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageTagSchema)).annotate({
        description: 'A list of tags with confidence level.',
      }),
    ),
  }),
).annotate({
  description: 'The results of a image tag operation, including any tags and image metadata.',
})

export type TagResult = Schema.Schema.Type<typeof TagResultSchema>

export const DescriptionExcludeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['Celebrities', 'Landmarks']))),
    ),
  ),
)
export const DetectOrientationParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const EndpointParamsSchema = Schema.String
export const OcrLanguageParamsSchema = Schema.Literals([
  'unk',
  'zh-Hans',
  'zh-Hant',
  'cs',
  'da',
  'nl',
  'en',
  'fi',
  'fr',
  'de',
  'el',
  'hu',
  'it',
  'ja',
  'ko',
  'nb',
  'pl',
  'pt',
  'ru',
  'es',
  'sv',
  'tr',
  'ar',
  'ro',
  'sr-Cyrl',
  'sr-Latn',
  'sk',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('unk')))
export const ServiceLanguageParamsSchema = Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('en')),
)
export const VisualFeaturesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.Literals([
            'ImageType',
            'Faces',
            'Adult',
            'Categories',
            'Color',
            'Tags',
            'Description',
            'Objects',
            'Brands',
          ]),
        ),
      ),
    ),
  ),
)

export const ApimKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const AnalyzeImageInStreamImageRequestBody = {
  content: {
    'application/octet-stream': { schema: Schema.Struct({}) },
    'multipart/form-data': { schema: Schema.Struct({}) },
  },
  description: 'An image stream.',
  required: true,
  'x-ms-parameter-location': 'method',
}
export const ImageUrlRequestBody = {
  content: { 'application/json': { schema: ImageUrlSchema } },
  description: 'A JSON document with a URL pointing to the image that is to be analyzed.',
  required: true,
  'x-ms-client-flatten': true,
  'x-ms-parameter-location': 'method',
}

export const SuccessfulAnalyzeImageByDomainRequestExample = {
  value: {
    metadata: { format: 'Jpeg', height: 1000, width: 1500 },
    requestId: 'f0027b4b-dc0d-4082-9228-1545ed246b03',
    result: {
      celebrities: [
        {
          confidence: 0.999028444,
          faceRectangle: { height: 248, left: 597, top: 162, width: 248 },
          name: 'Satya Nadella',
        },
      ],
    },
  },
}
export const SuccessfulAnalyzeImageRequestExample = {
  value: {
    adult: {
      adultScore: 0.0934349000453949,
      goreScore: 0.012872257380997575,
      isAdultContent: false,
      isGoryContent: false,
      isRacyContent: false,
      racyScore: 0.06861349195241928,
    },
    brands: [
      { confidence: 0.857, name: 'Pepsi', rectangle: { h: 177, w: 161, x: 489, y: 79 } },
      { confidence: 0.893, name: 'Coca-Cola', rectangle: { h: 372, w: 171, x: 216, y: 55 } },
    ],
    categories: [
      { name: 'abstract_', score: 0.00390625 },
      {
        detail: {
          celebrities: [
            {
              confidence: 0.999028444,
              faceRectangle: { height: 248, left: 597, top: 162, width: 248 },
              name: 'Satya Nadella',
            },
          ],
          landmarks: [{ confidence: 0.9978346, name: 'Forbidden City' }],
        },
        name: 'people_',
        score: 0.83984375,
      },
    ],
    color: {
      accentColor: '873B59',
      dominantColorBackground: 'Brown',
      dominantColorForeground: 'Brown',
      dominantColors: ['Brown', 'Black'],
      isBWImg: false,
    },
    description: {
      captions: [{ confidence: 0.48293603002174407, text: 'Satya Nadella sitting on a bench' }],
      tags: ['person', 'man', 'outdoor', 'window', 'glasses'],
    },
    faces: [
      { age: 44, faceRectangle: { height: 250, left: 593, top: 160, width: 250 }, gender: 'Male' },
    ],
    imageType: { clipArtType: 0, lineDrawingType: 0 },
    metadata: { format: 'Jpeg', height: 1000, width: 1500 },
    objects: [
      {
        confidence: 0.9,
        object: 'tree',
        parent: { confidence: 0.95, object: 'plant' },
        rectangle: { h: 50, w: 50, x: 0, y: 0 },
      },
    ],
    requestId: '0dbec5ad-a3d3-4f7e-96b4-dfd57efe967d',
    tags: [
      { confidence: 0.9897908568382263, name: 'person' },
      { confidence: 0.9449388980865479, name: 'man' },
      { confidence: 0.938492476940155, name: 'outdoor' },
      { confidence: 0.8951393961906433, name: 'window' },
      { confidence: 0.7250059783791661, hint: 'mammal', name: 'pangolin' },
    ],
  },
}
export const SuccessfulDescribeImageRequestExample = {
  value: {
    description: {
      captions: [
        { confidence: 0.48293603002174407, text: 'Satya Nadella sitting on a bench' },
        { confidence: 0.4003700681542283, text: 'Satya Nadella is sitting on a bench' },
        { confidence: 0.38035155997373377, text: 'Satya Nadella sitting in front of a building' },
      ],
      tags: ['person', 'man', 'outdoor', 'window', 'glasses'],
    },
    metadata: { format: 'Jpeg', height: 1000, width: 1500 },
    requestId: 'ed2de1c6-fb55-4686-b0da-4da6e05d283f',
  },
}
export const SuccessfulDetectObjectsRequestExample = {
  value: {
    metadata: { format: 'Jpeg', height: 100, width: 100 },
    objects: [
      {
        confidence: 0.9,
        object: 'tree',
        parent: { confidence: 0.95, object: 'plant' },
        rectangle: { h: 50, w: 50, x: 0, y: 0 },
      },
    ],
    requestId: '1ad0e45e-b7b4-4be3-8042-53be96103337',
  },
}
export const SuccessfulGenerateThumbnailRequestExample = { value: '{binary}' }
export const SuccessfulGetAreaOfInterestRequestExample = {
  value: {
    areaOfInterest: { h: 951, w: 950, x: 160, y: 0 },
    metadata: { format: 'Jpeg', height: 951, width: 1378 },
    requestId: 'ed2de1c6-fb55-4686-b0da-4da6e05d283f',
  },
}
export const SuccessfulListModelsRequestExample = {
  value: {
    models: [
      { categories: ['people_'], name: 'celebrities' },
      { categories: ['building_'], name: 'landmarks' },
    ],
  },
}
export const SuccessfulRecognizePrintedTextRequestExample = {
  value: {
    language: 'en',
    orientation: 'Up',
    regions: [
      {
        boundingBox: '462,379,497,258',
        lines: [
          {
            boundingBox: '462,379,497,74',
            words: [
              { boundingBox: '462,379,41,73', text: 'A' },
              { boundingBox: '523,379,153,73', text: 'GOAL' },
              { boundingBox: '694,379,265,74', text: 'WITHOUT' },
            ],
          },
          {
            boundingBox: '565,471,289,74',
            words: [
              { boundingBox: '565,471,41,73', text: 'A' },
              { boundingBox: '626,471,150,73', text: 'PLAN' },
              { boundingBox: '801,472,53,73', text: 'IS' },
            ],
          },
          {
            boundingBox: '519,563,375,74',
            words: [
              { boundingBox: '519,563,149,74', text: 'JUST' },
              { boundingBox: '683,564,41,72', text: 'A' },
              { boundingBox: '741,564,153,73', text: 'WISH' },
            ],
          },
        ],
      },
    ],
    textAngle: -2.0000000000000338,
  },
}
export const SuccessfulTagImageRequestExample = {
  value: {
    metadata: { format: 'Jpeg', height: 400, width: 400 },
    requestId: '1ad0e45e-b7b4-4be3-8042-53be96103337',
    tags: [
      { confidence: 0.9999997615814209, name: 'grass' },
      { confidence: 0.9999706745147705, name: 'outdoor' },
      { confidence: 0.9992897510528564, name: 'sky' },
      { confidence: 0.9964632391929626, name: 'building' },
      { confidence: 0.9927980303764343, name: 'house' },
      { confidence: 0.8226802945137024, name: 'lawn' },
      { confidence: 0.6412225365638733, name: 'green' },
      { confidence: 0.31403225660324097, name: 'residential' },
    ],
  },
}

export const postAnalyzeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      visualFeatures: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'ImageType',
                'Faces',
                'Adult',
                'Categories',
                'Color',
                'Tags',
                'Description',
                'Objects',
                'Brands',
              ]),
            ),
          ),
        ),
      ),
      details: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Celebrities', 'Landmarks']))),
        ),
      ),
      language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en')),
      ),
      descriptionExclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Celebrities', 'Landmarks']))),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
  response: Schema.toStandardSchemaV1(ImageAnalysisSchema),
})

export const postAreaOfInterestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
  response: Schema.toStandardSchemaV1(AreaOfInterestResultSchema),
})

export const postDescribeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxCandidates: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en')),
      ),
      descriptionExclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['Celebrities', 'Landmarks']))),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
  response: Schema.toStandardSchemaV1(ImageDescriptionSchema),
})

export const postDetectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
  response: Schema.toStandardSchemaV1(DetectResultSchema),
})

export const postGenerateThumbnailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1024),
        ),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1024),
        ),
      smartCropping: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
})

export const getModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListModelsResultSchema),
})

export const postModelsModelAnalyzeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
  response: Schema.toStandardSchemaV1(DomainModelResultsSchema),
})

export const postOcrHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      detectOrientation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      language: Schema.Literals([
        'unk',
        'zh-Hans',
        'zh-Hant',
        'cs',
        'da',
        'nl',
        'en',
        'fi',
        'fr',
        'de',
        'el',
        'hu',
        'it',
        'ja',
        'ko',
        'nb',
        'pl',
        'pt',
        'ru',
        'es',
        'sv',
        'tr',
        'ar',
        'ro',
        'sr-Cyrl',
        'sr-Latn',
        'sk',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('unk'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
  response: Schema.toStandardSchemaV1(OcrResultSchema),
})

export const postTagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
  response: Schema.toStandardSchemaV1(TagResultSchema),
})
