import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdultInfoSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        adultScore: v.pipe(
          v.number(),
          v.description(
            'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
          ),
        ),
        goreScore: v.pipe(
          v.number(),
          v.description('Score from 0 to 1 that indicates how gory is the image.'),
        ),
        isAdultContent: v.pipe(
          v.boolean(),
          v.description('A value indicating if the image contains adult-oriented content.'),
        ),
        isGoryContent: v.pipe(
          v.boolean(),
          v.description('A value indicating if the image is gory.'),
        ),
        isRacyContent: v.pipe(
          v.boolean(),
          v.description('A value indicating if the image is racy.'),
        ),
        racyScore: v.pipe(
          v.number(),
          v.description('Score from 0 to 1 that indicates how suggestive is the image.'),
        ),
      }),
    ),
  ),
  v.description(
    'An object describing whether the image contains adult-oriented content and/or is racy.',
  ),
)

export type AdultInfo = v.InferOutput<typeof AdultInfoSchema>

export const BoundingRectSchema = v.pipe(
  v.partial(
    v.object({
      h: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height measured from the top-left point of the area, in pixels.'),
      ),
      w: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width measured from the top-left point of the area, in pixels.'),
      ),
      x: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('X-coordinate of the top left point of the area, in pixels.'),
      ),
      y: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Y-coordinate of the top left point of the area, in pixels.'),
      ),
    }),
  ),
  v.description('A bounding box for an area inside an image.'),
)

export type BoundingRect = v.InferOutput<typeof BoundingRectSchema>

export const ImageMetadataSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        format: v.pipe(v.nullable(v.string()), v.description('Image format.')),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image height, in pixels.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image width, in pixels.'),
        ),
      }),
    ),
  ),
  v.description('Image metadata.'),
)

export type ImageMetadata = v.InferOutput<typeof ImageMetadataSchema>

export const AreaOfInterestResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        areaOfInterest: BoundingRectSchema,
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description('Result of AreaOfInterest operation.'),
)

export type AreaOfInterestResult = v.InferOutput<typeof AreaOfInterestResultSchema>

export const FaceRectangleSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Height measured from the top-left point of the face, in pixels.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X-coordinate of the top left point of the face, in pixels.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y-coordinate of the top left point of the face, in pixels.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Width measured from the top-left point of the face, in pixels.'),
        ),
      }),
    ),
  ),
  v.description('An object describing face rectangle.'),
)

export type FaceRectangle = v.InferOutput<typeof FaceRectangleSchema>

export const CelebritiesModelSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
          ),
        ),
        faceRectangle: FaceRectangleSchema,
        name: v.pipe(v.nullable(v.string()), v.description('Name of the celebrity.')),
      }),
    ),
  ),
  v.description('An object describing possible celebrity identification.'),
)

export type CelebritiesModel = v.InferOutput<typeof CelebritiesModelSchema>

export const LandmarksModelSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
          ),
        ),
        name: v.pipe(v.nullable(v.string()), v.description('Name of the landmark.')),
      }),
    ),
  ),
  v.description('A landmark recognized in the image.'),
)

export type LandmarksModel = v.InferOutput<typeof LandmarksModelSchema>

export const CategoryDetailSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        celebrities: v.pipe(
          v.nullable(v.array(CelebritiesModelSchema)),
          v.description('An array of celebrities if any identified.'),
        ),
        landmarks: v.pipe(
          v.nullable(v.array(LandmarksModelSchema)),
          v.description('An array of landmarks if any identified.'),
        ),
      }),
    ),
  ),
  v.description('An object describing additional category details.'),
)

export type CategoryDetail = v.InferOutput<typeof CategoryDetailSchema>

export const CategorySchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        detail: CategoryDetailSchema,
        name: v.pipe(v.nullable(v.string()), v.description('Name of the category.')),
        score: v.pipe(v.number(), v.description('Scoring of the category.')),
      }),
    ),
  ),
  v.description('An object describing identified category.'),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CelebrityResultsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        celebrities: v.pipe(
          v.nullable(v.array(CelebritiesModelSchema)),
          v.description('List of celebrities recognized in the image.'),
        ),
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description('Result of domain-specific classifications for the domain of celebrities.'),
)

