import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AdultInfoSchema = Type.Union([
  Type.Object(
    {
      adultScore: Type.Optional(
        Type.Number({
          description:
            'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
        }),
      ),
      goreScore: Type.Optional(
        Type.Number({ description: 'Score from 0 to 1 that indicates how gory is the image.' }),
      ),
      isAdultContent: Type.Optional(
        Type.Boolean({
          description: 'A value indicating if the image contains adult-oriented content.',
        }),
      ),
      isGoryContent: Type.Optional(
        Type.Boolean({ description: 'A value indicating if the image is gory.' }),
      ),
      isRacyContent: Type.Optional(
        Type.Boolean({ description: 'A value indicating if the image is racy.' }),
      ),
      racyScore: Type.Optional(
        Type.Number({
          description: 'Score from 0 to 1 that indicates how suggestive is the image.',
        }),
      ),
    },
    {
      ref: 'AdultInfo',
      description:
        'An object describing whether the image contains adult-oriented content and/or is racy.',
    },
  ),
  Type.Null(),
])

export type AdultInfo = Static<typeof AdultInfoSchema>

export const BoundingRectSchema = Type.Object(
  {
    h: Type.Optional(
      Type.Integer({
        description: 'Height measured from the top-left point of the area, in pixels.',
      }),
    ),
    w: Type.Optional(
      Type.Integer({
        description: 'Width measured from the top-left point of the area, in pixels.',
      }),
    ),
    x: Type.Optional(
      Type.Integer({ description: 'X-coordinate of the top left point of the area, in pixels.' }),
    ),
    y: Type.Optional(
      Type.Integer({ description: 'Y-coordinate of the top left point of the area, in pixels.' }),
    ),
  },
  { ref: 'BoundingRect', description: 'A bounding box for an area inside an image.' },
)

export type BoundingRect = Static<typeof BoundingRectSchema>

export const ImageMetadataSchema = Type.Union([
  Type.Object(
    {
      format: Type.Optional(
        Type.Union([Type.String({ description: 'Image format.' }), Type.Null()]),
      ),
      height: Type.Optional(Type.Integer({ description: 'Image height, in pixels.' })),
      width: Type.Optional(Type.Integer({ description: 'Image width, in pixels.' })),
    },
    { ref: 'ImageMetadata', description: 'Image metadata.' },
  ),
  Type.Null(),
])

export type ImageMetadata = Static<typeof ImageMetadataSchema>

export const AreaOfInterestResultSchema = Type.Union([
  Type.Object(
    {
      areaOfInterest: Type.Optional(BoundingRectSchema),
      metadata: Type.Optional(ImageMetadataSchema),
      requestId: Type.Optional(
        Type.Union([Type.String({ description: 'Id of the REST API request.' }), Type.Null()]),
      ),
    },
    { ref: 'AreaOfInterestResult', description: 'Result of AreaOfInterest operation.' },
  ),
  Type.Null(),
])

export type AreaOfInterestResult = Static<typeof AreaOfInterestResultSchema>

export const FaceRectangleSchema = Type.Union([
  Type.Object(
    {
      height: Type.Optional(
        Type.Integer({
          description: 'Height measured from the top-left point of the face, in pixels.',
        }),
      ),
      left: Type.Optional(
        Type.Integer({ description: 'X-coordinate of the top left point of the face, in pixels.' }),
      ),
      top: Type.Optional(
        Type.Integer({ description: 'Y-coordinate of the top left point of the face, in pixels.' }),
      ),
      width: Type.Optional(
        Type.Integer({
          description: 'Width measured from the top-left point of the face, in pixels.',
        }),
      ),
    },
    { ref: 'FaceRectangle', description: 'An object describing face rectangle.' },
  ),
  Type.Null(),
])

export type FaceRectangle = Static<typeof FaceRectangleSchema>

export const CelebritiesModelSchema = Type.Union([
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
        }),
      ),
      faceRectangle: Type.Optional(FaceRectangleSchema),
      name: Type.Optional(
        Type.Union([Type.String({ description: 'Name of the celebrity.' }), Type.Null()]),
      ),
    },
    {
      ref: 'CelebritiesModel',
      description: 'An object describing possible celebrity identification.',
    },
  ),
  Type.Null(),
])

export type CelebritiesModel = Static<typeof CelebritiesModelSchema>

