import { t } from 'elysia'

export const AdultInfoSchema = t.Union([
  t.Object(
    {
      adultScore: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
        }),
      ),
      goreScore: t.Optional(
        t.Number({
          format: 'double',
          description: 'Score from 0 to 1 that indicates how gory is the image.',
        }),
      ),
      isAdultContent: t.Optional(
        t.Boolean({
          description: 'A value indicating if the image contains adult-oriented content.',
        }),
      ),
      isGoryContent: t.Optional(
        t.Boolean({ description: 'A value indicating if the image is gory.' }),
      ),
      isRacyContent: t.Optional(
        t.Boolean({ description: 'A value indicating if the image is racy.' }),
      ),
      racyScore: t.Optional(
        t.Number({
          format: 'double',
          description: 'Score from 0 to 1 that indicates how suggestive is the image.',
        }),
      ),
    },
    {
      description:
        'An object describing whether the image contains adult-oriented content and/or is racy.',
    },
  ),
  t.Null(),
])

export const BoundingRectSchema = t.Object(
  {
    h: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height measured from the top-left point of the area, in pixels.',
      }),
    ),
    w: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width measured from the top-left point of the area, in pixels.',
      }),
    ),
    x: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X-coordinate of the top left point of the area, in pixels.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y-coordinate of the top left point of the area, in pixels.',
      }),
    ),
  },
  { description: 'A bounding box for an area inside an image.' },
)

export const ImageMetadataSchema = t.Union([
  t.Object(
    {
      format: t.Optional(t.Union([t.String({ description: 'Image format.' }), t.Null()])),
      height: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Image height, in pixels.',
        }),
      ),
      width: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Image width, in pixels.',
        }),
      ),
    },
    { description: 'Image metadata.' },
  ),
  t.Null(),
])

export const AreaOfInterestResultSchema = t.Union([
  t.Object(
    {
      areaOfInterest: t.Optional(BoundingRectSchema),
      metadata: t.Optional(ImageMetadataSchema),
      requestId: t.Optional(
        t.Union([t.String({ description: 'Id of the REST API request.' }), t.Null()]),
      ),
    },
    { description: 'Result of AreaOfInterest operation.' },
  ),
  t.Null(),
])

export const FaceRectangleSchema = t.Union([
  t.Object(
    {
      height: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Height measured from the top-left point of the face, in pixels.',
        }),
      ),
      left: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'X-coordinate of the top left point of the face, in pixels.',
        }),
      ),
      top: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Y-coordinate of the top left point of the face, in pixels.',
        }),
      ),
      width: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Width measured from the top-left point of the face, in pixels.',
        }),
      ),
    },
    { description: 'An object describing face rectangle.' },
  ),
  t.Null(),
])

export const CelebritiesModelSchema = t.Union([
  t.Object(
    {
      confidence: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
        }),
      ),
      faceRectangle: t.Optional(FaceRectangleSchema),
      name: t.Optional(t.Union([t.String({ description: 'Name of the celebrity.' }), t.Null()])),
    },
    { description: 'An object describing possible celebrity identification.' },
  ),
  t.Null(),
])

export const LandmarksModelSchema = t.Union([
  t.Object(
    {
      confidence: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
        }),
      ),
      name: t.Optional(t.Union([t.String({ description: 'Name of the landmark.' }), t.Null()])),
    },
    { description: 'A landmark recognized in the image.' },
  ),
  t.Null(),
])