export type CelebrityResults = v.InferOutput<typeof CelebrityResultsSchema>

export const ColorInfoSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        accentColor: v.pipe(v.nullable(v.string()), v.description('Possible accent color.')),
        dominantColorBackground: v.pipe(
          v.nullable(v.string()),
          v.description('Possible dominant background color.'),
        ),
        dominantColorForeground: v.pipe(
          v.nullable(v.string()),
          v.description('Possible dominant foreground color.'),
        ),
        dominantColors: v.pipe(
          v.nullable(v.array(v.nullable(v.string()))),
          v.description('An array of possible dominant colors.'),
        ),
        isBWImg: v.pipe(
          v.boolean(),
          v.description('A value indicating if the image is black and white.'),
        ),
      }),
    ),
  ),
  v.description('An object providing additional metadata describing color attributes.'),
)

export type ColorInfo = v.InferOutput<typeof ColorInfoSchema>

export const ComputerVisionErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.picklist([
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
      ]),
      v.description('The error code.'),
    ),
    message: v.pipe(
      v.string(),
      v.description('A message explaining the error reported by the service.'),
    ),
    requestId: v.optional(v.pipe(v.string(), v.description('A unique request identifier.'))),
  }),
  v.description('Details about the API request error.'),
)

export type ComputerVisionError = v.InferOutput<typeof ComputerVisionErrorSchema>

type ObjectHierarchyType = {
  confidence?: number | undefined
  object?: (string | null) | undefined
  parent?: ObjectHierarchyType | undefined
} | null

export const ObjectHierarchySchema: v.GenericSchema<ObjectHierarchyType> = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
          ),
        ),
        object: v.pipe(v.nullable(v.string()), v.description('Label for the object.')),
        parent: v.lazy(() => ObjectHierarchySchema),
      }),
    ),
  ),
  v.description('An object detected inside an image.'),
)

export type ObjectHierarchy = v.InferOutput<typeof ObjectHierarchySchema>

export const DetectedObjectSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
          ),
        ),
        object: v.pipe(v.nullable(v.string()), v.description('Label for the object.')),
        parent: ObjectHierarchySchema,
        rectangle: BoundingRectSchema,
      }),
    ),
  ),
  v.description('An object detected in an image.'),
)

export type DetectedObject = v.InferOutput<typeof DetectedObjectSchema>

export const DetectResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        metadata: ImageMetadataSchema,
        objects: v.pipe(
          v.nullable(v.array(DetectedObjectSchema)),
          v.description('An array of detected objects.'),
          v.metadata({ readOnly: true }),
        ),
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description('Result of a DetectImage call.'),
)

export type DetectResult = v.InferOutput<typeof DetectResultSchema>

export const DetectedBrandSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.nullable(v.string()),
          v.description('Label for the brand.'),
          v.metadata({ readOnly: true }),
        ),
        rectangle: BoundingRectSchema,
      }),
    ),
  ),
  v.description('A brand detected in an image.'),
)

export type DetectedBrand = v.InferOutput<typeof DetectedBrandSchema>

export const DomainModelResultsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
        result: v.pipe(v.object({}), v.description('Model-specific response.')),
      }),
    ),
  ),
  v.description(
    'Result of image analysis using a specific domain model including additional metadata.',
  ),
)

export type DomainModelResults = v.InferOutput<typeof DomainModelResultsSchema>

export const FaceDescriptionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        age: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Possible age of the face.'),
        ),
        faceRectangle: FaceRectangleSchema,
        gender: v.pipe(
          v.nullable(v.picklist(['Male', 'Female'])),
          v.description('Possible gender of the face.'),
        ),
      }),
    ),
  ),
  v.description('An object describing a face identified in the image.'),
)

export type FaceDescription = v.InferOutput<typeof FaceDescriptionSchema>

export const ImageCaptionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description('The level of confidence the service has in the caption.'),
        ),
        text: v.pipe(v.nullable(v.string()), v.description('The text of the caption.')),
      }),
    ),
  ),
  v.description('An image caption, i.e. a brief description of what the image depicts.'),
)

