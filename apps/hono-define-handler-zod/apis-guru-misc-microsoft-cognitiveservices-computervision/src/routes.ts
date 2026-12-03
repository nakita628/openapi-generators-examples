import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdultInfoSchema = z
  .object({
    adultScore: z
      .number()
      .meta({
        description:
          'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
      })
      .exactOptional(),
    goreScore: z
      .number()
      .meta({ description: 'Score from 0 to 1 that indicates how gory is the image.' })
      .exactOptional(),
    isAdultContent: z
      .boolean()
      .meta({ description: 'A value indicating if the image contains adult-oriented content.' })
      .exactOptional(),
    isGoryContent: z
      .boolean()
      .meta({ description: 'A value indicating if the image is gory.' })
      .exactOptional(),
    isRacyContent: z
      .boolean()
      .meta({ description: 'A value indicating if the image is racy.' })
      .exactOptional(),
    racyScore: z
      .number()
      .meta({ description: 'Score from 0 to 1 that indicates how suggestive is the image.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'An object describing whether the image contains adult-oriented content and/or is racy.',
  })

export type AdultInfo = z.infer<typeof AdultInfoSchema>

export const BoundingRectSchema = z
  .object({
    h: z
      .int32()
      .meta({ description: 'Height measured from the top-left point of the area, in pixels.' })
      .exactOptional(),
    w: z
      .int32()
      .meta({ description: 'Width measured from the top-left point of the area, in pixels.' })
      .exactOptional(),
    x: z
      .int32()
      .meta({ description: 'X-coordinate of the top left point of the area, in pixels.' })
      .exactOptional(),
    y: z
      .int32()
      .meta({ description: 'Y-coordinate of the top left point of the area, in pixels.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding box for an area inside an image.' })

export type BoundingRect = z.infer<typeof BoundingRectSchema>

export const ImageMetadataSchema = z
  .object({
    format: z.string().nullable().meta({ description: 'Image format.' }).exactOptional(),
    height: z.int32().meta({ description: 'Image height, in pixels.' }).exactOptional(),
    width: z.int32().meta({ description: 'Image width, in pixels.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'Image metadata.' })

export type ImageMetadata = z.infer<typeof ImageMetadataSchema>

export const AreaOfInterestResultSchema = z
  .object({
    areaOfInterest: BoundingRectSchema.exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of AreaOfInterest operation.' })

export type AreaOfInterestResult = z.infer<typeof AreaOfInterestResultSchema>

export const FaceRectangleSchema = z
  .object({
    height: z
      .int32()
      .meta({ description: 'Height measured from the top-left point of the face, in pixels.' })
      .exactOptional(),
    left: z
      .int32()
      .meta({ description: 'X-coordinate of the top left point of the face, in pixels.' })
      .exactOptional(),
    top: z
      .int32()
      .meta({ description: 'Y-coordinate of the top left point of the face, in pixels.' })
      .exactOptional(),
    width: z
      .int32()
      .meta({ description: 'Width measured from the top-left point of the face, in pixels.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing face rectangle.' })

export type FaceRectangle = z.infer<typeof FaceRectangleSchema>

export const CelebritiesModelSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
      })
      .exactOptional(),
    faceRectangle: FaceRectangleSchema.exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the celebrity.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing possible celebrity identification.' })

export type CelebritiesModel = z.infer<typeof CelebritiesModelSchema>

export const LandmarksModelSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
      })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the landmark.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'A landmark recognized in the image.' })

export type LandmarksModel = z.infer<typeof LandmarksModelSchema>

export const CategoryDetailSchema = z
  .object({
    celebrities: z
      .array(CelebritiesModelSchema)
      .nullable()
      .meta({ description: 'An array of celebrities if any identified.' })
      .exactOptional(),
    landmarks: z
      .array(LandmarksModelSchema)
      .nullable()
      .meta({ description: 'An array of landmarks if any identified.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing additional category details.' })

export type CategoryDetail = z.infer<typeof CategoryDetailSchema>

export const CategorySchema = z
  .object({
    detail: CategoryDetailSchema.exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the category.' }).exactOptional(),
    score: z.number().meta({ description: 'Scoring of the category.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing identified category.' })

export type Category = z.infer<typeof CategorySchema>

export const CelebrityResultsSchema = z
  .object({
    celebrities: z
      .array(CelebritiesModelSchema)
      .nullable()
      .meta({ description: 'List of celebrities recognized in the image.' })
      .exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of domain-specific classifications for the domain of celebrities.' })

export type CelebrityResults = z.infer<typeof CelebrityResultsSchema>

export const ColorInfoSchema = z
  .object({
    accentColor: z
      .string()
      .nullable()
      .meta({ description: 'Possible accent color.' })
      .exactOptional(),
    dominantColorBackground: z
      .string()
      .nullable()
      .meta({ description: 'Possible dominant background color.' })
      .exactOptional(),
    dominantColorForeground: z
      .string()
      .nullable()
      .meta({ description: 'Possible dominant foreground color.' })
      .exactOptional(),
    dominantColors: z
      .array(z.string().nullable())
      .nullable()
      .meta({ description: 'An array of possible dominant colors.' })
      .exactOptional(),
    isBWImg: z
      .boolean()
      .meta({ description: 'A value indicating if the image is black and white.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object providing additional metadata describing color attributes.' })

export type ColorInfo = z.infer<typeof ColorInfoSchema>

export const ComputerVisionErrorSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'The error code.' }),
    message: z
      .string()
      .meta({ description: 'A message explaining the error reported by the service.' }),
    requestId: z.string().meta({ description: 'A unique request identifier.' }).exactOptional(),
  })
  .meta({ description: 'Details about the API request error.' })

export type ComputerVisionError = z.infer<typeof ComputerVisionErrorSchema>

type ObjectHierarchyType = {
  confidence?: number
  object?: string | null
  parent?: ObjectHierarchyType
} | null

export const ObjectHierarchySchema: z.ZodType<ObjectHierarchyType> = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
      })
      .exactOptional(),
    object: z.string().nullable().meta({ description: 'Label for the object.' }).exactOptional(),
    parent: z.lazy(() => ObjectHierarchySchema).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object detected inside an image.' })

export type ObjectHierarchy = z.infer<typeof ObjectHierarchySchema>

export const DetectedObjectSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
      })
      .exactOptional(),
    object: z.string().nullable().meta({ description: 'Label for the object.' }).exactOptional(),
    parent: ObjectHierarchySchema.exactOptional(),
    rectangle: BoundingRectSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object detected in an image.' })

export type DetectedObject = z.infer<typeof DetectedObjectSchema>

export const DetectResultSchema = z
  .object({
    metadata: ImageMetadataSchema.exactOptional(),
    objects: z
      .array(DetectedObjectSchema)
      .nullable()
      .meta({ description: 'An array of detected objects.', readOnly: true })
      .exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of a DetectImage call.' })

export type DetectResult = z.infer<typeof DetectResultSchema>

export const DetectedBrandSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Label for the brand.', readOnly: true })
      .exactOptional(),
    rectangle: BoundingRectSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'A brand detected in an image.' })

export type DetectedBrand = z.infer<typeof DetectedBrandSchema>

export const DomainModelResultsSchema = z
  .object({
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
    result: z.object({}).meta({ description: 'Model-specific response.' }).exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Result of image analysis using a specific domain model including additional metadata.',
  })

export type DomainModelResults = z.infer<typeof DomainModelResultsSchema>

export const FaceDescriptionSchema = z
  .object({
    age: z.int32().meta({ description: 'Possible age of the face.' }).exactOptional(),
    faceRectangle: FaceRectangleSchema.exactOptional(),
    gender: z
      .enum(['Male', 'Female'])
      .nullable()
      .meta({ description: 'Possible gender of the face.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing a face identified in the image.' })

export type FaceDescription = z.infer<typeof FaceDescriptionSchema>

export const ImageCaptionSchema = z
  .object({
    confidence: z
      .number()
      .meta({ description: 'The level of confidence the service has in the caption.' })
      .exactOptional(),
    text: z.string().nullable().meta({ description: 'The text of the caption.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An image caption, i.e. a brief description of what the image depicts.' })

export type ImageCaption = z.infer<typeof ImageCaptionSchema>

export const ImageDescriptionDetailsSchema = z
  .object({
    captions: z
      .array(ImageCaptionSchema)
      .nullable()
      .meta({ description: 'A list of captions, sorted by confidence level.' })
      .exactOptional(),
    tags: z
      .array(z.string().nullable())
      .nullable()
      .meta({ description: 'A collection of image tags.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  })

export type ImageDescriptionDetails = z.infer<typeof ImageDescriptionDetailsSchema>

export const ImageTypeSchema = z
  .object({
    clipArtType: z
      .int32()
      .meta({ description: 'Confidence level that the image is a clip art.' })
      .exactOptional(),
    lineDrawingType: z
      .int32()
      .meta({ description: 'Confidence level that the image is a line drawing.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object providing possible image types and matching confidence levels.' })

export type ImageType = z.infer<typeof ImageTypeSchema>

export const ImageTagSchema = z
  .object({
    confidence: z
      .number()
      .meta({ description: 'The level of confidence that the entity was observed.' })
      .exactOptional(),
    hint: z
      .string()
      .nullable()
      .meta({ description: 'Optional hint/details for this tag.' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the entity.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An entity observation in the image, along with the confidence score.' })

export type ImageTag = z.infer<typeof ImageTagSchema>

export const ImageAnalysisSchema = z
  .object({
    adult: AdultInfoSchema.exactOptional(),
    brands: z
      .array(DetectedBrandSchema)
      .nullable()
      .meta({ description: 'Array of brands detected in the image.' })
      .exactOptional(),
    categories: z
      .array(CategorySchema)
      .nullable()
      .meta({ description: 'An array indicating identified categories.' })
      .exactOptional(),
    color: ColorInfoSchema.exactOptional(),
    description: ImageDescriptionDetailsSchema.exactOptional(),
    faces: z
      .array(FaceDescriptionSchema)
      .nullable()
      .meta({ description: 'An array of possible faces within the image.' })
      .exactOptional(),
    imageType: ImageTypeSchema.exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    objects: z
      .array(DetectedObjectSchema)
      .nullable()
      .meta({ description: 'Array of objects describing what was detected in the image.' })
      .exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
    tags: z
      .array(ImageTagSchema)
      .nullable()
      .meta({ description: 'A list of tags with confidence level.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of AnalyzeImage operation.' })

export type ImageAnalysis = z.infer<typeof ImageAnalysisSchema>

export const ImageDescriptionSchema = z
  .object({
    description: ImageDescriptionDetailsSchema.exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  })

export type ImageDescription = z.infer<typeof ImageDescriptionSchema>

export const ImageUrlSchema = z.object({
  url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
})

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const LandmarkResultsSchema = z
  .object({
    landmarks: z
      .array(LandmarksModelSchema)
      .nullable()
      .meta({ description: 'List of landmarks recognized in the image.' })
      .exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of domain-specific classifications for the domain of landmarks.' })

export type LandmarkResults = z.infer<typeof LandmarkResultsSchema>

export const ModelDescriptionSchema = z
  .object({
    categories: z
      .array(z.string().nullable())
      .nullable()
      .meta({ description: 'Categories of the model.' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'The name of the model.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing supported model by name and categories.' })

export type ModelDescription = z.infer<typeof ModelDescriptionSchema>

export const ListModelsResultSchema = z
  .object({
    models: z
      .array(ModelDescriptionSchema)
      .nullable()
      .meta({ description: 'An array of supported models.', readOnly: true })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of the List Domain Models operation.' })

export type ListModelsResult = z.infer<typeof ListModelsResultSchema>

export const OcrWordSchema = z
  .object({
    boundingBox: z
      .string()
      .nullable()
      .meta({
        description:
          'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      })
      .exactOptional(),
    text: z
      .string()
      .nullable()
      .meta({ description: 'String value of a recognized word.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Information on a recognized word.' })

export type OcrWord = z.infer<typeof OcrWordSchema>

export const OcrLineSchema = z
  .object({
    boundingBox: z
      .string()
      .nullable()
      .meta({
        description:
          'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      })
      .exactOptional(),
    words: z
      .array(OcrWordSchema)
      .nullable()
      .meta({ description: 'An array of objects, where each object represents a recognized word.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing a single recognized line of text.' })

export type OcrLine = z.infer<typeof OcrLineSchema>

export const OcrRegionSchema = z
  .object({
    boundingBox: z
      .string()
      .nullable()
      .meta({
        description:
          'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      })
      .exactOptional(),
    lines: z
      .array(OcrLineSchema)
      .nullable()
      .meta({ description: 'An array of recognized lines of text.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
  })

export type OcrRegion = z.infer<typeof OcrRegionSchema>

export const OcrResultSchema = z
  .object({
    language: z
      .string()
      .nullable()
      .meta({ description: 'The BCP-47 language code of the text in the image.' })
      .exactOptional(),
    orientation: z
      .string()
      .nullable()
      .meta({
        description:
          "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
      })
      .exactOptional(),
    regions: z
      .array(OcrRegionSchema)
      .nullable()
      .meta({
        description:
          'An array of objects, where each object represents a region of recognized text.',
      })
      .exactOptional(),
    textAngle: z
      .number()
      .meta({
        description:
          'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
      })
      .exactOptional(),
  })
  .nullable()

export type OcrResult = z.infer<typeof OcrResultSchema>

export const TagResultSchema = z
  .object({
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
    tags: z
      .array(ImageTagSchema)
      .nullable()
      .meta({ description: 'A list of tags with confidence level.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description: 'The results of a image tag operation, including any tags and image metadata.',
  })

export type TagResult = z.infer<typeof TagResultSchema>

export const DescriptionExcludeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['Celebrities', 'Landmarks'])),
  ),
)
export const DetectOrientationParamsSchema = z.stringbool().default(true)
export const EndpointParamsSchema = z.string()
export const OcrLanguageParamsSchema = z
  .enum([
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
  ])
  .default('unk')
export const ServiceLanguageParamsSchema = z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en')
export const VisualFeaturesParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.enum([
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
)

export const ApimKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const AnalyzeImageInStreamImageRequestBody = {
  content: {
    'application/octet-stream': { schema: z.object({}) },
    'multipart/form-data': { schema: z.object({}) },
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
  query: z.object({
    visualFeatures: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      .exactOptional(),
    details: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Celebrities', 'Landmarks'])),
      )
      .exactOptional(),
    language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
    descriptionExclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Celebrities', 'Landmarks'])),
      )
      .exactOptional(),
  }),
  json: ImageUrlSchema,
  response: ImageAnalysisSchema,
})

export const postAreaOfInterestHandler = defineHandler({
  json: ImageUrlSchema,
  response: AreaOfInterestResultSchema,
})

export const postDescribeHandler = defineHandler({
  query: z.object({
    maxCandidates: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
    descriptionExclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Celebrities', 'Landmarks'])),
      )
      .exactOptional(),
  }),
  json: ImageUrlSchema,
  response: ImageDescriptionSchema,
})

export const postDetectHandler = defineHandler({
  json: ImageUrlSchema,
  response: DetectResultSchema,
})

export const postGenerateThumbnailHandler = defineHandler({
  query: z.object({
    width: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1024),
    ),
    height: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(1024),
    ),
    smartCropping: z.stringbool().default(false).exactOptional(),
  }),
  json: ImageUrlSchema,
})

export const getModelsHandler = defineHandler({ response: ListModelsResultSchema })

export const postModelsModelAnalyzeHandler = defineHandler({
  param: z.object({ model: z.string() }),
  query: z.object({
    language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
  }),
  json: ImageUrlSchema,
  response: DomainModelResultsSchema,
})

export const postOcrHandler = defineHandler({
  query: z.object({
    detectOrientation: z.stringbool().default(true),
    language: z
      .enum([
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
      ])
      .default('unk')
      .exactOptional(),
  }),
  json: ImageUrlSchema,
  response: OcrResultSchema,
})

export const postTagHandler = defineHandler({
  query: z.object({
    language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
  }),
  json: ImageUrlSchema,
  response: TagResultSchema,
})
