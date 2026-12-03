import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AdultInfoSchema = type(
  type({
    'adultScore?': type('number').describe(
      'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
    ),
    'goreScore?': type('number').describe(
      'Score from 0 to 1 that indicates how gory is the image.',
    ),
    'isAdultContent?': type('boolean').describe(
      'A value indicating if the image contains adult-oriented content.',
    ),
    'isGoryContent?': type('boolean').describe('A value indicating if the image is gory.'),
    'isRacyContent?': type('boolean').describe('A value indicating if the image is racy.'),
    'racyScore?': type('number').describe(
      'Score from 0 to 1 that indicates how suggestive is the image.',
    ),
  }),
)
  .or('null')
  .describe(
    'An object describing whether the image contains adult-oriented content and/or is racy.',
  )

export type AdultInfo = typeof AdultInfoSchema.infer

export const BoundingRectSchema = type({
  'h?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height measured from the top-left point of the area, in pixels.',
  ),
  'w?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width measured from the top-left point of the area, in pixels.',
  ),
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X-coordinate of the top left point of the area, in pixels.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y-coordinate of the top left point of the area, in pixels.',
  ),
}).describe('A bounding box for an area inside an image.')

export type BoundingRect = typeof BoundingRectSchema.infer

export const ImageMetadataSchema = type(
  type({
    'format?': type('string | null').describe('Image format.'),
    'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Image height, in pixels.',
    ),
    'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Image width, in pixels.',
    ),
  }),
)
  .or('null')
  .describe('Image metadata.')

export type ImageMetadata = typeof ImageMetadataSchema.infer

export const AreaOfInterestResultSchema = type(
  type({
    'areaOfInterest?': BoundingRectSchema,
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe('Result of AreaOfInterest operation.')

export type AreaOfInterestResult = typeof AreaOfInterestResultSchema.infer

export const FaceRectangleSchema = type(
  type({
    'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Height measured from the top-left point of the face, in pixels.',
    ),
    'left?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'X-coordinate of the top left point of the face, in pixels.',
    ),
    'top?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Y-coordinate of the top left point of the face, in pixels.',
    ),
    'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Width measured from the top-left point of the face, in pixels.',
    ),
  }),
)
  .or('null')
  .describe('An object describing face rectangle.')

export type FaceRectangle = typeof FaceRectangleSchema.infer

export const CelebritiesModelSchema = type(
  type({
    'confidence?': type('number').describe(
      'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
    ),
    'faceRectangle?': FaceRectangleSchema,
    'name?': type('string | null').describe('Name of the celebrity.'),
  }),
)
  .or('null')
  .describe('An object describing possible celebrity identification.')

export type CelebritiesModel = typeof CelebritiesModelSchema.infer

export const LandmarksModelSchema = type(
  type({
    'confidence?': type('number').describe(
      'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
    ),
    'name?': type('string | null').describe('Name of the landmark.'),
  }),
)
  .or('null')
  .describe('A landmark recognized in the image.')

export type LandmarksModel = typeof LandmarksModelSchema.infer

export const CategoryDetailSchema = type(
  type({
    'celebrities?': type(type(CelebritiesModelSchema).array())
      .or('null')
      .describe('An array of celebrities if any identified.'),
    'landmarks?': type(type(LandmarksModelSchema).array())
      .or('null')
      .describe('An array of landmarks if any identified.'),
  }),
)
  .or('null')
  .describe('An object describing additional category details.')

export type CategoryDetail = typeof CategoryDetailSchema.infer

export const CategorySchema = type(
  type({
    'detail?': CategoryDetailSchema,
    'name?': type('string | null').describe('Name of the category.'),
    'score?': type('number').describe('Scoring of the category.'),
  }),
)
  .or('null')
  .describe('An object describing identified category.')

export type Category = typeof CategorySchema.infer

