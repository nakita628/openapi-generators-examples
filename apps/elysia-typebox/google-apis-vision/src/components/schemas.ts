import { t } from 'elysia'

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the input will be read from.' },
)

export const InputConfigSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: t.Optional(GcsSourceSchema),
    mimeType: t.Optional(
      t.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  { description: 'The desired input location and metadata.' },
)

export const ImageAnnotationContextSchema = t.Object(
  {
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: t.Optional(t.String({ description: 'The URI of the file used to produce the image.' })),
  },
  {
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export const NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const VertexSchema = t.Object(
  {
    x: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X coordinate.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y coordinate.',
      }),
    ),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export const BoundingPolySchema = t.Object(
  {
    normalizedVertices: t.Optional(
      t.Array(NormalizedVertexSchema, { description: 'The bounding polygon normalized vertices.' }),
    ),
    vertices: t.Optional(t.Array(VertexSchema, { description: 'The bounding polygon vertices.' })),
  },
  { description: 'A bounding polygon for the detected image annotation.' },
)

export const CropHintSchema = t.Object(
  {
    boundingPoly: t.Optional(BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of this being a salient region. Range [0, 1].',
      }),
    ),
    importanceFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  { description: 'Single crop hint that is used to generate a new crop when serving an image.' },
)

export const CropHintsAnnotationSchema = t.Object(
  { cropHints: t.Optional(t.Array(CropHintSchema, { description: 'Crop hint results.' })) },
  { description: 'Set of crop hints that are used to generate new crops when serving images.' },
)

export const PositionSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
    z: t.Optional(t.Number({ format: 'float', description: 'Z coordinate (or depth).' })),
  },
  {
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export const LandmarkSchema = t.Object(
  {
    position: t.Optional(PositionSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_LANDMARK',
          'LEFT_EYE',
          'RIGHT_EYE',
          'LEFT_OF_LEFT_EYEBROW',
          'RIGHT_OF_LEFT_EYEBROW',
          'LEFT_OF_RIGHT_EYEBROW',
          'RIGHT_OF_RIGHT_EYEBROW',
          'MIDPOINT_BETWEEN_EYES',
          'NOSE_TIP',
          'UPPER_LIP',
          'LOWER_LIP',
          'MOUTH_LEFT',
          'MOUTH_RIGHT',
          'MOUTH_CENTER',
          'NOSE_BOTTOM_RIGHT',
          'NOSE_BOTTOM_LEFT',
          'NOSE_BOTTOM_CENTER',
          'LEFT_EYE_TOP_BOUNDARY',
          'LEFT_EYE_RIGHT_CORNER',
          'LEFT_EYE_BOTTOM_BOUNDARY',
          'LEFT_EYE_LEFT_CORNER',
          'RIGHT_EYE_TOP_BOUNDARY',
          'RIGHT_EYE_RIGHT_CORNER',
          'RIGHT_EYE_BOTTOM_BOUNDARY',
          'RIGHT_EYE_LEFT_CORNER',
          'LEFT_EYEBROW_UPPER_MIDPOINT',
          'RIGHT_EYEBROW_UPPER_MIDPOINT',
          'LEFT_EAR_TRAGION',
          'RIGHT_EAR_TRAGION',
          'LEFT_EYE_PUPIL',
          'RIGHT_EYE_PUPIL',
          'FOREHEAD_GLABELLA',
          'CHIN_GNATHION',
          'CHIN_LEFT_GONION',
          'CHIN_RIGHT_GONION',
          'LEFT_CHEEK_CENTER',
          'RIGHT_CHEEK_CENTER',
        ],
        { description: 'Face landmark type.', default: undefined },
      ),
    ),
  },
  { description: 'A face-specific landmark (for example, a face feature).' },
)

export const FaceAnnotationSchema = t.Object(
  {
    angerLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Anger likelihood.',
        default: undefined,
      }),
    ),
    blurredLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Blurred likelihood.',
        default: undefined,
      }),
    ),
    boundingPoly: t.Optional(BoundingPolySchema),
    detectionConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: t.Optional(BoundingPolySchema),
    headwearLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Headwear likelihood.',
        default: undefined,
      }),
    ),
    joyLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Joy likelihood.',
        default: undefined,
      }),
    ),
    landmarkingConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: t.Optional(t.Array(LandmarkSchema, { description: 'Detected face landmarks.' })),
    panAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    rollAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Sorrow likelihood.',
        default: undefined,
      }),
    ),
    surpriseLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Surprise likelihood.',
        default: undefined,
      }),
    ),
    tiltAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Under-exposed likelihood.',
        default: undefined,
      }),
    ),
  },
  { description: 'A face annotation object contains the results of face detection.' },
)

export const DetectedBreakSchema = t.Object(
  {
    isPrefix: t.Optional(t.Boolean({ description: 'True if break prepends the element.' })),
    type: t.Optional(
      t.UnionEnum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'], {
        description: 'Detected break type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Detected start or end of a structural component.' },
)

export const DetectedLanguageSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Detected language for a structural component.' },
)