export const LandmarksModelSchema = Type.Union([
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
        }),
      ),
      name: Type.Optional(
        Type.Union([Type.String({ description: 'Name of the landmark.' }), Type.Null()]),
      ),
    },
    { ref: 'LandmarksModel', description: 'A landmark recognized in the image.' },
  ),
  Type.Null(),
])

export type LandmarksModel = Static<typeof LandmarksModelSchema>

export const CategoryDetailSchema = Type.Union([
  Type.Object(
    {
      celebrities: Type.Optional(
        Type.Union([
          Type.Array(CelebritiesModelSchema, {
            description: 'An array of celebrities if any identified.',
          }),
          Type.Null(),
        ]),
      ),
      landmarks: Type.Optional(
        Type.Union([
          Type.Array(LandmarksModelSchema, {
            description: 'An array of landmarks if any identified.',
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'CategoryDetail', description: 'An object describing additional category details.' },
  ),
  Type.Null(),
])

export type CategoryDetail = Static<typeof CategoryDetailSchema>

export const CategorySchema = Type.Union([
  Type.Object(
    {
      detail: Type.Optional(CategoryDetailSchema),
      name: Type.Optional(
        Type.Union([Type.String({ description: 'Name of the category.' }), Type.Null()]),
      ),
      score: Type.Optional(Type.Number({ description: 'Scoring of the category.' })),
    },
    { ref: 'Category', description: 'An object describing identified category.' },
  ),
  Type.Null(),
])

export type Category = Static<typeof CategorySchema>

export const CelebrityResultsSchema = Type.Union([
  Type.Object(
    {
      celebrities: Type.Optional(
        Type.Union([
          Type.Array(CelebritiesModelSchema, {
            description: 'List of celebrities recognized in the image.',
          }),
          Type.Null(),
        ]),
      ),
      metadata: Type.Optional(ImageMetadataSchema),
      requestId: Type.Optional(
        Type.Union([Type.String({ description: 'Id of the REST API request.' }), Type.Null()]),
      ),
    },
    {
      ref: 'CelebrityResults',
      description: 'Result of domain-specific classifications for the domain of celebrities.',
    },
  ),
  Type.Null(),
])

export type CelebrityResults = Static<typeof CelebrityResultsSchema>

export const ColorInfoSchema = Type.Union([
  Type.Object(
    {
      accentColor: Type.Optional(
        Type.Union([Type.String({ description: 'Possible accent color.' }), Type.Null()]),
      ),
      dominantColorBackground: Type.Optional(
        Type.Union([
          Type.String({ description: 'Possible dominant background color.' }),
          Type.Null(),
        ]),
      ),
      dominantColorForeground: Type.Optional(
        Type.Union([
          Type.String({ description: 'Possible dominant foreground color.' }),
          Type.Null(),
        ]),
      ),
      dominantColors: Type.Optional(
        Type.Union([
          Type.Array(Type.Union([Type.String(), Type.Null()]), {
            description: 'An array of possible dominant colors.',
          }),
          Type.Null(),
        ]),
      ),
      isBWImg: Type.Optional(
        Type.Boolean({ description: 'A value indicating if the image is black and white.' }),
      ),
    },
    {
      ref: 'ColorInfo',
      description: 'An object providing additional metadata describing color attributes.',
    },
  ),
  Type.Null(),
])

export type ColorInfo = Static<typeof ColorInfoSchema>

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

export const ObjectHierarchySchema = Type.Cyclic(
  {
    ObjectHierarchySchema: Type.Union([
      Type.Object(
        {
          confidence: Type.Optional(
            Type.Number({
              description:
                'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
            }),
          ),
          object: Type.Optional(
            Type.Union([Type.String({ description: 'Label for the object.' }), Type.Null()]),
          ),
          parent: Type.Optional(Type.Ref('ObjectHierarchySchema')),
        },
        { description: 'An object detected inside an image.' },
      ),
      Type.Null(),
    ]),
  },
  'ObjectHierarchySchema',
  { ref: 'ObjectHierarchy' },
)

export type ObjectHierarchy = Static<typeof ObjectHierarchySchema>

export const DetectedObjectSchema = Type.Union([
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
        }),
      ),
      object: Type.Optional(
        Type.Union([Type.String({ description: 'Label for the object.' }), Type.Null()]),
      ),
      parent: Type.Optional(ObjectHierarchySchema),
      rectangle: Type.Optional(BoundingRectSchema),
    },
    { ref: 'DetectedObject', description: 'An object detected in an image.' },
  ),
  Type.Null(),
])