export const CategoryDetailSchema = t.Union([
  t.Object(
    {
      celebrities: t.Optional(
        t.Union([
          t.Array(CelebritiesModelSchema, {
            description: 'An array of celebrities if any identified.',
          }),
          t.Null(),
        ]),
      ),
      landmarks: t.Optional(
        t.Union([
          t.Array(LandmarksModelSchema, {
            description: 'An array of landmarks if any identified.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'An object describing additional category details.' },
  ),
  t.Null(),
])

export const CategorySchema = t.Union([
  t.Object(
    {
      detail: t.Optional(CategoryDetailSchema),
      name: t.Optional(t.Union([t.String({ description: 'Name of the category.' }), t.Null()])),
      score: t.Optional(t.Number({ format: 'double', description: 'Scoring of the category.' })),
    },
    { description: 'An object describing identified category.' },
  ),
  t.Null(),
])

export const CelebrityResultsSchema = t.Union([
  t.Object(
    {
      celebrities: t.Optional(
        t.Union([
          t.Array(CelebritiesModelSchema, {
            description: 'List of celebrities recognized in the image.',
          }),
          t.Null(),
        ]),
      ),
      metadata: t.Optional(ImageMetadataSchema),
      requestId: t.Optional(
        t.Union([t.String({ description: 'Id of the REST API request.' }), t.Null()]),
      ),
    },
    { description: 'Result of domain-specific classifications for the domain of celebrities.' },
  ),
  t.Null(),
])

export const ColorInfoSchema = t.Union([
  t.Object(
    {
      accentColor: t.Optional(
        t.Union([t.String({ description: 'Possible accent color.' }), t.Null()]),
      ),
      dominantColorBackground: t.Optional(
        t.Union([t.String({ description: 'Possible dominant background color.' }), t.Null()]),
      ),
      dominantColorForeground: t.Optional(
        t.Union([t.String({ description: 'Possible dominant foreground color.' }), t.Null()]),
      ),
      dominantColors: t.Optional(
        t.Union([
          t.Array(t.Union([t.String(), t.Null()]), {
            description: 'An array of possible dominant colors.',
          }),
          t.Null(),
        ]),
      ),
      isBWImg: t.Optional(
        t.Boolean({ description: 'A value indicating if the image is black and white.' }),
      ),
    },
    { description: 'An object providing additional metadata describing color attributes.' },
  ),
  t.Null(),
])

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

export const ObjectHierarchySchema = t.Recursive((Self) =>
  t.Union([
    t.Object(
      {
        confidence: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
          }),
        ),
        object: t.Optional(t.Union([t.String({ description: 'Label for the object.' }), t.Null()])),
        parent: t.Optional(Self),
      },
      { description: 'An object detected inside an image.' },
    ),
    t.Null(),
  ]),
)

export const DetectedObjectSchema = t.Union([
  t.Object(
    {
      confidence: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
        }),
      ),
      object: t.Optional(t.Union([t.String({ description: 'Label for the object.' }), t.Null()])),
      parent: t.Optional(ObjectHierarchySchema),
      rectangle: t.Optional(BoundingRectSchema),
    },
    { description: 'An object detected in an image.' },
  ),
  t.Null(),
])