export const TextPropertySchema = t.Object(
  {
    detectedBreak: t.Optional(DetectedBreakSchema),
    detectedLanguages: t.Optional(
      t.Array(DetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  { description: 'Additional information detected on the structural component.' },
)

export const SymbolSchema = t.Object(
  {
    boundingBox: t.Optional(BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the symbol. Range [0, 1].',
      }),
    ),
    property: t.Optional(TextPropertySchema),
    text: t.Optional(t.String({ description: 'The actual UTF-8 representation of the symbol.' })),
  },
  { description: 'A single symbol representation.' },
)

export const WordSchema = t.Object(
  {
    boundingBox: t.Optional(BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the word. Range [0, 1].',
      }),
    ),
    property: t.Optional(TextPropertySchema),
    symbols: t.Optional(
      t.Array(SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { description: 'A word representation.' },
)

export const ParagraphSchema = t.Object(
  {
    boundingBox: t.Optional(BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: t.Optional(TextPropertySchema),
    words: t.Optional(t.Array(WordSchema, { description: 'List of all words in this paragraph.' })),
  },
  { description: 'Structural unit of text representing a number of words in certain order.' },
)

export const BlockSchema = t.Object(
  {
    blockType: t.Optional(
      t.UnionEnum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'], {
        description: 'Detected block type (text, image etc) for this block.',
        default: undefined,
      }),
    ),
    boundingBox: t.Optional(BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the block. Range [0, 1].',
      }),
    ),
    paragraphs: t.Optional(
      t.Array(ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: t.Optional(TextPropertySchema),
  },
  { description: 'Logical element on the page.' },
)

export const PageSchema = t.Object(
  {
    blocks: t.Optional(
      t.Array(BlockSchema, { description: 'List of blocks of text, images etc on this page.' }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the page. Range [0, 1].',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: t.Optional(TextPropertySchema),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { description: 'Detected page from OCR.' },
)

export const TextAnnotationSchema = t.Object(
  {
    pages: t.Optional(t.Array(PageSchema, { description: 'List of pages detected by OCR.' })),
    text: t.Optional(t.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export const ColorSchema = t.Object(
  {
    alpha: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export const ColorInfoSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    pixelFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: 'Image-specific score for this color. Value in range [0, 1].',
      }),
    ),
  },
  {
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export const DominantColorsAnnotationSchema = t.Object(
  {
    colors: t.Optional(
      t.Array(ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  { description: 'Set of dominant colors and their corresponding scores.' },
)

export const ImagePropertiesSchema = t.Object(
  { dominantColors: t.Optional(DominantColorsAnnotationSchema) },
  { description: 'Stores image properties, such as dominant colors.' },
)

export const LatLngSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export const LocationInfoSchema = t.Object(
  { latLng: t.Optional(LatLngSchema) },
  { description: 'Detected entity location information.' },
)

export const PropertySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the property.' })),
    uint64Value: t.Optional(t.String({ description: 'Value of numeric properties.' })),
    value: t.Optional(t.String({ description: 'Value of the property.' })),
  },
  { description: 'A `Property` consists of a user-supplied name/value pair.' },
)

export const EntityAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Entity textual description, expressed in its `locale` language.' }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: t.Optional(
      t.Array(LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: t.Optional(
      t.Array(PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  { description: 'Set of detected entity features.' },
)

export const LocalizedObjectAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(BoundingPolySchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Set of detected objects with bounding boxes.' },
)

export const ObjectAnnotationSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Prediction for what the object in the bounding box is.' },
)

export const KeyValueSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  { description: 'A product label represented as a key-value pair.' },
)

export const ProductSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: t.Optional(
      t.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: t.Optional(
      t.Array(KeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { description: 'A Product contains ReferenceImages.' },
)

export const ResultSchema = t.Object(
  {
    image: t.Optional(
      t.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: t.Optional(ProductSchema),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  { description: 'Information about a product.' },
)

export const GroupedResultSchema = t.Object(
  {
    boundingPoly: t.Optional(BoundingPolySchema),
    objectAnnotations: t.Optional(
      t.Array(ObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: t.Optional(
      t.Array(ResultSchema, { description: 'List of results, one for each product match.' }),
    ),
  },
  { description: 'Information about the products similar to a single product in a query image.' },
)

export const ProductSearchResultsSchema = t.Object(
  {
    indexTime: t.Optional(
      t.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: t.Optional(
      t.Array(GroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: t.Optional(
      t.Array(ResultSchema, { description: 'List of results, one for each product match.' }),
    ),
  },
  { description: 'Results for a product search request.' },
)

export const SafeSearchAnnotationSchema = t.Object(
  {
    adult: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        default: undefined,
      }),
    ),
    medical: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Likelihood that this is a medical image.',
        default: undefined,
      }),
    ),
    racy: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        default: undefined,
      }),
    ),
    spoof: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        default: undefined,
      }),
    ),
    violence: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export const WebLabelSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Label for extra metadata.' })),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Label to provide extra metadata for the web detection.' },
)

export const WebImageSchema = t.Object(
  {
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the image.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result image URL.' })),
  },
  { description: 'Metadata for online images.' },
)

export const WebPageSchema = t.Object(
  {
    fullMatchingImages: t.Optional(
      t.Array(WebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: t.Optional(
      t.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(WebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the web page.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result web page URL.' })),
  },
  { description: 'Metadata for web pages.' },
)

export const WebEntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: t.Optional(t.String({ description: 'Opaque entity ID.' })),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  { description: 'Entity deduced from similar images on the Internet.' },
)

export const WebDetectionSchema = t.Object(
  {
    bestGuessLabels: t.Optional(
      t.Array(WebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: t.Optional(
      t.Array(WebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: t.Optional(
      t.Array(WebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(WebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: t.Optional(
      t.Array(WebImageSchema, { description: 'The visually similar image results.' }),
    ),
    webEntities: t.Optional(
      t.Array(WebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  { description: 'Relevant information for the image from the Internet.' },
)

export const AnnotateImageResponseSchema = t.Object(
  {
    context: t.Optional(ImageAnnotationContextSchema),
    cropHintsAnnotation: t.Optional(CropHintsAnnotationSchema),
    error: t.Optional(StatusSchema),
    faceAnnotations: t.Optional(
      t.Array(FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: t.Optional(TextAnnotationSchema),
    imagePropertiesAnnotation: t.Optional(ImagePropertiesSchema),
    labelAnnotations: t.Optional(
      t.Array(EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: t.Optional(
      t.Array(EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: t.Optional(
      t.Array(LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: t.Optional(
      t.Array(EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: t.Optional(ProductSearchResultsSchema),
    safeSearchAnnotation: t.Optional(SafeSearchAnnotationSchema),
    textAnnotations: t.Optional(
      t.Array(EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: t.Optional(WebDetectionSchema),
  },
  { description: 'Response to an image annotation request.' },
)

export const AnnotateFileResponseSchema = t.Object(
  {
    error: t.Optional(StatusSchema),
    inputConfig: t.Optional(InputConfigSchema),
    responses: t.Optional(
      t.Array(AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This field gives the total number of pages in the file.',
      }),
    ),
  },
  {
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export const GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the output will be written to.' },
)

export const OutputConfigSchema = t.Object(
  {
    batchSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: t.Optional(GcsDestinationSchema),
  },
  { description: 'The desired output location and metadata.' },
)

export const AsyncAnnotateFileResponseSchema = t.Object(
  { outputConfig: t.Optional(OutputConfigSchema) },
  { description: 'The response for a single offline file annotation request.' },
)

export const AsyncBatchAnnotateFilesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'Response to an async batch file annotation request.' },
)

export const AsyncBatchAnnotateImagesResponseSchema = t.Object(
  { outputConfig: t.Optional(OutputConfigSchema) },
  { description: 'Response to an async batch image annotation request.' },
)

export const BatchAnnotateFilesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(AnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'A list of file annotation responses.' },
)

export const BatchOperationMetadataSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED'], {
        description: 'The current state of the batch operation.',
        default: undefined,
      }),
    ),
    submitTime: t.Optional(
      t.String({ description: 'The time when the batch request was submitted to the server.' }),
    ),
  },
  {
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVisionV1p1beta1FeatureSchema = t.Object(
  {
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of results of this type. Does not apply to `TEXT_DETECTION`, `DOCUMENT_TEXT_DETECTION`, or `CROP_HINTS`.',
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Model to use for the feature. Supported values: "builtin/stable" (the default if unset) and "builtin/latest". `DOCUMENT_TEXT_DETECTION` and `TEXT_DETECTION` also support "builtin/weekly" for the bleeding edge release updated weekly.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'FACE_DETECTION',
          'LANDMARK_DETECTION',
          'LOGO_DETECTION',
          'LABEL_DETECTION',
          'TEXT_DETECTION',
          'DOCUMENT_TEXT_DETECTION',
          'SAFE_SEARCH_DETECTION',
          'IMAGE_PROPERTIES',
          'CROP_HINTS',
          'WEB_DETECTION',
          'PRODUCT_SEARCH',
          'OBJECT_LOCALIZATION',
        ],
        { description: 'The feature type.', default: undefined },
      ),
    ),
  },
  {
    description:
      'The type of Google Cloud Vision API detection to perform, and the maximum number of results to return for that type. Multiple `Feature` objects can be specified in the `features` list.',
  },
)

export const GoogleCloudVisionV1p1beta1CropHintsParamsSchema = t.Object(
  {
    aspectRatios: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description:
          'Aspect ratios in floats, representing the ratio of the width to the height of the image. For example, if the desired aspect ratio is 4/3, the corresponding float value should be 1.33333. If not specified, the best possible crop is returned. The number of provided aspect ratios is limited to a maximum of 16; any aspect ratios provided after the 16th are ignored.',
      }),
    ),
  },
  { description: 'Parameters for crop hints annotation request.' },
)

export const GoogleCloudVisionV1p1beta1LatLongRectSchema = t.Object(
  { maxLatLng: t.Optional(LatLngSchema), minLatLng: t.Optional(LatLngSchema) },
  { description: 'Rectangle determined by min and max `LatLng` pairs.' },
)

export const GoogleCloudVisionV1p1beta1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVisionV1p1beta1VertexSchema = t.Object(
  {
    x: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X coordinate.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y coordinate.',
      }),
    ),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudVisionV1p1beta1BoundingPolySchema = t.Object(
  {
    normalizedVertices: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  { description: 'A bounding polygon for the detected image annotation.' },
)

export const GoogleCloudVisionV1p1beta1ProductSearchParamsSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    filter: t.Optional(
      t.String({
        description:
          'The filtering expression. This can be used to restrict search results based on Product labels. We currently support an AND of OR of key-value expressions, where each expression within an OR must have the same key. An \'=\' should be used to connect the key and value. For example, "(color = red OR color = blue) AND brand = Google" is acceptable, but "(color = red OR brand = Google)" is not acceptable. "color: red" is not acceptable because it uses a \':\' instead of an \'=\'.',
      }),
    ),
    productCategories: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of product categories to search in. Currently, we only consider the first category, and either "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1", or "general-v1" should be specified. The legacy categories "homegoods", "apparel", and "toys" are still supported but will be deprecated. For new products, please use "homegoods-v2", "apparel-v2", or "toys-v2" for better product search accuracy. It is recommended to migrate existing products to these categories as well.',
      }),
    ),
    productSet: t.Optional(
      t.String({
        description:
          'The resource name of a ProductSet to be searched for similar images. Format is: `projects/PROJECT_ID/locations/LOC_ID/productSets/PRODUCT_SET_ID`.',
      }),
    ),
  },
  { description: 'Parameters for a product search request.' },
)

export const GoogleCloudVisionV1p1beta1TextDetectionParamsSchema = t.Object(
  {
    advancedOcrOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
      }),
    ),
    enableTextDetectionConfidenceScore: t.Optional(
      t.Boolean({
        description:
          'By default, Cloud Vision API only includes confidence score for DOCUMENT_TEXT_DETECTION result. Set the flag to true to include confidence score for TEXT_DETECTION as well.',
      }),
    ),
  },
  {
    description:
      'Parameters for text detections. This is used to control TEXT_DETECTION and DOCUMENT_TEXT_DETECTION features.',
  },
)

export const GoogleCloudVisionV1p1beta1WebDetectionParamsSchema = t.Object(
  {
    includeGeoResults: t.Optional(
      t.Boolean({ description: 'This field has no effect on results.', deprecated: true }),
    ),
  },
  { description: 'Parameters for web detection request.' },
)

export const GoogleCloudVisionV1p1beta1ImageContextSchema = t.Object(
  {
    cropHintsParams: t.Optional(GoogleCloudVisionV1p1beta1CropHintsParamsSchema),
    languageHints: t.Optional(
      t.Array(t.String(), {
        description:
          'List of languages to use for TEXT_DETECTION. In most cases, an empty value yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting `language_hints` is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong). Text detection returns an error if one or more of the specified languages is not one of the [supported languages](https://cloud.google.com/vision/docs/languages).',
      }),
    ),
    latLongRect: t.Optional(GoogleCloudVisionV1p1beta1LatLongRectSchema),
    productSearchParams: t.Optional(GoogleCloudVisionV1p1beta1ProductSearchParamsSchema),
    textDetectionParams: t.Optional(GoogleCloudVisionV1p1beta1TextDetectionParamsSchema),
    webDetectionParams: t.Optional(GoogleCloudVisionV1p1beta1WebDetectionParamsSchema),
  },
  { description: 'Image context and/or feature-specific parameters.' },
)

export const GoogleCloudVisionV1p1beta1GcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the input will be read from.' },
)

export const GoogleCloudVisionV1p1beta1InputConfigSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: t.Optional(GoogleCloudVisionV1p1beta1GcsSourceSchema),
    mimeType: t.Optional(
      t.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  { description: 'The desired input location and metadata.' },
)

export const GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema = t.Object(
  {
    features: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1FeatureSchema, {
        description: 'Required. Requested features.',
      }),
    ),
    imageContext: t.Optional(GoogleCloudVisionV1p1beta1ImageContextSchema),
    inputConfig: t.Optional(GoogleCloudVisionV1p1beta1InputConfigSchema),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Pages of the file to perform image annotation. Pages starts from 1, we assume the first page of the file is page 1. At most 5 pages are supported per request. Pages can be negative. Page 1 means the first page. Page 2 means the second page. Page -1 means the last page. Page -2 means the second to the last page. If the file is GIF instead of PDF or TIFF, page refers to GIF frames. If this field is empty, by default the service performs image annotation for the first 5 pages of the file.',
      }),
    ),
  },
  { description: 'A request to annotate one single file, e.g. a PDF, TIFF or GIF file.' },
)

export const GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema = t.Object(
  {
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: t.Optional(t.String({ description: 'The URI of the file used to produce the image.' })),
  },
  {
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export const GoogleCloudVisionV1p1beta1CropHintSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of this being a salient region. Range [0, 1].',
      }),
    ),
    importanceFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  { description: 'Single crop hint that is used to generate a new crop when serving an image.' },
)

export const GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema = t.Object(
  {
    cropHints: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1CropHintSchema, { description: 'Crop hint results.' }),
    ),
  },
  { description: 'Set of crop hints that are used to generate new crops when serving images.' },
)