export type DetectedObject = Static<typeof DetectedObjectSchema>

export const DetectResultSchema = Type.Union([
  Type.Object(
    {
      metadata: Type.Optional(ImageMetadataSchema),
      objects: Type.Optional(
        Type.Union([
          Type.Array(DetectedObjectSchema, {
            description: 'An array of detected objects.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      requestId: Type.Optional(
        Type.Union([Type.String({ description: 'Id of the REST API request.' }), Type.Null()]),
      ),
    },
    { ref: 'DetectResult', description: 'Result of a DetectImage call.' },
  ),
  Type.Null(),
])

export type DetectResult = Static<typeof DetectResultSchema>

export const DetectedBrandSchema = Type.Union([
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
          readOnly: true,
        }),
      ),
      name: Type.Optional(
        Type.Union([
          Type.String({ description: 'Label for the brand.', readOnly: true }),
          Type.Null(),
        ]),
      ),
      rectangle: Type.Optional(BoundingRectSchema),
    },
    { ref: 'DetectedBrand', description: 'A brand detected in an image.' },
  ),
  Type.Null(),
])

export type DetectedBrand = Static<typeof DetectedBrandSchema>

export const DomainModelResultsSchema = Type.Union([
  Type.Object(
    {
      metadata: Type.Optional(ImageMetadataSchema),
      requestId: Type.Optional(
        Type.Union([Type.String({ description: 'Id of the REST API request.' }), Type.Null()]),
      ),
      result: Type.Optional(Type.Object({}, { description: 'Model-specific response.' })),
    },
    {
      ref: 'DomainModelResults',
      description:
        'Result of image analysis using a specific domain model including additional metadata.',
    },
  ),
  Type.Null(),
])

export type DomainModelResults = Static<typeof DomainModelResultsSchema>

export const FaceDescriptionSchema = Type.Union([
  Type.Object(
    {
      age: Type.Optional(Type.Integer({ description: 'Possible age of the face.' })),
      faceRectangle: Type.Optional(FaceRectangleSchema),
      gender: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('Male'), Type.Literal('Female')], {
            description: 'Possible gender of the face.',
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'FaceDescription', description: 'An object describing a face identified in the image.' },
  ),
  Type.Null(),
])

export type FaceDescription = Static<typeof FaceDescriptionSchema>

export const ImageCaptionSchema = Type.Union([
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({ description: 'The level of confidence the service has in the caption.' }),
      ),
      text: Type.Optional(
        Type.Union([Type.String({ description: 'The text of the caption.' }), Type.Null()]),
      ),
    },
    {
      ref: 'ImageCaption',
      description: 'An image caption, i.e. a brief description of what the image depicts.',
    },
  ),
  Type.Null(),
])

export type ImageCaption = Static<typeof ImageCaptionSchema>