export type ImageCaption = v.InferOutput<typeof ImageCaptionSchema>

export const ImageDescriptionDetailsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        captions: v.pipe(
          v.nullable(v.array(ImageCaptionSchema)),
          v.description('A list of captions, sorted by confidence level.'),
        ),
        tags: v.pipe(
          v.nullable(v.array(v.nullable(v.string()))),
          v.description('A collection of image tags.'),
        ),
      }),
    ),
  ),
  v.description(
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  ),
)

export type ImageDescriptionDetails = v.InferOutput<typeof ImageDescriptionDetailsSchema>

export const ImageTypeSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        clipArtType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Confidence level that the image is a clip art.'),
        ),
        lineDrawingType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Confidence level that the image is a line drawing.'),
        ),
      }),
    ),
  ),
  v.description('An object providing possible image types and matching confidence levels.'),
)

export type ImageType = v.InferOutput<typeof ImageTypeSchema>

export const ImageTagSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description('The level of confidence that the entity was observed.'),
        ),
        hint: v.pipe(v.nullable(v.string()), v.description('Optional hint/details for this tag.')),
        name: v.pipe(v.nullable(v.string()), v.description('Name of the entity.')),
      }),
    ),
  ),
  v.description('An entity observation in the image, along with the confidence score.'),
)

export type ImageTag = v.InferOutput<typeof ImageTagSchema>

export const ImageAnalysisSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        adult: AdultInfoSchema,
        brands: v.pipe(
          v.nullable(v.array(DetectedBrandSchema)),
          v.description('Array of brands detected in the image.'),
        ),
        categories: v.pipe(
          v.nullable(v.array(CategorySchema)),
          v.description('An array indicating identified categories.'),
        ),
        color: ColorInfoSchema,
        description: ImageDescriptionDetailsSchema,
        faces: v.pipe(
          v.nullable(v.array(FaceDescriptionSchema)),
          v.description('An array of possible faces within the image.'),
        ),
        imageType: ImageTypeSchema,
        metadata: ImageMetadataSchema,
        objects: v.pipe(
          v.nullable(v.array(DetectedObjectSchema)),
          v.description('Array of objects describing what was detected in the image.'),
        ),
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
        tags: v.pipe(
          v.nullable(v.array(ImageTagSchema)),
          v.description('A list of tags with confidence level.'),
        ),
      }),
    ),
  ),
  v.description('Result of AnalyzeImage operation.'),
)

export type ImageAnalysis = v.InferOutput<typeof ImageAnalysisSchema>

export const ImageDescriptionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        description: ImageDescriptionDetailsSchema,
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description(
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  ),
)

export type ImageDescription = v.InferOutput<typeof ImageDescriptionSchema>

export const ImageUrlSchema = v.object({
  url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
})

export type ImageUrl = v.InferOutput<typeof ImageUrlSchema>

export const LandmarkResultsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        landmarks: v.pipe(
          v.nullable(v.array(LandmarksModelSchema)),
          v.description('List of landmarks recognized in the image.'),
        ),
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description('Result of domain-specific classifications for the domain of landmarks.'),
)

export type LandmarkResults = v.InferOutput<typeof LandmarkResultsSchema>

export const ModelDescriptionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        categories: v.pipe(
          v.nullable(v.array(v.nullable(v.string()))),
          v.description('Categories of the model.'),
        ),
        name: v.pipe(v.nullable(v.string()), v.description('The name of the model.')),
      }),
    ),
  ),
  v.description('An object describing supported model by name and categories.'),
)

export type ModelDescription = v.InferOutput<typeof ModelDescriptionSchema>

export const ListModelsResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        models: v.pipe(
          v.nullable(v.array(ModelDescriptionSchema)),
          v.description('An array of supported models.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ),
  v.description('Result of the List Domain Models operation.'),
)

export type ListModelsResult = v.InferOutput<typeof ListModelsResultSchema>

export const OcrWordSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          ),
        ),
        text: v.pipe(v.nullable(v.string()), v.description('String value of a recognized word.')),
      }),
    ),
  ),
  v.description('Information on a recognized word.'),
)

export type OcrWord = v.InferOutput<typeof OcrWordSchema>