export const GoogleCloudVisionV1p1beta1PositionSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
    z: t.Optional(t.Number({ format: 'float', description: 'Z coordinate (or depth).' })),
  },
  {
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema = t.Object(
  {
    position: t.Optional(GoogleCloudVisionV1p1beta1PositionSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_LANDMARK',
          'LEFT_EYE',
          'RIGHT_EYE',
          'LEFT_OF_LEFT_EYEBROW',
          'RIGHT_OF_LEFT_EYEBROW',
          'LEFT_OF_RIGHT_EYEBROW',
          'RIGHT_OF_RIGHT_EYEBROW',
          'MIDPOINT_BETWEEN_EYES',
          'NOSE_TIP',
          'UPPER_LIP',
          'LOWER_LIP',
          'MOUTH_LEFT',
          'MOUTH_RIGHT',
          'MOUTH_CENTER',
          'NOSE_BOTTOM_RIGHT',
          'NOSE_BOTTOM_LEFT',
          'NOSE_BOTTOM_CENTER',
          'LEFT_EYE_TOP_BOUNDARY',
          'LEFT_EYE_RIGHT_CORNER',
          'LEFT_EYE_BOTTOM_BOUNDARY',
          'LEFT_EYE_LEFT_CORNER',
          'RIGHT_EYE_TOP_BOUNDARY',
          'RIGHT_EYE_RIGHT_CORNER',
          'RIGHT_EYE_BOTTOM_BOUNDARY',
          'RIGHT_EYE_LEFT_CORNER',
          'LEFT_EYEBROW_UPPER_MIDPOINT',
          'RIGHT_EYEBROW_UPPER_MIDPOINT',
          'LEFT_EAR_TRAGION',
          'RIGHT_EAR_TRAGION',
          'LEFT_EYE_PUPIL',
          'RIGHT_EYE_PUPIL',
          'FOREHEAD_GLABELLA',
          'CHIN_GNATHION',
          'CHIN_LEFT_GONION',
          'CHIN_RIGHT_GONION',
          'LEFT_CHEEK_CENTER',
          'RIGHT_CHEEK_CENTER',
        ],
        { description: 'Face landmark type.', default: undefined },
      ),
    ),
  },
  { description: 'A face-specific landmark (for example, a face feature).' },
)

export const GoogleCloudVisionV1p1beta1FaceAnnotationSchema = t.Object(
  {
    angerLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Anger likelihood.',
        default: undefined,
      }),
    ),
    blurredLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Blurred likelihood.',
        default: undefined,
      }),
    ),
    boundingPoly: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    detectionConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    headwearLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Headwear likelihood.',
        default: undefined,
      }),
    ),
    joyLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Joy likelihood.',
        default: undefined,
      }),
    ),
    landmarkingConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema, {
        description: 'Detected face landmarks.',
      }),
    ),
    panAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    rollAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Sorrow likelihood.',
        default: undefined,
      }),
    ),
    surpriseLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Surprise likelihood.',
        default: undefined,
      }),
    ),
    tiltAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Under-exposed likelihood.',
        default: undefined,
      }),
    ),
  },
  { description: 'A face annotation object contains the results of face detection.' },
)

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema = t.Object(
  {
    isPrefix: t.Optional(t.Boolean({ description: 'True if break prepends the element.' })),
    type: t.Optional(
      t.UnionEnum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'], {
        description: 'Detected break type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Detected start or end of a structural component.' },
)

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Detected language for a structural component.' },
)

export const GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema = t.Object(
  {
    detectedBreak: t.Optional(GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema),
    detectedLanguages: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  { description: 'Additional information detected on the structural component.' },
)

export const GoogleCloudVisionV1p1beta1SymbolSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the symbol. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
    text: t.Optional(t.String({ description: 'The actual UTF-8 representation of the symbol.' })),
  },
  { description: 'A single symbol representation.' },
)

export const GoogleCloudVisionV1p1beta1WordSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the word. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
    symbols: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { description: 'A word representation.' },
)

export const GoogleCloudVisionV1p1beta1ParagraphSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
    words: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WordSchema, {
        description: 'List of all words in this paragraph.',
      }),
    ),
  },
  { description: 'Structural unit of text representing a number of words in certain order.' },
)

export const GoogleCloudVisionV1p1beta1BlockSchema = t.Object(
  {
    blockType: t.Optional(
      t.UnionEnum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'], {
        description: 'Detected block type (text, image etc) for this block.',
        default: undefined,
      }),
    ),
    boundingBox: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the block. Range [0, 1].',
      }),
    ),
    paragraphs: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
  },
  { description: 'Logical element on the page.' },
)

export const GoogleCloudVisionV1p1beta1PageSchema = t.Object(
  {
    blocks: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1BlockSchema, {
        description: 'List of blocks of text, images etc on this page.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the page. Range [0, 1].',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { description: 'Detected page from OCR.' },
)

export const GoogleCloudVisionV1p1beta1TextAnnotationSchema = t.Object(
  {
    pages: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1PageSchema, {
        description: 'List of pages detected by OCR.',
      }),
    ),
    text: t.Optional(t.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export const GoogleCloudVisionV1p1beta1ColorInfoSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    pixelFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: 'Image-specific score for this color. Value in range [0, 1].',
      }),
    ),
  },
  {
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export const GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema = t.Object(
  {
    colors: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  { description: 'Set of dominant colors and their corresponding scores.' },
)

export const GoogleCloudVisionV1p1beta1ImagePropertiesSchema = t.Object(
  { dominantColors: t.Optional(GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema) },
  { description: 'Stores image properties, such as dominant colors.' },
)

export const GoogleCloudVisionV1p1beta1LocationInfoSchema = t.Object(
  { latLng: t.Optional(LatLngSchema) },
  { description: 'Detected entity location information.' },
)

export const GoogleCloudVisionV1p1beta1PropertySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the property.' })),
    uint64Value: t.Optional(t.String({ description: 'Value of numeric properties.' })),
    value: t.Optional(t.String({ description: 'Value of the property.' })),
  },
  { description: 'A `Property` consists of a user-supplied name/value pair.' },
)

export const GoogleCloudVisionV1p1beta1EntityAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Entity textual description, expressed in its `locale` language.' }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  { description: 'Set of detected entity features.' },
)

export const GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Set of detected objects with bounding boxes.' },
)