export const ImageDescriptionDetailsSchema = Type.Union([
  Type.Object(
    {
      captions: Type.Optional(
        Type.Union([
          Type.Array(ImageCaptionSchema, {
            description: 'A list of captions, sorted by confidence level.',
          }),
          Type.Null(),
        ]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(Type.Union([Type.String(), Type.Null()]), {
            description: 'A collection of image tags.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'ImageDescriptionDetails',
      description:
        'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
    },
  ),
  Type.Null(),
])

export type ImageDescriptionDetails = Static<typeof ImageDescriptionDetailsSchema>

export const ImageTypeSchema = Type.Union([
  Type.Object(
    {
      clipArtType: Type.Optional(
        Type.Integer({ description: 'Confidence level that the image is a clip art.' }),
      ),
      lineDrawingType: Type.Optional(
        Type.Integer({ description: 'Confidence level that the image is a line drawing.' }),
      ),
    },
    {
      ref: 'ImageType',
      description: 'An object providing possible image types and matching confidence levels.',
    },
  ),
  Type.Null(),
])

export type ImageType = Static<typeof ImageTypeSchema>

export const ImageTagSchema = Type.Union([
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({ description: 'The level of confidence that the entity was observed.' }),
      ),
      hint: Type.Optional(
        Type.Union([
          Type.String({ description: 'Optional hint/details for this tag.' }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.Union([Type.String({ description: 'Name of the entity.' }), Type.Null()]),
      ),
    },
    {
      ref: 'ImageTag',
      description: 'An entity observation in the image, along with the confidence score.',
    },
  ),
  Type.Null(),
])

export type ImageTag = Static<typeof ImageTagSchema>

export const ImageAnalysisSchema = Type.Union([
  Type.Object(
    {
      adult: Type.Optional(AdultInfoSchema),
      brands: Type.Optional(
        Type.Union([
          Type.Array(DetectedBrandSchema, {
            description: 'Array of brands detected in the image.',
          }),
          Type.Null(),
        ]),
      ),
      categories: Type.Optional(
        Type.Union([
          Type.Array(CategorySchema, { description: 'An array indicating identified categories.' }),
          Type.Null(),
        ]),
      ),
      color: Type.Optional(ColorInfoSchema),
      description: Type.Optional(ImageDescriptionDetailsSchema),
      faces: Type.Optional(
        Type.Union([
          Type.Array(FaceDescriptionSchema, {
            description: 'An array of possible faces within the image.',
          }),
          Type.Null(),
        ]),
      ),
      imageType: Type.Optional(ImageTypeSchema),
      metadata: Type.Optional(ImageMetadataSchema),
      objects: Type.Optional(
        Type.Union([
          Type.Array(DetectedObjectSchema, {
            description: 'Array of objects describing what was detected in the image.',
          }),
          Type.Null(),
        ]),
      ),
      requestId: Type.Optional(
        Type.Union([Type.String({ description: 'Id of the REST API request.' }), Type.Null()]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(ImageTagSchema, { description: 'A list of tags with confidence level.' }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'ImageAnalysis', description: 'Result of AnalyzeImage operation.' },
  ),
  Type.Null(),
])

export type ImageAnalysis = Static<typeof ImageAnalysisSchema>

export const ImageDescriptionSchema = Type.Union([
  Type.Object(
    {
      description: Type.Optional(ImageDescriptionDetailsSchema),
      metadata: Type.Optional(ImageMetadataSchema),
      requestId: Type.Optional(
        Type.Union([Type.String({ description: 'Id of the REST API request.' }), Type.Null()]),
      ),
    },
    {
      ref: 'ImageDescription',
      description:
        'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
    },
  ),
  Type.Null(),
])

export type ImageDescription = Static<typeof ImageDescriptionSchema>

export const ImageUrlSchema = Type.Object(
  { url: Type.String({ description: 'Publicly reachable URL of an image.' }) },
  { ref: 'ImageUrl' },
)

export type ImageUrl = Static<typeof ImageUrlSchema>

export const LandmarkResultsSchema = Type.Union([
  Type.Object(
    {
      landmarks: Type.Optional(
        Type.Union([
          Type.Array(LandmarksModelSchema, {
            description: 'List of landmarks recognized in the image.',
          }),
          Type.Null(),
        ]),
      ),
      metadata: Type.Optional(ImageMetadataSchema),
      requestId: Type.Optional(
        Type.Union([Type.String({ description: 'Id of the REST API request.' }), Type.Null()]),
      ),
    },
    {
      ref: 'LandmarkResults',
      description: 'Result of domain-specific classifications for the domain of landmarks.',
    },
  ),
  Type.Null(),
])

export type LandmarkResults = Static<typeof LandmarkResultsSchema>

export const ModelDescriptionSchema = Type.Union([
  Type.Object(
    {
      categories: Type.Optional(
        Type.Union([
          Type.Array(Type.Union([Type.String(), Type.Null()]), {
            description: 'Categories of the model.',
          }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.Union([Type.String({ description: 'The name of the model.' }), Type.Null()]),
      ),
    },
    {
      ref: 'ModelDescription',
      description: 'An object describing supported model by name and categories.',
    },
  ),
  Type.Null(),
])

export type ModelDescription = Static<typeof ModelDescriptionSchema>

export const ListModelsResultSchema = Type.Union([
  Type.Object(
    {
      models: Type.Optional(
        Type.Union([
          Type.Array(ModelDescriptionSchema, {
            description: 'An array of supported models.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'ListModelsResult', description: 'Result of the List Domain Models operation.' },
  ),
  Type.Null(),
])

export type ListModelsResult = Static<typeof ListModelsResultSchema>

export const OcrWordSchema = Type.Union([
  Type.Object(
    {
      boundingBox: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          }),
          Type.Null(),
        ]),
      ),
      text: Type.Optional(
        Type.Union([
          Type.String({ description: 'String value of a recognized word.' }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'OcrWord', description: 'Information on a recognized word.' },
  ),
  Type.Null(),
])

export type OcrWord = Static<typeof OcrWordSchema>

export const OcrLineSchema = Type.Union([
  Type.Object(
    {
      boundingBox: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          }),
          Type.Null(),
        ]),
      ),
      words: Type.Optional(
        Type.Union([
          Type.Array(OcrWordSchema, {
            description: 'An array of objects, where each object represents a recognized word.',
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'OcrLine', description: 'An object describing a single recognized line of text.' },
  ),
  Type.Null(),
])

export type OcrLine = Static<typeof OcrLineSchema>

export const OcrRegionSchema = Type.Union([
  Type.Object(
    {
      boundingBox: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          }),
          Type.Null(),
        ]),
      ),
      lines: Type.Optional(
        Type.Union([
          Type.Array(OcrLineSchema, { description: 'An array of recognized lines of text.' }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'OcrRegion',
      description:
        'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
    },
  ),
  Type.Null(),
])

export type OcrRegion = Static<typeof OcrRegionSchema>

export const OcrResultSchema = Type.Union([
  Type.Object(
    {
      language: Type.Optional(
        Type.Union([
          Type.String({ description: 'The BCP-47 language code of the text in the image.' }),
          Type.Null(),
        ]),
      ),
      orientation: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
          }),
          Type.Null(),
        ]),
      ),
      regions: Type.Optional(
        Type.Union([
          Type.Array(OcrRegionSchema, {
            description:
              'An array of objects, where each object represents a region of recognized text.',
          }),
          Type.Null(),
        ]),
      ),
      textAngle: Type.Optional(
        Type.Number({
          description:
            'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
        }),
      ),
    },
    { ref: 'OcrResult' },
  ),
  Type.Null(),
])

export type OcrResult = Static<typeof OcrResultSchema>

export const TagResultSchema = Type.Union([
  Type.Object(
    {
      metadata: Type.Optional(ImageMetadataSchema),
      requestId: Type.Optional(
        Type.Union([Type.String({ description: 'Id of the REST API request.' }), Type.Null()]),
      ),
      tags: Type.Optional(
        Type.Union([
          Type.Array(ImageTagSchema, { description: 'A list of tags with confidence level.' }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'TagResult',
      description: 'The results of a image tag operation, including any tags and image metadata.',
    },
  ),
  Type.Null(),
])

export type TagResult = Static<typeof TagResultSchema>

export const DescriptionExcludeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('Celebrities'), Type.Literal('Landmarks')])),
  ),
)
export const DetectOrientationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const EndpointParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OcrLanguageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('unk'),
          Type.Literal('zh-Hans'),
          Type.Literal('zh-Hant'),
          Type.Literal('cs'),
          Type.Literal('da'),
          Type.Literal('nl'),
          Type.Literal('en'),
          Type.Literal('fi'),
          Type.Literal('fr'),
          Type.Literal('de'),
          Type.Literal('el'),
          Type.Literal('hu'),
          Type.Literal('it'),
          Type.Literal('ja'),
          Type.Literal('ko'),
          Type.Literal('nb'),
          Type.Literal('pl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('es'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('ar'),
          Type.Literal('ro'),
          Type.Literal('sr-Cyrl'),
          Type.Literal('sr-Latn'),
          Type.Literal('sk'),
        ],
        { default: 'unk' },
      ),
    ),
  ),
)
export const ServiceLanguageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('ja'),
          Type.Literal('pt'),
          Type.Literal('zh'),
        ],
        { default: 'en' },
      ),
    ),
  ),
)
export const VisualFeaturesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('ImageType'),
        Type.Literal('Faces'),
        Type.Literal('Adult'),
        Type.Literal('Categories'),
        Type.Literal('Color'),
        Type.Literal('Tags'),
        Type.Literal('Description'),
        Type.Literal('Objects'),
        Type.Literal('Brands'),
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
    'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
    'multipart/form-data': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
  },
  description: 'An image stream.',
  required: true,
  'x-ms-parameter-location': 'method',
}
export const ImageUrlRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) } },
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