export const OcrLineSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          ),
        ),
        words: v.pipe(
          v.nullable(v.array(OcrWordSchema)),
          v.description('An array of objects, where each object represents a recognized word.'),
        ),
      }),
    ),
  ),
  v.description('An object describing a single recognized line of text.'),
)

export type OcrLine = v.InferOutput<typeof OcrLineSchema>

export const OcrRegionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          ),
        ),
        lines: v.pipe(
          v.nullable(v.array(OcrLineSchema)),
          v.description('An array of recognized lines of text.'),
        ),
      }),
    ),
  ),
  v.description(
    'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
  ),
)

export type OcrRegion = v.InferOutput<typeof OcrRegionSchema>

export const OcrResultSchema = v.nullable(
  v.partial(
    v.object({
      language: v.pipe(
        v.nullable(v.string()),
        v.description('The BCP-47 language code of the text in the image.'),
      ),
      orientation: v.pipe(
        v.nullable(v.string()),
        v.description(
          "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
        ),
      ),
      regions: v.pipe(
        v.nullable(v.array(OcrRegionSchema)),
        v.description(
          'An array of objects, where each object represents a region of recognized text.',
        ),
      ),
      textAngle: v.pipe(
        v.number(),
        v.description(
          'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
        ),
      ),
    }),
  ),
)

export type OcrResult = v.InferOutput<typeof OcrResultSchema>

export const TagResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
        tags: v.pipe(
          v.nullable(v.array(ImageTagSchema)),
          v.description('A list of tags with confidence level.'),
        ),
      }),
    ),
  ),
  v.description('The results of a image tag operation, including any tags and image metadata.'),
)

export type TagResult = v.InferOutput<typeof TagResultSchema>

export const DescriptionExcludeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['Celebrities', 'Landmarks'])),
)
export const DetectOrientationParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const EndpointParamsSchema = v.string()
export const OcrLanguageParamsSchema = v.optional(
  v.picklist([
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
  ]),
  'unk',
)
export const ServiceLanguageParamsSchema = v.optional(
  v.picklist(['en', 'es', 'ja', 'pt', 'zh']),
  'en',
)
export const VisualFeaturesParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.picklist([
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
)

export const ApimKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const AnalyzeImageInStreamImageRequestBody = {
  content: {
    'application/octet-stream': { schema: v.object({}) },
    'multipart/form-data': { schema: v.object({}) },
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
  query: v.object({
    visualFeatures: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    details: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Celebrities', 'Landmarks'])),
      ),
    ),
    language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en'),
    descriptionExclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Celebrities', 'Landmarks'])),
      ),
    ),
  }),
  json: ImageUrlSchema,
  response: ImageAnalysisSchema,
})

export const postAreaOfInterestHandler = defineHandler({
  json: ImageUrlSchema,
  response: AreaOfInterestResultSchema,
})

export const postDescribeHandler = defineHandler({
  query: v.object({
    maxCandidates: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en'),
    descriptionExclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Celebrities', 'Landmarks'])),
      ),
    ),
  }),
  json: ImageUrlSchema,
  response: ImageDescriptionSchema,
})

export const postDetectHandler = defineHandler({
  json: ImageUrlSchema,
  response: DetectResultSchema,
})

export const postGenerateThumbnailHandler = defineHandler({
  query: v.object({
    width: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1024 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1024),
    ),
    height: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1024 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1024),
    ),
    smartCropping: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ImageUrlSchema,
})

export const getModelsHandler = defineHandler({ response: ListModelsResultSchema })

export const postModelsModelAnalyzeHandler = defineHandler({
  param: v.object({ model: v.string() }),
  query: v.object({ language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en') }),
  json: ImageUrlSchema,
  response: DomainModelResultsSchema,
})

export const postOcrHandler = defineHandler({
  query: v.object({
    detectOrientation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    language: v.optional(
      v.picklist([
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
      ]),
      'unk',
    ),
  }),
  json: ImageUrlSchema,
  response: OcrResultSchema,
})

export const postTagHandler = defineHandler({
  query: v.object({ language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en') }),
  json: ImageUrlSchema,
  response: TagResultSchema,
})