export const GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Prediction for what the object in the bounding box is.' },
)

export const GoogleCloudVisionV1p1beta1ProductKeyValueSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  { description: 'A product label represented as a key-value pair.' },
)

export const GoogleCloudVisionV1p1beta1ProductSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: t.Optional(
      t.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1ProductKeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { description: 'A Product contains ReferenceImages.' },
)

export const GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema = t.Object(
  {
    image: t.Optional(
      t.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: t.Optional(GoogleCloudVisionV1p1beta1ProductSchema),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  { description: 'Information about a product.' },
)

export const GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  { description: 'Information about the products similar to a single product in a query image.' },
)

export const GoogleCloudVisionV1p1beta1ProductSearchResultsSchema = t.Object(
  {
    indexTime: t.Optional(
      t.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  { description: 'Results for a product search request.' },
)

export const GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema = t.Object(
  {
    adult: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        default: undefined,
      }),
    ),
    medical: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Likelihood that this is a medical image.',
        default: undefined,
      }),
    ),
    racy: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        default: undefined,
      }),
    ),
    spoof: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        default: undefined,
      }),
    ),
    violence: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export const GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Label for extra metadata.' })),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Label to provide extra metadata for the web detection.' },
)

export const GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema = t.Object(
  {
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the image.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result image URL.' })),
  },
  { description: 'Metadata for online images.' },
)

export const GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema = t.Object(
  {
    fullMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: t.Optional(
      t.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the web page.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result web page URL.' })),
  },
  { description: 'Metadata for web pages.' },
)

export const GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: t.Optional(t.String({ description: 'Opaque entity ID.' })),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  { description: 'Entity deduced from similar images on the Internet.' },
)

export const GoogleCloudVisionV1p1beta1WebDetectionSchema = t.Object(
  {
    bestGuessLabels: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description: 'The visually similar image results.',
      }),
    ),
    webEntities: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  { description: 'Relevant information for the image from the Internet.' },
)

export const GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema = t.Object(
  {
    context: t.Optional(GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema),
    cropHintsAnnotation: t.Optional(GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema),
    error: t.Optional(StatusSchema),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: t.Optional(GoogleCloudVisionV1p1beta1TextAnnotationSchema),
    imagePropertiesAnnotation: t.Optional(GoogleCloudVisionV1p1beta1ImagePropertiesSchema),
    labelAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: t.Optional(GoogleCloudVisionV1p1beta1ProductSearchResultsSchema),
    safeSearchAnnotation: t.Optional(GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: t.Optional(GoogleCloudVisionV1p1beta1WebDetectionSchema),
  },
  { description: 'Response to an image annotation request.' },
)

export const GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema = t.Object(
  {
    error: t.Optional(StatusSchema),
    inputConfig: t.Optional(GoogleCloudVisionV1p1beta1InputConfigSchema),
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This field gives the total number of pages in the file.',
      }),
    ),
  },
  {
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export const GoogleCloudVisionV1p1beta1ImageSourceSchema = t.Object(
  {
    gcsImageUri: t.Optional(
      t.String({
        description:
          '**Use `image_uri` instead.** The Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      }),
    ),
    imageUri: t.Optional(
      t.String({
        description:
          'The URI of the source image. Can be either: 1. A Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info. 2. A publicly-accessible image HTTP/HTTPS URL. When fetching images from HTTP/HTTPS URLs, Google cannot guarantee that the request will be completed. Your request may fail if the specified host denies the request (e.g. due to request throttling or DOS prevention), or if Google throttles requests to the site for abuse prevention. You should not depend on externally-hosted images for production applications. When both `gcs_image_uri` and `image_uri` are specified, `image_uri` takes precedence.',
      }),
    ),
  },
  { description: 'External image source (Google Cloud Storage or web URL image location).' },
)

export const GoogleCloudVisionV1p1beta1ImageSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Image content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateImages requests. It does not work for AsyncBatchAnnotateImages requests.',
      }),
    ),
    source: t.Optional(GoogleCloudVisionV1p1beta1ImageSourceSchema),
  },
  { description: 'Client image to perform Google Cloud Vision API tasks over.' },
)

export const GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema = t.Object(
  {
    features: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1FeatureSchema, { description: 'Requested features.' }),
    ),
    image: t.Optional(GoogleCloudVisionV1p1beta1ImageSchema),
    imageContext: t.Optional(GoogleCloudVisionV1p1beta1ImageContextSchema),
  },
  {
    description:
      'Request for performing Google Cloud Vision API tasks over a user-provided image, with user-requested features, and with context information.',
  },
)

export const GoogleCloudVisionV1p1beta1GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the output will be written to.' },
)

export const GoogleCloudVisionV1p1beta1OutputConfigSchema = t.Object(
  {
    batchSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: t.Optional(GoogleCloudVisionV1p1beta1GcsDestinationSchema),
  },
  { description: 'The desired output location and metadata.' },
)

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema = t.Object(
  {
    features: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1FeatureSchema, {
        description: 'Required. Requested features.',
      }),
    ),
    imageContext: t.Optional(GoogleCloudVisionV1p1beta1ImageContextSchema),
    inputConfig: t.Optional(GoogleCloudVisionV1p1beta1InputConfigSchema),
    outputConfig: t.Optional(GoogleCloudVisionV1p1beta1OutputConfigSchema),
  },
  { description: 'An offline file annotation request.' },
)

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema = t.Object(
  { outputConfig: t.Optional(GoogleCloudVisionV1p1beta1OutputConfigSchema) },
  { description: 'The response for a single offline file annotation request.' },
)

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      }),
    ),
    requests: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema, {
        description: 'Required. Individual async file annotation requests for this batch.',
      }),
    ),
  },
  {
    description: 'Multiple async file annotation requests are batched into a single service call.',
  },
)

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'Response to an async batch file annotation request.' },
)

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      }),
    ),
    outputConfig: t.Optional(GoogleCloudVisionV1p1beta1OutputConfigSchema),
    parent: t.Optional(
      t.String({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      }),
    ),
    requests: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema, {
        description: 'Required. Individual image annotation requests for this batch.',
      }),
    ),
  },
  { description: 'Request for async image annotation for a list of images.' },
)

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      }),
    ),
    requests: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema, {
        description:
          'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'A list of requests to annotate files using the BatchAnnotateFiles API.' },
)

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'A list of file annotation responses.' },
)

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      }),
    ),
    requests: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema, {
        description: 'Required. Individual image annotation requests for this batch.',
      }),
    ),
  },
  { description: 'Multiple image annotation requests are batched into a single service call.' },
)

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema, {
        description: 'Individual responses to image annotation requests within the batch.',
      }),
    ),
  },
  { description: 'Response to a batch image annotation request.' },
)

export const GoogleCloudVisionV1p1beta1OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The time when the batch request was received.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'], {
        description: 'Current state of the batch operation.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  { description: 'Contains metadata for the BatchAnnotateImages operation.' },
)

export const GoogleCloudVisionV1p2beta1GcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the input will be read from.' },
)

export const GoogleCloudVisionV1p2beta1InputConfigSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: t.Optional(GoogleCloudVisionV1p2beta1GcsSourceSchema),
    mimeType: t.Optional(
      t.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  { description: 'The desired input location and metadata.' },
)

export const GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema = t.Object(
  {
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: t.Optional(t.String({ description: 'The URI of the file used to produce the image.' })),
  },
  {
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export const GoogleCloudVisionV1p2beta1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVisionV1p2beta1VertexSchema = t.Object(
  {
    x: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X coordinate.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y coordinate.',
      }),
    ),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudVisionV1p2beta1BoundingPolySchema = t.Object(
  {
    normalizedVertices: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  { description: 'A bounding polygon for the detected image annotation.' },
)

export const GoogleCloudVisionV1p2beta1CropHintSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of this being a salient region. Range [0, 1].',
      }),
    ),
    importanceFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  { description: 'Single crop hint that is used to generate a new crop when serving an image.' },
)

export const GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema = t.Object(
  {
    cropHints: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1CropHintSchema, { description: 'Crop hint results.' }),
    ),
  },
  { description: 'Set of crop hints that are used to generate new crops when serving images.' },
)