export const DetectResultSchema = t.Union([
  t.Object(
    {
      metadata: t.Optional(ImageMetadataSchema),
      objects: t.ReadonlyOptional(
        t.Union([
          t.Array(DetectedObjectSchema, {
            description: 'An array of detected objects.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      requestId: t.Optional(
        t.Union([t.String({ description: 'Id of the REST API request.' }), t.Null()]),
      ),
    },
    { description: 'Result of a DetectImage call.' },
  ),
  t.Null(),
])

export const DetectedBrandSchema = t.Union([
  t.Object(
    {
      confidence: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description:
            'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
          readOnly: true,
        }),
      ),
      name: t.ReadonlyOptional(
        t.Union([t.String({ description: 'Label for the brand.', readOnly: true }), t.Null()]),
      ),
      rectangle: t.Optional(BoundingRectSchema),
    },
    { description: 'A brand detected in an image.' },
  ),
  t.Null(),
])

export const DomainModelResultsSchema = t.Union([
  t.Object(
    {
      metadata: t.Optional(ImageMetadataSchema),
      requestId: t.Optional(
        t.Union([t.String({ description: 'Id of the REST API request.' }), t.Null()]),
      ),
      result: t.Optional(t.Object({}, { description: 'Model-specific response.' })),
    },
    {
      description:
        'Result of image analysis using a specific domain model including additional metadata.',
    },
  ),
  t.Null(),
])

export const FaceDescriptionSchema = t.Union([
  t.Object(
    {
      age: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Possible age of the face.',
        }),
      ),
      faceRectangle: t.Optional(FaceRectangleSchema),
      gender: t.Optional(
        t.Union([
          t.UnionEnum(['Male', 'Female'], {
            description: 'Possible gender of the face.',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'An object describing a face identified in the image.' },
  ),
  t.Null(),
])

export const ImageCaptionSchema = t.Union([
  t.Object(
    {
      confidence: t.Optional(
        t.Number({
          format: 'double',
          description: 'The level of confidence the service has in the caption.',
        }),
      ),
      text: t.Optional(t.Union([t.String({ description: 'The text of the caption.' }), t.Null()])),
    },
    { description: 'An image caption, i.e. a brief description of what the image depicts.' },
  ),
  t.Null(),
])

export const ImageDescriptionDetailsSchema = t.Union([
  t.Object(
    {
      captions: t.Optional(
        t.Union([
          t.Array(ImageCaptionSchema, {
            description: 'A list of captions, sorted by confidence level.',
          }),
          t.Null(),
        ]),
      ),
      tags: t.Optional(
        t.Union([
          t.Array(t.Union([t.String(), t.Null()]), { description: 'A collection of image tags.' }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
    },
  ),
  t.Null(),
])

export const ImageTypeSchema = t.Union([
  t.Object(
    {
      clipArtType: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Confidence level that the image is a clip art.',
        }),
      ),
      lineDrawingType: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Confidence level that the image is a line drawing.',
        }),
      ),
    },
    { description: 'An object providing possible image types and matching confidence levels.' },
  ),
  t.Null(),
])

export const ImageTagSchema = t.Union([
  t.Object(
    {
      confidence: t.Optional(
        t.Number({
          format: 'double',
          description: 'The level of confidence that the entity was observed.',
        }),
      ),
      hint: t.Optional(
        t.Union([t.String({ description: 'Optional hint/details for this tag.' }), t.Null()]),
      ),
      name: t.Optional(t.Union([t.String({ description: 'Name of the entity.' }), t.Null()])),
    },
    { description: 'An entity observation in the image, along with the confidence score.' },
  ),
  t.Null(),
])

export const ImageAnalysisSchema = t.Union([
  t.Object(
    {
      adult: t.Optional(AdultInfoSchema),
      brands: t.Optional(
        t.Union([
          t.Array(DetectedBrandSchema, { description: 'Array of brands detected in the image.' }),
          t.Null(),
        ]),
      ),
      categories: t.Optional(
        t.Union([
          t.Array(CategorySchema, { description: 'An array indicating identified categories.' }),
          t.Null(),
        ]),
      ),
      color: t.Optional(ColorInfoSchema),
      description: t.Optional(ImageDescriptionDetailsSchema),
      faces: t.Optional(
        t.Union([
          t.Array(FaceDescriptionSchema, {
            description: 'An array of possible faces within the image.',
          }),
          t.Null(),
        ]),
      ),
      imageType: t.Optional(ImageTypeSchema),
      metadata: t.Optional(ImageMetadataSchema),
      objects: t.Optional(
        t.Union([
          t.Array(DetectedObjectSchema, {
            description: 'Array of objects describing what was detected in the image.',
          }),
          t.Null(),
        ]),
      ),
      requestId: t.Optional(
        t.Union([t.String({ description: 'Id of the REST API request.' }), t.Null()]),
      ),
      tags: t.Optional(
        t.Union([
          t.Array(ImageTagSchema, { description: 'A list of tags with confidence level.' }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Result of AnalyzeImage operation.' },
  ),
  t.Null(),
])

export const ImageDescriptionSchema = t.Union([
  t.Object(
    {
      description: t.Optional(ImageDescriptionDetailsSchema),
      metadata: t.Optional(ImageMetadataSchema),
      requestId: t.Optional(
        t.Union([t.String({ description: 'Id of the REST API request.' }), t.Null()]),
      ),
    },
    {
      description:
        'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
    },
  ),
  t.Null(),
])

export const ImageUrlSchema = t.Object({
  url: t.String({ description: 'Publicly reachable URL of an image.' }),
})

export const LandmarkResultsSchema = t.Union([
  t.Object(
    {
      landmarks: t.Optional(
        t.Union([
          t.Array(LandmarksModelSchema, {
            description: 'List of landmarks recognized in the image.',
          }),
          t.Null(),
        ]),
      ),
      metadata: t.Optional(ImageMetadataSchema),
      requestId: t.Optional(
        t.Union([t.String({ description: 'Id of the REST API request.' }), t.Null()]),
      ),
    },
    { description: 'Result of domain-specific classifications for the domain of landmarks.' },
  ),
  t.Null(),
])

export const ModelDescriptionSchema = t.Union([
  t.Object(
    {
      categories: t.Optional(
        t.Union([
          t.Array(t.Union([t.String(), t.Null()]), { description: 'Categories of the model.' }),
          t.Null(),
        ]),
      ),
      name: t.Optional(t.Union([t.String({ description: 'The name of the model.' }), t.Null()])),
    },
    { description: 'An object describing supported model by name and categories.' },
  ),
  t.Null(),
])

export const ListModelsResultSchema = t.Union([
  t.Object(
    {
      models: t.ReadonlyOptional(
        t.Union([
          t.Array(ModelDescriptionSchema, {
            description: 'An array of supported models.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Result of the List Domain Models operation.' },
  ),
  t.Null(),
])

export const OcrWordSchema = t.Union([
  t.Object(
    {
      boundingBox: t.Optional(
        t.Union([
          t.String({
            description:
              'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          }),
          t.Null(),
        ]),
      ),
      text: t.Optional(
        t.Union([t.String({ description: 'String value of a recognized word.' }), t.Null()]),
      ),
    },
    { description: 'Information on a recognized word.' },
  ),
  t.Null(),
])

export const OcrLineSchema = t.Union([
  t.Object(
    {
      boundingBox: t.Optional(
        t.Union([
          t.String({
            description:
              'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          }),
          t.Null(),
        ]),
      ),
      words: t.Optional(
        t.Union([
          t.Array(OcrWordSchema, {
            description: 'An array of objects, where each object represents a recognized word.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'An object describing a single recognized line of text.' },
  ),
  t.Null(),
])

export const OcrRegionSchema = t.Union([
  t.Object(
    {
      boundingBox: t.Optional(
        t.Union([
          t.String({
            description:
              'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          }),
          t.Null(),
        ]),
      ),
      lines: t.Optional(
        t.Union([
          t.Array(OcrLineSchema, { description: 'An array of recognized lines of text.' }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
    },
  ),
  t.Null(),
])

export const OcrResultSchema = t.Union([
  t.Object({
    language: t.Optional(
      t.Union([
        t.String({ description: 'The BCP-47 language code of the text in the image.' }),
        t.Null(),
      ]),
    ),
    orientation: t.Optional(
      t.Union([
        t.String({
          description:
            "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
        }),
        t.Null(),
      ]),
    ),
    regions: t.Optional(
      t.Union([
        t.Array(OcrRegionSchema, {
          description:
            'An array of objects, where each object represents a region of recognized text.',
        }),
        t.Null(),
      ]),
    ),
    textAngle: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
      }),
    ),
  }),
  t.Null(),
])

export const TagResultSchema = t.Union([
  t.Object(
    {
      metadata: t.Optional(ImageMetadataSchema),
      requestId: t.Optional(
        t.Union([t.String({ description: 'Id of the REST API request.' }), t.Null()]),
      ),
      tags: t.Optional(
        t.Union([
          t.Array(ImageTagSchema, { description: 'A list of tags with confidence level.' }),
          t.Null(),
        ]),
      ),
    },
    { description: 'The results of a image tag operation, including any tags and image metadata.' },
  ),
  t.Null(),
])