export const CelebrityResultsSchema = type(
  type({
    'celebrities?': type(type(CelebritiesModelSchema).array())
      .or('null')
      .describe('List of celebrities recognized in the image.'),
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe('Result of domain-specific classifications for the domain of celebrities.')

export type CelebrityResults = typeof CelebrityResultsSchema.infer

export const ColorInfoSchema = type(
  type({
    'accentColor?': type('string | null').describe('Possible accent color.'),
    'dominantColorBackground?': type('string | null').describe(
      'Possible dominant background color.',
    ),
    'dominantColorForeground?': type('string | null').describe(
      'Possible dominant foreground color.',
    ),
    'dominantColors?': type(type('string | null').array())
      .or('null')
      .describe('An array of possible dominant colors.'),
    'isBWImg?': type('boolean').describe('A value indicating if the image is black and white.'),
  }),
)
  .or('null')
  .describe('An object providing additional metadata describing color attributes.')

export type ColorInfo = typeof ColorInfoSchema.infer

export const ComputerVisionErrorSchema = type({
  code: type
    .enumerated(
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
    )
    .describe('The error code.'),
  message: type('string').describe('A message explaining the error reported by the service.'),
  'requestId?': type('string').describe('A unique request identifier.'),
}).describe('Details about the API request error.')

export type ComputerVisionError = typeof ComputerVisionErrorSchema.infer

export const ObjectHierarchySchema = scope({
  ObjectHierarchySchema: [
    [
      {
        'confidence?': [
          'number',
          '@',
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
        ],
        'object?': ['string | null', '@', 'Label for the object.'],
        'parent?': 'ObjectHierarchySchema',
      },
      '|',
      'null',
    ],
    '@',
    'An object detected inside an image.',
  ],
}).export().ObjectHierarchySchema

export type ObjectHierarchy = typeof ObjectHierarchySchema.infer

export const DetectedObjectSchema = type(
  type({
    'confidence?': type('number').describe(
      'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
    ),
    'object?': type('string | null').describe('Label for the object.'),
    'parent?': ObjectHierarchySchema,
    'rectangle?': BoundingRectSchema,
  }),
)
  .or('null')
  .describe('An object detected in an image.')

export type DetectedObject = typeof DetectedObjectSchema.infer

export const DetectResultSchema = type(
  type({
    'metadata?': ImageMetadataSchema,
    'objects?': type(type(DetectedObjectSchema).array())
      .or('null')
      .describe('An array of detected objects.'),
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe('Result of a DetectImage call.')

export type DetectResult = typeof DetectResultSchema.infer

export const DetectedBrandSchema = type(
  type({
    'confidence?': type('number').describe(
      'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
    ),
    'name?': type('string | null').describe('Label for the brand.'),
    'rectangle?': BoundingRectSchema,
  }),
)
  .or('null')
  .describe('A brand detected in an image.')

export type DetectedBrand = typeof DetectedBrandSchema.infer

export const DomainModelResultsSchema = type(
  type({
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
    'result?': type({}).describe('Model-specific response.'),
  }),
)
  .or('null')
  .describe('Result of image analysis using a specific domain model including additional metadata.')

export type DomainModelResults = typeof DomainModelResultsSchema.infer

export const FaceDescriptionSchema = type(
  type({
    'age?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Possible age of the face.',
    ),
    'faceRectangle?': FaceRectangleSchema,
    'gender?': type("'Male' | 'Female' | null").describe('Possible gender of the face.'),
  }),
)
  .or('null')
  .describe('An object describing a face identified in the image.')

export type FaceDescription = typeof FaceDescriptionSchema.infer

export const ImageCaptionSchema = type(
  type({
    'confidence?': type('number').describe(
      'The level of confidence the service has in the caption.',
    ),
    'text?': type('string | null').describe('The text of the caption.'),
  }),
)
  .or('null')
  .describe('An image caption, i.e. a brief description of what the image depicts.')

export type ImageCaption = typeof ImageCaptionSchema.infer

export const ImageDescriptionDetailsSchema = type(
  type({
    'captions?': type(type(ImageCaptionSchema).array())
      .or('null')
      .describe('A list of captions, sorted by confidence level.'),
    'tags?': type(type('string | null').array()).or('null').describe('A collection of image tags.'),
  }),
)
  .or('null')
  .describe(
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  )

export type ImageDescriptionDetails = typeof ImageDescriptionDetailsSchema.infer

export const ImageTypeSchema = type(
  type({
    'clipArtType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Confidence level that the image is a clip art.',
    ),
    'lineDrawingType?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Confidence level that the image is a line drawing.'),
  }),
)
  .or('null')
  .describe('An object providing possible image types and matching confidence levels.')

export type ImageType = typeof ImageTypeSchema.infer

export const ImageTagSchema = type(
  type({
    'confidence?': type('number').describe('The level of confidence that the entity was observed.'),
    'hint?': type('string | null').describe('Optional hint/details for this tag.'),
    'name?': type('string | null').describe('Name of the entity.'),
  }),
)
  .or('null')
  .describe('An entity observation in the image, along with the confidence score.')

export type ImageTag = typeof ImageTagSchema.infer

export const ImageAnalysisSchema = type(
  type({
    'adult?': AdultInfoSchema,
    'brands?': type(type(DetectedBrandSchema).array())
      .or('null')
      .describe('Array of brands detected in the image.'),
    'categories?': type(type(CategorySchema).array())
      .or('null')
      .describe('An array indicating identified categories.'),
    'color?': ColorInfoSchema,
    'description?': ImageDescriptionDetailsSchema,
    'faces?': type(type(FaceDescriptionSchema).array())
      .or('null')
      .describe('An array of possible faces within the image.'),
    'imageType?': ImageTypeSchema,
    'metadata?': ImageMetadataSchema,
    'objects?': type(type(DetectedObjectSchema).array())
      .or('null')
      .describe('Array of objects describing what was detected in the image.'),
    'requestId?': type('string | null').describe('Id of the REST API request.'),
    'tags?': type(type(ImageTagSchema).array())
      .or('null')
      .describe('A list of tags with confidence level.'),
  }),
)
  .or('null')
  .describe('Result of AnalyzeImage operation.')

export type ImageAnalysis = typeof ImageAnalysisSchema.infer

export const ImageDescriptionSchema = type(
  type({
    'description?': ImageDescriptionDetailsSchema,
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe(
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  )

export type ImageDescription = typeof ImageDescriptionSchema.infer

export const ImageUrlSchema = type({
  url: type('string').describe('Publicly reachable URL of an image.'),
})

export type ImageUrl = typeof ImageUrlSchema.infer

export const LandmarkResultsSchema = type(
  type({
    'landmarks?': type(type(LandmarksModelSchema).array())
      .or('null')
      .describe('List of landmarks recognized in the image.'),
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe('Result of domain-specific classifications for the domain of landmarks.')

export type LandmarkResults = typeof LandmarkResultsSchema.infer

export const ModelDescriptionSchema = type(
  type({
    'categories?': type(type('string | null').array())
      .or('null')
      .describe('Categories of the model.'),
    'name?': type('string | null').describe('The name of the model.'),
  }),
)
  .or('null')
  .describe('An object describing supported model by name and categories.')

export type ModelDescription = typeof ModelDescriptionSchema.infer

export const ListModelsResultSchema = type(
  type({
    'models?': type(type(ModelDescriptionSchema).array())
      .or('null')
      .describe('An array of supported models.'),
  }),
)
  .or('null')
  .describe('Result of the List Domain Models operation.')

export type ListModelsResult = typeof ListModelsResultSchema.infer

export const OcrWordSchema = type(
  type({
    'boundingBox?': type('string | null').describe(
      'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
    ),
    'text?': type('string | null').describe('String value of a recognized word.'),
  }),
)
  .or('null')
  .describe('Information on a recognized word.')

export type OcrWord = typeof OcrWordSchema.infer

export const OcrLineSchema = type(
  type({
    'boundingBox?': type('string | null').describe(
      'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
    ),
    'words?': type(type(OcrWordSchema).array())
      .or('null')
      .describe('An array of objects, where each object represents a recognized word.'),
  }),
)
  .or('null')
  .describe('An object describing a single recognized line of text.')

export type OcrLine = typeof OcrLineSchema.infer

export const OcrRegionSchema = type(
  type({
    'boundingBox?': type('string | null').describe(
      'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
    ),
    'lines?': type(type(OcrLineSchema).array())
      .or('null')
      .describe('An array of recognized lines of text.'),
  }),
)
  .or('null')
  .describe(
    'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
  )

export type OcrRegion = typeof OcrRegionSchema.infer

export const OcrResultSchema = type(
  type({
    'language?': type('string | null').describe(
      'The BCP-47 language code of the text in the image.',
    ),
    'orientation?': type('string | null').describe(
      "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
    ),
    'regions?': type(type(OcrRegionSchema).array())
      .or('null')
      .describe('An array of objects, where each object represents a region of recognized text.'),
    'textAngle?': type('number').describe(
      'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
    ),
  }),
).or('null')

export type OcrResult = typeof OcrResultSchema.infer

export const TagResultSchema = type(
  type({
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
    'tags?': type(type(ImageTagSchema).array())
      .or('null')
      .describe('A list of tags with confidence level.'),
  }),
)
  .or('null')
  .describe('The results of a image tag operation, including any tags and image metadata.')

export type TagResult = typeof TagResultSchema.infer

export const DescriptionExcludeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'Celebrities' | 'Landmarks'").array(),
  ),
)
export const DetectOrientationParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const EndpointParamsSchema = type('string')
export const OcrLanguageParamsSchema = type.enumerated(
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
)
export const ServiceLanguageParamsSchema = type("'en' | 'es' | 'ja' | 'pt' | 'zh'")
export const VisualFeaturesParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      "'ImageType' | 'Faces' | 'Adult' | 'Categories' | 'Color' | 'Tags' | 'Description' | 'Objects' | 'Brands'",
    ).array(),
  ),
)

export const ApimKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const AnalyzeImageInStreamImageRequestBody = {
  content: {
    'application/octet-stream': { schema: type({}) },
    'multipart/form-data': { schema: type({}) },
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
  query: {
    '~standard': type({
      'visualFeatures?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ImageType' | 'Faces' | 'Adult' | 'Categories' | 'Color' | 'Tags' | 'Description' | 'Objects' | 'Brands'",
        ).array(),
      ),
      'details?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Celebrities' | 'Landmarks'").array(),
      ),
      'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'",
      'descriptionExclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Celebrities' | 'Landmarks'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': ImageAnalysisSchema['~standard'] },
})

export const postAreaOfInterestHandler = defineHandler({
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': AreaOfInterestResultSchema['~standard'] },
})

export const postDescribeHandler = defineHandler({
  query: {
    '~standard': type({
      'maxCandidates?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'",
      'descriptionExclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Celebrities' | 'Landmarks'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': ImageDescriptionSchema['~standard'] },
})

export const postDetectHandler = defineHandler({
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': DetectResultSchema['~standard'] },
})

export const postGenerateThumbnailHandler = defineHandler({
  query: {
    '~standard': type({
      width: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
        ),
      height: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
        ),
      'smartCropping?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ImageUrlSchema['~standard'] },
})

export const getModelsHandler = defineHandler({
  response: { '~standard': ListModelsResultSchema['~standard'] },
})

export const postModelsModelAnalyzeHandler = defineHandler({
  param: { '~standard': type({ model: 'string' })['~standard'] },
  query: { '~standard': type({ 'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'" })['~standard'] },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': DomainModelResultsSchema['~standard'] },
})

export const postOcrHandler = defineHandler({
  query: {
    '~standard': type({
      detectOrientation: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': type.enumerated(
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
      ),
    })['~standard'],
  },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': OcrResultSchema['~standard'] },
})

export const postTagHandler = defineHandler({
  query: { '~standard': type({ 'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'" })['~standard'] },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': TagResultSchema['~standard'] },
})