export const GoogleCloudVisionV1p2beta1PositionSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
    z: t.Optional(t.Number({ format: 'float', description: 'Z coordinate (or depth).' })),
  },
  {
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema = t.Object(
  {
    position: t.Optional(GoogleCloudVisionV1p2beta1PositionSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_LANDMARK',
          'LEFT_EYE',
          'RIGHT_EYE',
          'LEFT_OF_LEFT_EYEBROW',
          'RIGHT_OF_LEFT_EYEBROW',
          'LEFT_OF_RIGHT_EYEBROW',
          'RIGHT_OF_RIGHT_EYEBROW',
          'MIDPOINT_BETWEEN_EYES',
          'NOSE_TIP',
          'UPPER_LIP',
          'LOWER_LIP',
          'MOUTH_LEFT',
          'MOUTH_RIGHT',
          'MOUTH_CENTER',
          'NOSE_BOTTOM_RIGHT',
          'NOSE_BOTTOM_LEFT',
          'NOSE_BOTTOM_CENTER',
          'LEFT_EYE_TOP_BOUNDARY',
          'LEFT_EYE_RIGHT_CORNER',
          'LEFT_EYE_BOTTOM_BOUNDARY',
          'LEFT_EYE_LEFT_CORNER',
          'RIGHT_EYE_TOP_BOUNDARY',
          'RIGHT_EYE_RIGHT_CORNER',
          'RIGHT_EYE_BOTTOM_BOUNDARY',
          'RIGHT_EYE_LEFT_CORNER',
          'LEFT_EYEBROW_UPPER_MIDPOINT',
          'RIGHT_EYEBROW_UPPER_MIDPOINT',
          'LEFT_EAR_TRAGION',
          'RIGHT_EAR_TRAGION',
          'LEFT_EYE_PUPIL',
          'RIGHT_EYE_PUPIL',
          'FOREHEAD_GLABELLA',
          'CHIN_GNATHION',
          'CHIN_LEFT_GONION',
          'CHIN_RIGHT_GONION',
          'LEFT_CHEEK_CENTER',
          'RIGHT_CHEEK_CENTER',
        ],
        { description: 'Face landmark type.', default: undefined },
      ),
    ),
  },
  { description: 'A face-specific landmark (for example, a face feature).' },
)

export const GoogleCloudVisionV1p2beta1FaceAnnotationSchema = t.Object(
  {
    angerLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Anger likelihood.',
        default: undefined,
      }),
    ),
    blurredLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Blurred likelihood.',
        default: undefined,
      }),
    ),
    boundingPoly: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    detectionConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    headwearLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Headwear likelihood.',
        default: undefined,
      }),
    ),
    joyLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Joy likelihood.',
        default: undefined,
      }),
    ),
    landmarkingConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema, {
        description: 'Detected face landmarks.',
      }),
    ),
    panAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    rollAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Sorrow likelihood.',
        default: undefined,
      }),
    ),
    surpriseLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Surprise likelihood.',
        default: undefined,
      }),
    ),
    tiltAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Under-exposed likelihood.',
        default: undefined,
      }),
    ),
  },
  { description: 'A face annotation object contains the results of face detection.' },
)

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema = t.Object(
  {
    isPrefix: t.Optional(t.Boolean({ description: 'True if break prepends the element.' })),
    type: t.Optional(
      t.UnionEnum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'], {
        description: 'Detected break type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Detected start or end of a structural component.' },
)

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Detected language for a structural component.' },
)

export const GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema = t.Object(
  {
    detectedBreak: t.Optional(GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema),
    detectedLanguages: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  { description: 'Additional information detected on the structural component.' },
)

export const GoogleCloudVisionV1p2beta1SymbolSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the symbol. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
    text: t.Optional(t.String({ description: 'The actual UTF-8 representation of the symbol.' })),
  },
  { description: 'A single symbol representation.' },
)

export const GoogleCloudVisionV1p2beta1WordSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the word. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
    symbols: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { description: 'A word representation.' },
)

export const GoogleCloudVisionV1p2beta1ParagraphSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
    words: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WordSchema, {
        description: 'List of all words in this paragraph.',
      }),
    ),
  },
  { description: 'Structural unit of text representing a number of words in certain order.' },
)

export const GoogleCloudVisionV1p2beta1BlockSchema = t.Object(
  {
    blockType: t.Optional(
      t.UnionEnum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'], {
        description: 'Detected block type (text, image etc) for this block.',
        default: undefined,
      }),
    ),
    boundingBox: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the block. Range [0, 1].',
      }),
    ),
    paragraphs: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
  },
  { description: 'Logical element on the page.' },
)

export const GoogleCloudVisionV1p2beta1PageSchema = t.Object(
  {
    blocks: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1BlockSchema, {
        description: 'List of blocks of text, images etc on this page.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the page. Range [0, 1].',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { description: 'Detected page from OCR.' },
)

export const GoogleCloudVisionV1p2beta1TextAnnotationSchema = t.Object(
  {
    pages: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1PageSchema, {
        description: 'List of pages detected by OCR.',
      }),
    ),
    text: t.Optional(t.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export const GoogleCloudVisionV1p2beta1ColorInfoSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    pixelFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: 'Image-specific score for this color. Value in range [0, 1].',
      }),
    ),
  },
  {
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export const GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema = t.Object(
  {
    colors: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  { description: 'Set of dominant colors and their corresponding scores.' },
)

export const GoogleCloudVisionV1p2beta1ImagePropertiesSchema = t.Object(
  { dominantColors: t.Optional(GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema) },
  { description: 'Stores image properties, such as dominant colors.' },
)

export const GoogleCloudVisionV1p2beta1LocationInfoSchema = t.Object(
  { latLng: t.Optional(LatLngSchema) },
  { description: 'Detected entity location information.' },
)

export const GoogleCloudVisionV1p2beta1PropertySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the property.' })),
    uint64Value: t.Optional(t.String({ description: 'Value of numeric properties.' })),
    value: t.Optional(t.String({ description: 'Value of the property.' })),
  },
  { description: 'A `Property` consists of a user-supplied name/value pair.' },
)

export const GoogleCloudVisionV1p2beta1EntityAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Entity textual description, expressed in its `locale` language.' }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  { description: 'Set of detected entity features.' },
)

export const GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Set of detected objects with bounding boxes.' },
)

export const GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Prediction for what the object in the bounding box is.' },
)

export const GoogleCloudVisionV1p2beta1ProductKeyValueSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  { description: 'A product label represented as a key-value pair.' },
)

export const GoogleCloudVisionV1p2beta1ProductSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: t.Optional(
      t.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1ProductKeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { description: 'A Product contains ReferenceImages.' },
)

export const GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema = t.Object(
  {
    image: t.Optional(
      t.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: t.Optional(GoogleCloudVisionV1p2beta1ProductSchema),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  { description: 'Information about a product.' },
)

export const GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  { description: 'Information about the products similar to a single product in a query image.' },
)

export const GoogleCloudVisionV1p2beta1ProductSearchResultsSchema = t.Object(
  {
    indexTime: t.Optional(
      t.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  { description: 'Results for a product search request.' },
)

export const GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema = t.Object(
  {
    adult: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        default: undefined,
      }),
    ),
    medical: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Likelihood that this is a medical image.',
        default: undefined,
      }),
    ),
    racy: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        default: undefined,
      }),
    ),
    spoof: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        default: undefined,
      }),
    ),
    violence: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export const GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Label for extra metadata.' })),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Label to provide extra metadata for the web detection.' },
)

export const GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema = t.Object(
  {
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the image.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result image URL.' })),
  },
  { description: 'Metadata for online images.' },
)

export const GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema = t.Object(
  {
    fullMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: t.Optional(
      t.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the web page.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result web page URL.' })),
  },
  { description: 'Metadata for web pages.' },
)

export const GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: t.Optional(t.String({ description: 'Opaque entity ID.' })),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  { description: 'Entity deduced from similar images on the Internet.' },
)

export const GoogleCloudVisionV1p2beta1WebDetectionSchema = t.Object(
  {
    bestGuessLabels: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description: 'The visually similar image results.',
      }),
    ),
    webEntities: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  { description: 'Relevant information for the image from the Internet.' },
)

export const GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema = t.Object(
  {
    context: t.Optional(GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema),
    cropHintsAnnotation: t.Optional(GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema),
    error: t.Optional(StatusSchema),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: t.Optional(GoogleCloudVisionV1p2beta1TextAnnotationSchema),
    imagePropertiesAnnotation: t.Optional(GoogleCloudVisionV1p2beta1ImagePropertiesSchema),
    labelAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: t.Optional(GoogleCloudVisionV1p2beta1ProductSearchResultsSchema),
    safeSearchAnnotation: t.Optional(GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: t.Optional(GoogleCloudVisionV1p2beta1WebDetectionSchema),
  },
  { description: 'Response to an image annotation request.' },
)

export const GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema = t.Object(
  {
    error: t.Optional(StatusSchema),
    inputConfig: t.Optional(GoogleCloudVisionV1p2beta1InputConfigSchema),
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This field gives the total number of pages in the file.',
      }),
    ),
  },
  {
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export const GoogleCloudVisionV1p2beta1GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the output will be written to.' },
)

export const GoogleCloudVisionV1p2beta1OutputConfigSchema = t.Object(
  {
    batchSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: t.Optional(GoogleCloudVisionV1p2beta1GcsDestinationSchema),
  },
  { description: 'The desired output location and metadata.' },
)

export const GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema = t.Object(
  { outputConfig: t.Optional(GoogleCloudVisionV1p2beta1OutputConfigSchema) },
  { description: 'The response for a single offline file annotation request.' },
)

export const GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'Response to an async batch file annotation request.' },
)

export const GoogleCloudVisionV1p2beta1OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The time when the batch request was received.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'], {
        description: 'Current state of the batch operation.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  { description: 'Contains metadata for the BatchAnnotateImages operation.' },
)

export const GoogleCloudVisionV1p3beta1GcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the input will be read from.' },
)

export const GoogleCloudVisionV1p3beta1InputConfigSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: t.Optional(GoogleCloudVisionV1p3beta1GcsSourceSchema),
    mimeType: t.Optional(
      t.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  { description: 'The desired input location and metadata.' },
)

export const GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema = t.Object(
  {
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: t.Optional(t.String({ description: 'The URI of the file used to produce the image.' })),
  },
  {
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export const GoogleCloudVisionV1p3beta1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVisionV1p3beta1VertexSchema = t.Object(
  {
    x: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X coordinate.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y coordinate.',
      }),
    ),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudVisionV1p3beta1BoundingPolySchema = t.Object(
  {
    normalizedVertices: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  { description: 'A bounding polygon for the detected image annotation.' },
)

export const GoogleCloudVisionV1p3beta1CropHintSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of this being a salient region. Range [0, 1].',
      }),
    ),
    importanceFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  { description: 'Single crop hint that is used to generate a new crop when serving an image.' },
)

export const GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema = t.Object(
  {
    cropHints: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1CropHintSchema, { description: 'Crop hint results.' }),
    ),
  },
  { description: 'Set of crop hints that are used to generate new crops when serving images.' },
)

export const GoogleCloudVisionV1p3beta1PositionSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
    z: t.Optional(t.Number({ format: 'float', description: 'Z coordinate (or depth).' })),
  },
  {
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema = t.Object(
  {
    position: t.Optional(GoogleCloudVisionV1p3beta1PositionSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_LANDMARK',
          'LEFT_EYE',
          'RIGHT_EYE',
          'LEFT_OF_LEFT_EYEBROW',
          'RIGHT_OF_LEFT_EYEBROW',
          'LEFT_OF_RIGHT_EYEBROW',
          'RIGHT_OF_RIGHT_EYEBROW',
          'MIDPOINT_BETWEEN_EYES',
          'NOSE_TIP',
          'UPPER_LIP',
          'LOWER_LIP',
          'MOUTH_LEFT',
          'MOUTH_RIGHT',
          'MOUTH_CENTER',
          'NOSE_BOTTOM_RIGHT',
          'NOSE_BOTTOM_LEFT',
          'NOSE_BOTTOM_CENTER',
          'LEFT_EYE_TOP_BOUNDARY',
          'LEFT_EYE_RIGHT_CORNER',
          'LEFT_EYE_BOTTOM_BOUNDARY',
          'LEFT_EYE_LEFT_CORNER',
          'RIGHT_EYE_TOP_BOUNDARY',
          'RIGHT_EYE_RIGHT_CORNER',
          'RIGHT_EYE_BOTTOM_BOUNDARY',
          'RIGHT_EYE_LEFT_CORNER',
          'LEFT_EYEBROW_UPPER_MIDPOINT',
          'RIGHT_EYEBROW_UPPER_MIDPOINT',
          'LEFT_EAR_TRAGION',
          'RIGHT_EAR_TRAGION',
          'LEFT_EYE_PUPIL',
          'RIGHT_EYE_PUPIL',
          'FOREHEAD_GLABELLA',
          'CHIN_GNATHION',
          'CHIN_LEFT_GONION',
          'CHIN_RIGHT_GONION',
          'LEFT_CHEEK_CENTER',
          'RIGHT_CHEEK_CENTER',
        ],
        { description: 'Face landmark type.', default: undefined },
      ),
    ),
  },
  { description: 'A face-specific landmark (for example, a face feature).' },
)

export const GoogleCloudVisionV1p3beta1FaceAnnotationSchema = t.Object(
  {
    angerLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Anger likelihood.',
        default: undefined,
      }),
    ),
    blurredLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Blurred likelihood.',
        default: undefined,
      }),
    ),
    boundingPoly: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    detectionConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    headwearLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Headwear likelihood.',
        default: undefined,
      }),
    ),
    joyLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Joy likelihood.',
        default: undefined,
      }),
    ),
    landmarkingConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema, {
        description: 'Detected face landmarks.',
      }),
    ),
    panAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    rollAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Sorrow likelihood.',
        default: undefined,
      }),
    ),
    surpriseLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Surprise likelihood.',
        default: undefined,
      }),
    ),
    tiltAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Under-exposed likelihood.',
        default: undefined,
      }),
    ),
  },
  { description: 'A face annotation object contains the results of face detection.' },
)

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema = t.Object(
  {
    isPrefix: t.Optional(t.Boolean({ description: 'True if break prepends the element.' })),
    type: t.Optional(
      t.UnionEnum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'], {
        description: 'Detected break type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Detected start or end of a structural component.' },
)

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Detected language for a structural component.' },
)

export const GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema = t.Object(
  {
    detectedBreak: t.Optional(GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema),
    detectedLanguages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  { description: 'Additional information detected on the structural component.' },
)

export const GoogleCloudVisionV1p3beta1SymbolSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the symbol. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
    text: t.Optional(t.String({ description: 'The actual UTF-8 representation of the symbol.' })),
  },
  { description: 'A single symbol representation.' },
)

export const GoogleCloudVisionV1p3beta1WordSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the word. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
    symbols: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { description: 'A word representation.' },
)

export const GoogleCloudVisionV1p3beta1ParagraphSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
    words: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WordSchema, {
        description: 'List of all words in this paragraph.',
      }),
    ),
  },
  { description: 'Structural unit of text representing a number of words in certain order.' },
)

export const GoogleCloudVisionV1p3beta1BlockSchema = t.Object(
  {
    blockType: t.Optional(
      t.UnionEnum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'], {
        description: 'Detected block type (text, image etc) for this block.',
        default: undefined,
      }),
    ),
    boundingBox: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the block. Range [0, 1].',
      }),
    ),
    paragraphs: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
  },
  { description: 'Logical element on the page.' },
)

export const GoogleCloudVisionV1p3beta1PageSchema = t.Object(
  {
    blocks: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1BlockSchema, {
        description: 'List of blocks of text, images etc on this page.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the page. Range [0, 1].',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { description: 'Detected page from OCR.' },
)

export const GoogleCloudVisionV1p3beta1TextAnnotationSchema = t.Object(
  {
    pages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1PageSchema, {
        description: 'List of pages detected by OCR.',
      }),
    ),
    text: t.Optional(t.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export const GoogleCloudVisionV1p3beta1ColorInfoSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    pixelFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: 'Image-specific score for this color. Value in range [0, 1].',
      }),
    ),
  },
  {
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export const GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema = t.Object(
  {
    colors: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  { description: 'Set of dominant colors and their corresponding scores.' },
)

export const GoogleCloudVisionV1p3beta1ImagePropertiesSchema = t.Object(
  { dominantColors: t.Optional(GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema) },
  { description: 'Stores image properties, such as dominant colors.' },
)

export const GoogleCloudVisionV1p3beta1LocationInfoSchema = t.Object(
  { latLng: t.Optional(LatLngSchema) },
  { description: 'Detected entity location information.' },
)

export const GoogleCloudVisionV1p3beta1PropertySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the property.' })),
    uint64Value: t.Optional(t.String({ description: 'Value of numeric properties.' })),
    value: t.Optional(t.String({ description: 'Value of the property.' })),
  },
  { description: 'A `Property` consists of a user-supplied name/value pair.' },
)

export const GoogleCloudVisionV1p3beta1EntityAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Entity textual description, expressed in its `locale` language.' }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  { description: 'Set of detected entity features.' },
)

export const GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Set of detected objects with bounding boxes.' },
)

export const GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Prediction for what the object in the bounding box is.' },
)

export const GoogleCloudVisionV1p3beta1ProductKeyValueSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  { description: 'A product label represented as a key-value pair.' },
)

export const GoogleCloudVisionV1p3beta1ProductSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: t.Optional(
      t.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1ProductKeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { description: 'A Product contains ReferenceImages.' },
)

export const GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema = t.Object(
  {
    image: t.Optional(
      t.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: t.Optional(GoogleCloudVisionV1p3beta1ProductSchema),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  { description: 'Information about a product.' },
)

export const GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  { description: 'Information about the products similar to a single product in a query image.' },
)

export const GoogleCloudVisionV1p3beta1ProductSearchResultsSchema = t.Object(
  {
    indexTime: t.Optional(
      t.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  { description: 'Results for a product search request.' },
)

export const GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema = t.Object(
  {
    adult: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        default: undefined,
      }),
    ),
    medical: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Likelihood that this is a medical image.',
        default: undefined,
      }),
    ),
    racy: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        default: undefined,
      }),
    ),
    spoof: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        default: undefined,
      }),
    ),
    violence: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export const GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Label for extra metadata.' })),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Label to provide extra metadata for the web detection.' },
)

export const GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema = t.Object(
  {
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the image.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result image URL.' })),
  },
  { description: 'Metadata for online images.' },
)

export const GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema = t.Object(
  {
    fullMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: t.Optional(
      t.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the web page.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result web page URL.' })),
  },
  { description: 'Metadata for web pages.' },
)

export const GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: t.Optional(t.String({ description: 'Opaque entity ID.' })),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  { description: 'Entity deduced from similar images on the Internet.' },
)

export const GoogleCloudVisionV1p3beta1WebDetectionSchema = t.Object(
  {
    bestGuessLabels: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description: 'The visually similar image results.',
      }),
    ),
    webEntities: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  { description: 'Relevant information for the image from the Internet.' },
)

export const GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema = t.Object(
  {
    context: t.Optional(GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema),
    cropHintsAnnotation: t.Optional(GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema),
    error: t.Optional(StatusSchema),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: t.Optional(GoogleCloudVisionV1p3beta1TextAnnotationSchema),
    imagePropertiesAnnotation: t.Optional(GoogleCloudVisionV1p3beta1ImagePropertiesSchema),
    labelAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: t.Optional(GoogleCloudVisionV1p3beta1ProductSearchResultsSchema),
    safeSearchAnnotation: t.Optional(GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: t.Optional(GoogleCloudVisionV1p3beta1WebDetectionSchema),
  },
  { description: 'Response to an image annotation request.' },
)

export const GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema = t.Object(
  {
    error: t.Optional(StatusSchema),
    inputConfig: t.Optional(GoogleCloudVisionV1p3beta1InputConfigSchema),
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This field gives the total number of pages in the file.',
      }),
    ),
  },
  {
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export const GoogleCloudVisionV1p3beta1GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the output will be written to.' },
)

export const GoogleCloudVisionV1p3beta1OutputConfigSchema = t.Object(
  {
    batchSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: t.Optional(GoogleCloudVisionV1p3beta1GcsDestinationSchema),
  },
  { description: 'The desired output location and metadata.' },
)

export const GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema = t.Object(
  { outputConfig: t.Optional(GoogleCloudVisionV1p3beta1OutputConfigSchema) },
  { description: 'The response for a single offline file annotation request.' },
)

export const GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'Response to an async batch file annotation request.' },
)

export const GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED'], {
        description: 'The current state of the batch operation.',
        default: undefined,
      }),
    ),
    submitTime: t.Optional(
      t.String({ description: 'The time when the batch request was submitted to the server.' }),
    ),
  },
  {
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVisionV1p3beta1ReferenceImageSchema = t.Object(
  {
    boundingPolys: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1BoundingPolySchema, {
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      }),
    ),
  },
  {
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  },
)

export const GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema = t.Object(
  {
    referenceImages: t.Optional(
      t.Array(GoogleCloudVisionV1p3beta1ReferenceImageSchema, {
        description: 'The list of reference_images that are imported successfully.',
      }),
    ),
    statuses: t.Optional(
      t.Array(StatusSchema, {
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      }),
    ),
  },
  {
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  },
)

export const GoogleCloudVisionV1p3beta1OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The time when the batch request was received.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'], {
        description: 'Current state of the batch operation.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  { description: 'Contains metadata for the BatchAnnotateImages operation.' },
)

export const GoogleCloudVisionV1p4beta1GcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the input will be read from.' },
)

export const GoogleCloudVisionV1p4beta1InputConfigSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: t.Optional(GoogleCloudVisionV1p4beta1GcsSourceSchema),
    mimeType: t.Optional(
      t.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  { description: 'The desired input location and metadata.' },
)

export const GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema = t.Object(
  {
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: t.Optional(t.String({ description: 'The URI of the file used to produce the image.' })),
  },
  {
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export const GoogleCloudVisionV1p4beta1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVisionV1p4beta1VertexSchema = t.Object(
  {
    x: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X coordinate.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y coordinate.',
      }),
    ),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudVisionV1p4beta1BoundingPolySchema = t.Object(
  {
    normalizedVertices: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  { description: 'A bounding polygon for the detected image annotation.' },
)

export const GoogleCloudVisionV1p4beta1CropHintSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of this being a salient region. Range [0, 1].',
      }),
    ),
    importanceFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  { description: 'Single crop hint that is used to generate a new crop when serving an image.' },
)

export const GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema = t.Object(
  {
    cropHints: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1CropHintSchema, { description: 'Crop hint results.' }),
    ),
  },
  { description: 'Set of crop hints that are used to generate new crops when serving images.' },
)

export const GoogleCloudVisionV1p4beta1PositionSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
    z: t.Optional(t.Number({ format: 'float', description: 'Z coordinate (or depth).' })),
  },
  {
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema = t.Object(
  {
    position: t.Optional(GoogleCloudVisionV1p4beta1PositionSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_LANDMARK',
          'LEFT_EYE',
          'RIGHT_EYE',
          'LEFT_OF_LEFT_EYEBROW',
          'RIGHT_OF_LEFT_EYEBROW',
          'LEFT_OF_RIGHT_EYEBROW',
          'RIGHT_OF_RIGHT_EYEBROW',
          'MIDPOINT_BETWEEN_EYES',
          'NOSE_TIP',
          'UPPER_LIP',
          'LOWER_LIP',
          'MOUTH_LEFT',
          'MOUTH_RIGHT',
          'MOUTH_CENTER',
          'NOSE_BOTTOM_RIGHT',
          'NOSE_BOTTOM_LEFT',
          'NOSE_BOTTOM_CENTER',
          'LEFT_EYE_TOP_BOUNDARY',
          'LEFT_EYE_RIGHT_CORNER',
          'LEFT_EYE_BOTTOM_BOUNDARY',
          'LEFT_EYE_LEFT_CORNER',
          'RIGHT_EYE_TOP_BOUNDARY',
          'RIGHT_EYE_RIGHT_CORNER',
          'RIGHT_EYE_BOTTOM_BOUNDARY',
          'RIGHT_EYE_LEFT_CORNER',
          'LEFT_EYEBROW_UPPER_MIDPOINT',
          'RIGHT_EYEBROW_UPPER_MIDPOINT',
          'LEFT_EAR_TRAGION',
          'RIGHT_EAR_TRAGION',
          'LEFT_EYE_PUPIL',
          'RIGHT_EYE_PUPIL',
          'FOREHEAD_GLABELLA',
          'CHIN_GNATHION',
          'CHIN_LEFT_GONION',
          'CHIN_RIGHT_GONION',
          'LEFT_CHEEK_CENTER',
          'RIGHT_CHEEK_CENTER',
        ],
        { description: 'Face landmark type.', default: undefined },
      ),
    ),
  },
  { description: 'A face-specific landmark (for example, a face feature).' },
)

export const GoogleCloudVisionV1p4beta1CelebritySchema = t.Object(
  {
    description: t.Optional(t.String({ description: "The Celebrity's description." })),
    displayName: t.Optional(t.String({ description: "The Celebrity's display name." })),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the preloaded Celebrity. Has the format `builtin/{mid}`.',
      }),
    ),
  },
  { description: 'A Celebrity is a group of Faces with an identity.' },
)

export const GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema = t.Object(
  {
    celebrity: t.Optional(GoogleCloudVisionV1p4beta1CelebritySchema),
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Recognition confidence. Range [0, 1].' }),
    ),
  },
  { description: "Information about a face's identity." },
)

export const GoogleCloudVisionV1p4beta1FaceAnnotationSchema = t.Object(
  {
    angerLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Anger likelihood.',
        default: undefined,
      }),
    ),
    blurredLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Blurred likelihood.',
        default: undefined,
      }),
    ),
    boundingPoly: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    detectionConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    headwearLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Headwear likelihood.',
        default: undefined,
      }),
    ),
    joyLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Joy likelihood.',
        default: undefined,
      }),
    ),
    landmarkingConfidence: t.Optional(
      t.Number({ format: 'float', description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema, {
        description: 'Detected face landmarks.',
      }),
    ),
    panAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    recognitionResult: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema, {
        description:
          'Additional recognition information. Only computed if image_context.face_recognition_params is provided, **and** a match is found to a Celebrity in the input CelebritySet. This field is sorted in order of decreasing confidence values.',
      }),
    ),
    rollAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Sorrow likelihood.',
        default: undefined,
      }),
    ),
    surpriseLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Surprise likelihood.',
        default: undefined,
      }),
    ),
    tiltAngle: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Under-exposed likelihood.',
        default: undefined,
      }),
    ),
  },
  { description: 'A face annotation object contains the results of face detection.' },
)

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema = t.Object(
  {
    isPrefix: t.Optional(t.Boolean({ description: 'True if break prepends the element.' })),
    type: t.Optional(
      t.UnionEnum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'], {
        description: 'Detected break type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Detected start or end of a structural component.' },
)

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Detected language for a structural component.' },
)

export const GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema = t.Object(
  {
    detectedBreak: t.Optional(GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema),
    detectedLanguages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  { description: 'Additional information detected on the structural component.' },
)

export const GoogleCloudVisionV1p4beta1SymbolSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the symbol. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
    text: t.Optional(t.String({ description: 'The actual UTF-8 representation of the symbol.' })),
  },
  { description: 'A single symbol representation.' },
)

export const GoogleCloudVisionV1p4beta1WordSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the word. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
    symbols: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { description: 'A word representation.' },
)

export const GoogleCloudVisionV1p4beta1ParagraphSchema = t.Object(
  {
    boundingBox: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
    words: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WordSchema, {
        description: 'List of all words in this paragraph.',
      }),
    ),
  },
  { description: 'Structural unit of text representing a number of words in certain order.' },
)

export const GoogleCloudVisionV1p4beta1BlockSchema = t.Object(
  {
    blockType: t.Optional(
      t.UnionEnum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'], {
        description: 'Detected block type (text, image etc) for this block.',
        default: undefined,
      }),
    ),
    boundingBox: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the block. Range [0, 1].',
      }),
    ),
    paragraphs: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
  },
  { description: 'Logical element on the page.' },
)

export const GoogleCloudVisionV1p4beta1PageSchema = t.Object(
  {
    blocks: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1BlockSchema, {
        description: 'List of blocks of text, images etc on this page.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence of the OCR results on the page. Range [0, 1].',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: t.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { description: 'Detected page from OCR.' },
)

export const GoogleCloudVisionV1p4beta1TextAnnotationSchema = t.Object(
  {
    pages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1PageSchema, {
        description: 'List of pages detected by OCR.',
      }),
    ),
    text: t.Optional(t.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export const GoogleCloudVisionV1p4beta1ColorInfoSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    pixelFraction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: 'Image-specific score for this color. Value in range [0, 1].',
      }),
    ),
  },
  {
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export const GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema = t.Object(
  {
    colors: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  { description: 'Set of dominant colors and their corresponding scores.' },
)

export const GoogleCloudVisionV1p4beta1ImagePropertiesSchema = t.Object(
  { dominantColors: t.Optional(GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema) },
  { description: 'Stores image properties, such as dominant colors.' },
)

export const GoogleCloudVisionV1p4beta1LocationInfoSchema = t.Object(
  { latLng: t.Optional(LatLngSchema) },
  { description: 'Detected entity location information.' },
)

export const GoogleCloudVisionV1p4beta1PropertySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the property.' })),
    uint64Value: t.Optional(t.String({ description: 'Value of numeric properties.' })),
    value: t.Optional(t.String({ description: 'Value of the property.' })),
  },
  { description: 'A `Property` consists of a user-supplied name/value pair.' },
)

export const GoogleCloudVisionV1p4beta1EntityAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Entity textual description, expressed in its `locale` language.' }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  { description: 'Set of detected entity features.' },
)

export const GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Set of detected objects with bounding boxes.' },
)

export const GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: t.Optional(
      t.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: t.Optional(
      t.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: t.Optional(
      t.Number({ format: 'float', description: 'Score of the result. Range [0, 1].' }),
    ),
  },
  { description: 'Prediction for what the object in the bounding box is.' },
)

export const GoogleCloudVisionV1p4beta1ProductKeyValueSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  { description: 'A product label represented as a key-value pair.' },
)

export const GoogleCloudVisionV1p4beta1ProductSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: t.Optional(
      t.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1ProductKeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { description: 'A Product contains ReferenceImages.' },
)

export const GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema = t.Object(
  {
    image: t.Optional(
      t.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: t.Optional(GoogleCloudVisionV1p4beta1ProductSchema),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  { description: 'Information about a product.' },
)

export const GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  { description: 'Information about the products similar to a single product in a query image.' },
)

export const GoogleCloudVisionV1p4beta1ProductSearchResultsSchema = t.Object(
  {
    indexTime: t.Optional(
      t.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  { description: 'Results for a product search request.' },
)

export const GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema = t.Object(
  {
    adult: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        default: undefined,
      }),
    ),
    medical: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description: 'Likelihood that this is a medical image.',
        default: undefined,
      }),
    ),
    racy: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        default: undefined,
      }),
    ),
    spoof: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        default: undefined,
      }),
    ),
    violence: t.Optional(
      t.UnionEnum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'], {
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export const GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Label for extra metadata.' })),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { description: 'Label to provide extra metadata for the web detection.' },
)

export const GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema = t.Object(
  {
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the image.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result image URL.' })),
  },
  { description: 'Metadata for online images.' },
)

export const GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema = t.Object(
  {
    fullMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: t.Optional(
      t.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: '(Deprecated) Overall relevancy score for the web page.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The result web page URL.' })),
  },
  { description: 'Metadata for web pages.' },
)

export const GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: t.Optional(t.String({ description: 'Opaque entity ID.' })),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  { description: 'Entity deduced from similar images on the Internet.' },
)

export const GoogleCloudVisionV1p4beta1WebDetectionSchema = t.Object(
  {
    bestGuessLabels: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description: 'The visually similar image results.',
      }),
    ),
    webEntities: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  { description: 'Relevant information for the image from the Internet.' },
)

export const GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema = t.Object(
  {
    context: t.Optional(GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema),
    cropHintsAnnotation: t.Optional(GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema),
    error: t.Optional(StatusSchema),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: t.Optional(GoogleCloudVisionV1p4beta1TextAnnotationSchema),
    imagePropertiesAnnotation: t.Optional(GoogleCloudVisionV1p4beta1ImagePropertiesSchema),
    labelAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: t.Optional(GoogleCloudVisionV1p4beta1ProductSearchResultsSchema),
    safeSearchAnnotation: t.Optional(GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: t.Optional(GoogleCloudVisionV1p4beta1WebDetectionSchema),
  },
  { description: 'Response to an image annotation request.' },
)

export const GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema = t.Object(
  {
    error: t.Optional(StatusSchema),
    inputConfig: t.Optional(GoogleCloudVisionV1p4beta1InputConfigSchema),
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This field gives the total number of pages in the file.',
      }),
    ),
  },
  {
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export const GoogleCloudVisionV1p4beta1GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location where the output will be written to.' },
)

export const GoogleCloudVisionV1p4beta1OutputConfigSchema = t.Object(
  {
    batchSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: t.Optional(GoogleCloudVisionV1p4beta1GcsDestinationSchema),
  },
  { description: 'The desired output location and metadata.' },
)

export const GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema = t.Object(
  { outputConfig: t.Optional(GoogleCloudVisionV1p4beta1OutputConfigSchema) },
  { description: 'The response for a single offline file annotation request.' },
)

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'Response to an async batch file annotation request.' },
)

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema = t.Object(
  { outputConfig: t.Optional(GoogleCloudVisionV1p4beta1OutputConfigSchema) },
  { description: 'Response to an async batch image annotation request.' },
)

export const GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      }),
    ),
  },
  { description: 'A list of file annotation responses.' },
)

export const GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED'], {
        description: 'The current state of the batch operation.',
        default: undefined,
      }),
    ),
    submitTime: t.Optional(
      t.String({ description: 'The time when the batch request was submitted to the server.' }),
    ),
  },
  {
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVisionV1p4beta1ReferenceImageSchema = t.Object(
  {
    boundingPolys: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1BoundingPolySchema, {
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      }),
    ),
  },
  {
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  },
)

export const GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema = t.Object(
  {
    referenceImages: t.Optional(
      t.Array(GoogleCloudVisionV1p4beta1ReferenceImageSchema, {
        description: 'The list of reference_images that are imported successfully.',
      }),
    ),
    statuses: t.Optional(
      t.Array(StatusSchema, {
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      }),
    ),
  },
  {
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  },
)

export const GoogleCloudVisionV1p4beta1OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The time when the batch request was received.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'], {
        description: 'Current state of the batch operation.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  { description: 'Contains metadata for the BatchAnnotateImages operation.' },
)

export const ReferenceImageSchema = t.Object(
  {
    boundingPolys: t.Optional(
      t.Array(BoundingPolySchema, {
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      }),
    ),
  },
  {
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  },
)

export const ImportProductSetsResponseSchema = t.Object(
  {
    referenceImages: t.Optional(
      t.Array(ReferenceImageSchema, {
        description: 'The list of reference_images that are imported successfully.',
      }),
    ),
    statuses: t.Optional(
      t.Array(StatusSchema, {
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      }),
    ),
  },
  {
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The time when the batch request was received.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'], {
        description: 'Current state of the batch operation.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  { description: 'Contains metadata for the BatchAnnotateImages operation.' },
)
