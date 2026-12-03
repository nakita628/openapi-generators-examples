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

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const GcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  {
    ref: 'GcsSource',
    description: 'The Google Cloud Storage location where the input will be read from.',
  },
)

export type GcsSource = Static<typeof GcsSourceSchema>

export const InputConfigSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: Type.Optional(GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  { ref: 'InputConfig', description: 'The desired input location and metadata.' },
)

export type InputConfig = Static<typeof InputConfigSchema>

export const ImageAnnotationContextSchema = Type.Object(
  {
    pageNumber: Type.Optional(
      Type.Integer({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'The URI of the file used to produce the image.' }),
    ),
  },
  {
    ref: 'ImageAnnotationContext',
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export type ImageAnnotationContext = Static<typeof ImageAnnotationContextSchema>

export const NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type NormalizedVertex = Static<typeof NormalizedVertexSchema>

export const VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Integer({ description: 'Y coordinate.' })),
  },
  {
    ref: 'Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type Vertex = Static<typeof VertexSchema>

export const BoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: Type.Optional(
      Type.Array(VertexSchema, { description: 'The bounding polygon vertices.' }),
    ),
  },
  { ref: 'BoundingPoly', description: 'A bounding polygon for the detected image annotation.' },
)

export type BoundingPoly = Static<typeof BoundingPolySchema>

export const CropHintSchema = Type.Object(
  {
    boundingPoly: Type.Optional(BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
    ),
    importanceFraction: Type.Optional(
      Type.Number({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  {
    ref: 'CropHint',
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  },
)

export type CropHint = Static<typeof CropHintSchema>

export const CropHintsAnnotationSchema = Type.Object(
  { cropHints: Type.Optional(Type.Array(CropHintSchema, { description: 'Crop hint results.' })) },
  {
    ref: 'CropHintsAnnotation',
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  },
)

export type CropHintsAnnotation = Static<typeof CropHintsAnnotationSchema>

export const PositionSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
    z: Type.Optional(Type.Number({ description: 'Z coordinate (or depth).' })),
  },
  {
    ref: 'Position',
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export type Position = Static<typeof PositionSchema>

export const LandmarkSchema = Type.Object(
  {
    position: Type.Optional(PositionSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_LANDMARK'),
          Type.Literal('LEFT_EYE'),
          Type.Literal('RIGHT_EYE'),
          Type.Literal('LEFT_OF_LEFT_EYEBROW'),
          Type.Literal('RIGHT_OF_LEFT_EYEBROW'),
          Type.Literal('LEFT_OF_RIGHT_EYEBROW'),
          Type.Literal('RIGHT_OF_RIGHT_EYEBROW'),
          Type.Literal('MIDPOINT_BETWEEN_EYES'),
          Type.Literal('NOSE_TIP'),
          Type.Literal('UPPER_LIP'),
          Type.Literal('LOWER_LIP'),
          Type.Literal('MOUTH_LEFT'),
          Type.Literal('MOUTH_RIGHT'),
          Type.Literal('MOUTH_CENTER'),
          Type.Literal('NOSE_BOTTOM_RIGHT'),
          Type.Literal('NOSE_BOTTOM_LEFT'),
          Type.Literal('NOSE_BOTTOM_CENTER'),
          Type.Literal('LEFT_EYE_TOP_BOUNDARY'),
          Type.Literal('LEFT_EYE_RIGHT_CORNER'),
          Type.Literal('LEFT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('LEFT_EYE_LEFT_CORNER'),
          Type.Literal('RIGHT_EYE_TOP_BOUNDARY'),
          Type.Literal('RIGHT_EYE_RIGHT_CORNER'),
          Type.Literal('RIGHT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('RIGHT_EYE_LEFT_CORNER'),
          Type.Literal('LEFT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('RIGHT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('LEFT_EAR_TRAGION'),
          Type.Literal('RIGHT_EAR_TRAGION'),
          Type.Literal('LEFT_EYE_PUPIL'),
          Type.Literal('RIGHT_EYE_PUPIL'),
          Type.Literal('FOREHEAD_GLABELLA'),
          Type.Literal('CHIN_GNATHION'),
          Type.Literal('CHIN_LEFT_GONION'),
          Type.Literal('CHIN_RIGHT_GONION'),
          Type.Literal('LEFT_CHEEK_CENTER'),
          Type.Literal('RIGHT_CHEEK_CENTER'),
        ],
        { description: 'Face landmark type.' },
      ),
    ),
  },
  { ref: 'Landmark', description: 'A face-specific landmark (for example, a face feature).' },
)

export type Landmark = Static<typeof LandmarkSchema>

export const FaceAnnotationSchema = Type.Object(
  {
    angerLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Anger likelihood.' },
      ),
    ),
    blurredLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Blurred likelihood.' },
      ),
    ),
    boundingPoly: Type.Optional(BoundingPolySchema),
    detectionConfidence: Type.Optional(
      Type.Number({ description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: Type.Optional(BoundingPolySchema),
    headwearLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Headwear likelihood.' },
      ),
    ),
    joyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Joy likelihood.' },
      ),
    ),
    landmarkingConfidence: Type.Optional(
      Type.Number({ description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: Type.Optional(
      Type.Array(LandmarkSchema, { description: 'Detected face landmarks.' }),
    ),
    panAngle: Type.Optional(
      Type.Number({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    rollAngle: Type.Optional(
      Type.Number({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Sorrow likelihood.' },
      ),
    ),
    surpriseLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Surprise likelihood.' },
      ),
    ),
    tiltAngle: Type.Optional(
      Type.Number({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Under-exposed likelihood.' },
      ),
    ),
  },
  {
    ref: 'FaceAnnotation',
    description: 'A face annotation object contains the results of face detection.',
  },
)

export type FaceAnnotation = Static<typeof FaceAnnotationSchema>

export const DetectedBreakSchema = Type.Object(
  {
    isPrefix: Type.Optional(Type.Boolean({ description: 'True if break prepends the element.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('SPACE'),
          Type.Literal('SURE_SPACE'),
          Type.Literal('EOL_SURE_SPACE'),
          Type.Literal('HYPHEN'),
          Type.Literal('LINE_BREAK'),
        ],
        { description: 'Detected break type.' },
      ),
    ),
  },
  { ref: 'DetectedBreak', description: 'Detected start or end of a structural component.' },
)

export type DetectedBreak = Static<typeof DetectedBreakSchema>

export const DetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { ref: 'DetectedLanguage', description: 'Detected language for a structural component.' },
)

export type DetectedLanguage = Static<typeof DetectedLanguageSchema>

export const TextPropertySchema = Type.Object(
  {
    detectedBreak: Type.Optional(DetectedBreakSchema),
    detectedLanguages: Type.Optional(
      Type.Array(DetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  {
    ref: 'TextProperty',
    description: 'Additional information detected on the structural component.',
  },
)

export type TextProperty = Static<typeof TextPropertySchema>

export const SymbolSchema = Type.Object(
  {
    boundingBox: Type.Optional(BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
    ),
    property: Type.Optional(TextPropertySchema),
    text: Type.Optional(
      Type.String({ description: 'The actual UTF-8 representation of the symbol.' }),
    ),
  },
  { ref: 'Symbol', description: 'A single symbol representation.' },
)

export type Symbol = Static<typeof SymbolSchema>

export const WordSchema = Type.Object(
  {
    boundingBox: Type.Optional(BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
    ),
    property: Type.Optional(TextPropertySchema),
    symbols: Type.Optional(
      Type.Array(SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { ref: 'Word', description: 'A word representation.' },
)

export type Word = Static<typeof WordSchema>

export const ParagraphSchema = Type.Object(
  {
    boundingBox: Type.Optional(BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: Type.Optional(TextPropertySchema),
    words: Type.Optional(
      Type.Array(WordSchema, { description: 'List of all words in this paragraph.' }),
    ),
  },
  {
    ref: 'Paragraph',
    description: 'Structural unit of text representing a number of words in certain order.',
  },
)

export type Paragraph = Static<typeof ParagraphSchema>

export const BlockSchema = Type.Object(
  {
    blockType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('TEXT'),
          Type.Literal('TABLE'),
          Type.Literal('PICTURE'),
          Type.Literal('RULER'),
          Type.Literal('BARCODE'),
        ],
        { description: 'Detected block type (text, image etc) for this block.' },
      ),
    ),
    boundingBox: Type.Optional(BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
    ),
    paragraphs: Type.Optional(
      Type.Array(ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: Type.Optional(TextPropertySchema),
  },
  { ref: 'Block', description: 'Logical element on the page.' },
)

export type Block = Static<typeof BlockSchema>

export const PageSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(BlockSchema, { description: 'List of blocks of text, images etc on this page.' }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
    ),
    height: Type.Optional(
      Type.Integer({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: Type.Optional(TextPropertySchema),
    width: Type.Optional(
      Type.Integer({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { ref: 'Page', description: 'Detected page from OCR.' },
)

export type Page = Static<typeof PageSchema>

export const TextAnnotationSchema = Type.Object(
  {
    pages: Type.Optional(Type.Array(PageSchema, { description: 'List of pages detected by OCR.' })),
    text: Type.Optional(Type.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    ref: 'TextAnnotation',
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export type TextAnnotation = Static<typeof TextAnnotationSchema>

export const ColorSchema = Type.Object(
  {
    alpha: Type.Optional(
      Type.Number({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: Type.Optional(
      Type.Number({
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: Type.Optional(
      Type.Number({
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: Type.Optional(
      Type.Number({
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    ref: 'Color',
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export type Color = Static<typeof ColorSchema>

export const ColorInfoSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    pixelFraction: Type.Optional(
      Type.Number({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
    ),
  },
  {
    ref: 'ColorInfo',
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export type ColorInfo = Static<typeof ColorInfoSchema>

export const DominantColorsAnnotationSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Array(ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  {
    ref: 'DominantColorsAnnotation',
    description: 'Set of dominant colors and their corresponding scores.',
  },
)

export type DominantColorsAnnotation = Static<typeof DominantColorsAnnotationSchema>

export const ImagePropertiesSchema = Type.Object(
  { dominantColors: Type.Optional(DominantColorsAnnotationSchema) },
  { ref: 'ImageProperties', description: 'Stores image properties, such as dominant colors.' },
)

export type ImageProperties = Static<typeof ImagePropertiesSchema>

export const LatLngSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    ref: 'LatLng',
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export type LatLng = Static<typeof LatLngSchema>

export const LocationInfoSchema = Type.Object(
  { latLng: Type.Optional(LatLngSchema) },
  { ref: 'LocationInfo', description: 'Detected entity location information.' },
)

export type LocationInfo = Static<typeof LocationInfoSchema>

export const PropertySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the property.' })),
    uint64Value: Type.Optional(Type.String({ description: 'Value of numeric properties.' })),
    value: Type.Optional(Type.String({ description: 'Value of the property.' })),
  },
  { ref: 'Property', description: 'A `Property` consists of a user-supplied name/value pair.' },
)

export type Property = Static<typeof PropertySchema>

export const EntityAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Entity textual description, expressed in its `locale` language.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: Type.Optional(
      Type.Array(LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: Type.Optional(
      Type.Array(PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: Type.Optional(
      Type.Number({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  { ref: 'EntityAnnotation', description: 'Set of detected entity features.' },
)

export type EntityAnnotation = Static<typeof EntityAnnotationSchema>

export const LocalizedObjectAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(BoundingPolySchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  { ref: 'LocalizedObjectAnnotation', description: 'Set of detected objects with bounding boxes.' },
)

export type LocalizedObjectAnnotation = Static<typeof LocalizedObjectAnnotationSchema>

export const ObjectAnnotationSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'ObjectAnnotation',
    description: 'Prediction for what the object in the bounding box is.',
  },
)

export type ObjectAnnotation = Static<typeof ObjectAnnotationSchema>

export const KeyValueSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  { ref: 'KeyValue', description: 'A product label represented as a key-value pair.' },
)

export type KeyValue = Static<typeof KeyValueSchema>

export const ProductSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: Type.Optional(
      Type.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: Type.Optional(
      Type.Array(KeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { ref: 'Product', description: 'A Product contains ReferenceImages.' },
)

export type Product = Static<typeof ProductSchema>

export const ResultSchema = Type.Object(
  {
    image: Type.Optional(
      Type.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: Type.Optional(ProductSchema),
    score: Type.Optional(
      Type.Number({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  { ref: 'Result', description: 'Information about a product.' },
)

export type Result = Static<typeof ResultSchema>

export const GroupedResultSchema = Type.Object(
  {
    boundingPoly: Type.Optional(BoundingPolySchema),
    objectAnnotations: Type.Optional(
      Type.Array(ObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: Type.Optional(
      Type.Array(ResultSchema, { description: 'List of results, one for each product match.' }),
    ),
  },
  {
    ref: 'GroupedResult',
    description: 'Information about the products similar to a single product in a query image.',
  },
)

export type GroupedResult = Static<typeof GroupedResultSchema>

export const ProductSearchResultsSchema = Type.Object(
  {
    indexTime: Type.Optional(
      Type.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: Type.Optional(
      Type.Array(GroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: Type.Optional(
      Type.Array(ResultSchema, { description: 'List of results, one for each product match.' }),
    ),
  },
  { ref: 'ProductSearchResults', description: 'Results for a product search request.' },
)

export type ProductSearchResults = Static<typeof ProductSearchResultsSchema>

export const SafeSearchAnnotationSchema = Type.Object(
  {
    adult: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        },
      ),
    ),
    medical: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood that this is a medical image.' },
      ),
    ),
    racy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        },
      ),
    ),
    spoof: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        },
      ),
    ),
    violence: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        },
      ),
    ),
  },
  {
    ref: 'SafeSearchAnnotation',
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export type SafeSearchAnnotation = Static<typeof SafeSearchAnnotationSchema>

export const WebLabelSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Label for extra metadata.' })),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  { ref: 'WebLabel', description: 'Label to provide extra metadata for the web detection.' },
)

export type WebLabel = Static<typeof WebLabelSchema>

export const WebImageSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the image.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result image URL.' })),
  },
  { ref: 'WebImage', description: 'Metadata for online images.' },
)

export type WebImage = Static<typeof WebImageSchema>

export const WebPageSchema = Type.Object(
  {
    fullMatchingImages: Type.Optional(
      Type.Array(WebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: Type.Optional(
      Type.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(WebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the web page.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result web page URL.' })),
  },
  { ref: 'WebPage', description: 'Metadata for web pages.' },
)

export type WebPage = Static<typeof WebPageSchema>

export const WebEntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: Type.Optional(Type.String({ description: 'Opaque entity ID.' })),
    score: Type.Optional(
      Type.Number({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  { ref: 'WebEntity', description: 'Entity deduced from similar images on the Internet.' },
)

export type WebEntity = Static<typeof WebEntitySchema>

export const WebDetectionSchema = Type.Object(
  {
    bestGuessLabels: Type.Optional(
      Type.Array(WebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: Type.Optional(
      Type.Array(WebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: Type.Optional(
      Type.Array(WebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(WebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: Type.Optional(
      Type.Array(WebImageSchema, { description: 'The visually similar image results.' }),
    ),
    webEntities: Type.Optional(
      Type.Array(WebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  { ref: 'WebDetection', description: 'Relevant information for the image from the Internet.' },
)

export type WebDetection = Static<typeof WebDetectionSchema>

export const AnnotateImageResponseSchema = Type.Object(
  {
    context: Type.Optional(ImageAnnotationContextSchema),
    cropHintsAnnotation: Type.Optional(CropHintsAnnotationSchema),
    error: Type.Optional(StatusSchema),
    faceAnnotations: Type.Optional(
      Type.Array(FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: Type.Optional(TextAnnotationSchema),
    imagePropertiesAnnotation: Type.Optional(ImagePropertiesSchema),
    labelAnnotations: Type.Optional(
      Type.Array(EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: Type.Optional(
      Type.Array(EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: Type.Optional(
      Type.Array(LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: Type.Optional(
      Type.Array(EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: Type.Optional(ProductSearchResultsSchema),
    safeSearchAnnotation: Type.Optional(SafeSearchAnnotationSchema),
    textAnnotations: Type.Optional(
      Type.Array(EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: Type.Optional(WebDetectionSchema),
  },
  { ref: 'AnnotateImageResponse', description: 'Response to an image annotation request.' },
)

export type AnnotateImageResponse = Static<typeof AnnotateImageResponseSchema>

export const AnnotateFileResponseSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    inputConfig: Type.Optional(InputConfigSchema),
    responses: Type.Optional(
      Type.Array(AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: Type.Optional(
      Type.Integer({ description: 'This field gives the total number of pages in the file.' }),
    ),
  },
  {
    ref: 'AnnotateFileResponse',
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export type AnnotateFileResponse = Static<typeof AnnotateFileResponseSchema>

export const GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  {
    ref: 'GcsDestination',
    description: 'The Google Cloud Storage location where the output will be written to.',
  },
)

export type GcsDestination = Static<typeof GcsDestinationSchema>

export const OutputConfigSchema = Type.Object(
  {
    batchSize: Type.Optional(
      Type.Integer({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: Type.Optional(GcsDestinationSchema),
  },
  { ref: 'OutputConfig', description: 'The desired output location and metadata.' },
)

export type OutputConfig = Static<typeof OutputConfigSchema>

export const AsyncAnnotateFileResponseSchema = Type.Object(
  { outputConfig: Type.Optional(OutputConfigSchema) },
  {
    ref: 'AsyncAnnotateFileResponse',
    description: 'The response for a single offline file annotation request.',
  },
)

export type AsyncAnnotateFileResponse = Static<typeof AsyncAnnotateFileResponseSchema>

export const AsyncBatchAnnotateFilesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  {
    ref: 'AsyncBatchAnnotateFilesResponse',
    description: 'Response to an async batch file annotation request.',
  },
)

export type AsyncBatchAnnotateFilesResponse = Static<typeof AsyncBatchAnnotateFilesResponseSchema>

export const AsyncBatchAnnotateImagesResponseSchema = Type.Object(
  { outputConfig: Type.Optional(OutputConfigSchema) },
  {
    ref: 'AsyncBatchAnnotateImagesResponse',
    description: 'Response to an async batch image annotation request.',
  },
)

export type AsyncBatchAnnotateImagesResponse = Static<typeof AsyncBatchAnnotateImagesResponseSchema>

export const BatchAnnotateFilesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(AnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      }),
    ),
  },
  { ref: 'BatchAnnotateFilesResponse', description: 'A list of file annotation responses.' },
)

export type BatchAnnotateFilesResponse = Static<typeof BatchAnnotateFilesResponseSchema>

export const BatchOperationMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PROCESSING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The current state of the batch operation.' },
      ),
    ),
    submitTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was submitted to the server.' }),
    ),
  },
  {
    ref: 'BatchOperationMetadata',
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type BatchOperationMetadata = Static<typeof BatchOperationMetadataSchema>

export const GoogleCloudVisionV1p1beta1FeatureSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of results of this type. Does not apply to `TEXT_DETECTION`, `DOCUMENT_TEXT_DETECTION`, or `CROP_HINTS`.',
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Model to use for the feature. Supported values: "builtin/stable" (the default if unset) and "builtin/latest". `DOCUMENT_TEXT_DETECTION` and `TEXT_DETECTION` also support "builtin/weekly" for the bleeding edge release updated weekly.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('FACE_DETECTION'),
          Type.Literal('LANDMARK_DETECTION'),
          Type.Literal('LOGO_DETECTION'),
          Type.Literal('LABEL_DETECTION'),
          Type.Literal('TEXT_DETECTION'),
          Type.Literal('DOCUMENT_TEXT_DETECTION'),
          Type.Literal('SAFE_SEARCH_DETECTION'),
          Type.Literal('IMAGE_PROPERTIES'),
          Type.Literal('CROP_HINTS'),
          Type.Literal('WEB_DETECTION'),
          Type.Literal('PRODUCT_SEARCH'),
          Type.Literal('OBJECT_LOCALIZATION'),
        ],
        { description: 'The feature type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1Feature',
    description:
      'The type of Google Cloud Vision API detection to perform, and the maximum number of results to return for that type. Multiple `Feature` objects can be specified in the `features` list.',
  },
)

export type GoogleCloudVisionV1p1beta1Feature = Static<
  typeof GoogleCloudVisionV1p1beta1FeatureSchema
>

export const GoogleCloudVisionV1p1beta1CropHintsParamsSchema = Type.Object(
  {
    aspectRatios: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Aspect ratios in floats, representing the ratio of the width to the height of the image. For example, if the desired aspect ratio is 4/3, the corresponding float value should be 1.33333. If not specified, the best possible crop is returned. The number of provided aspect ratios is limited to a maximum of 16; any aspect ratios provided after the 16th are ignored.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1CropHintsParams',
    description: 'Parameters for crop hints annotation request.',
  },
)

export type GoogleCloudVisionV1p1beta1CropHintsParams = Static<
  typeof GoogleCloudVisionV1p1beta1CropHintsParamsSchema
>

export const GoogleCloudVisionV1p1beta1LatLongRectSchema = Type.Object(
  { maxLatLng: Type.Optional(LatLngSchema), minLatLng: Type.Optional(LatLngSchema) },
  {
    ref: 'GoogleCloudVisionV1p1beta1LatLongRect',
    description: 'Rectangle determined by min and max `LatLng` pairs.',
  },
)

export type GoogleCloudVisionV1p1beta1LatLongRect = Static<
  typeof GoogleCloudVisionV1p1beta1LatLongRectSchema
>

export const GoogleCloudVisionV1p1beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVisionV1p1beta1NormalizedVertex = Static<
  typeof GoogleCloudVisionV1p1beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p1beta1VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Integer({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudVisionV1p1beta1Vertex = Static<typeof GoogleCloudVisionV1p1beta1VertexSchema>

export const GoogleCloudVisionV1p1beta1BoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1BoundingPoly',
    description: 'A bounding polygon for the detected image annotation.',
  },
)

export type GoogleCloudVisionV1p1beta1BoundingPoly = Static<
  typeof GoogleCloudVisionV1p1beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchParamsSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    filter: Type.Optional(
      Type.String({
        description:
          'The filtering expression. This can be used to restrict search results based on Product labels. We currently support an AND of OR of key-value expressions, where each expression within an OR must have the same key. An \'=\' should be used to connect the key and value. For example, "(color = red OR color = blue) AND brand = Google" is acceptable, but "(color = red OR brand = Google)" is not acceptable. "color: red" is not acceptable because it uses a \':\' instead of an \'=\'.',
      }),
    ),
    productCategories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of product categories to search in. Currently, we only consider the first category, and either "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1", or "general-v1" should be specified. The legacy categories "homegoods", "apparel", and "toys" are still supported but will be deprecated. For new products, please use "homegoods-v2", "apparel-v2", or "toys-v2" for better product search accuracy. It is recommended to migrate existing products to these categories as well.',
      }),
    ),
    productSet: Type.Optional(
      Type.String({
        description:
          'The resource name of a ProductSet to be searched for similar images. Format is: `projects/PROJECT_ID/locations/LOC_ID/productSets/PRODUCT_SET_ID`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ProductSearchParams',
    description: 'Parameters for a product search request.',
  },
)

export type GoogleCloudVisionV1p1beta1ProductSearchParams = Static<
  typeof GoogleCloudVisionV1p1beta1ProductSearchParamsSchema
>

export const GoogleCloudVisionV1p1beta1TextDetectionParamsSchema = Type.Object(
  {
    advancedOcrOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
      }),
    ),
    enableTextDetectionConfidenceScore: Type.Optional(
      Type.Boolean({
        description:
          'By default, Cloud Vision API only includes confidence score for DOCUMENT_TEXT_DETECTION result. Set the flag to true to include confidence score for TEXT_DETECTION as well.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1TextDetectionParams',
    description:
      'Parameters for text detections. This is used to control TEXT_DETECTION and DOCUMENT_TEXT_DETECTION features.',
  },
)

export type GoogleCloudVisionV1p1beta1TextDetectionParams = Static<
  typeof GoogleCloudVisionV1p1beta1TextDetectionParamsSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionParamsSchema = Type.Object(
  {
    includeGeoResults: Type.Optional(
      Type.Boolean({ description: 'This field has no effect on results.', deprecated: true }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1WebDetectionParams',
    description: 'Parameters for web detection request.',
  },
)

export type GoogleCloudVisionV1p1beta1WebDetectionParams = Static<
  typeof GoogleCloudVisionV1p1beta1WebDetectionParamsSchema
>

export const GoogleCloudVisionV1p1beta1ImageContextSchema = Type.Object(
  {
    cropHintsParams: Type.Optional(GoogleCloudVisionV1p1beta1CropHintsParamsSchema),
    languageHints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of languages to use for TEXT_DETECTION. In most cases, an empty value yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting `language_hints` is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong). Text detection returns an error if one or more of the specified languages is not one of the [supported languages](https://cloud.google.com/vision/docs/languages).',
      }),
    ),
    latLongRect: Type.Optional(GoogleCloudVisionV1p1beta1LatLongRectSchema),
    productSearchParams: Type.Optional(GoogleCloudVisionV1p1beta1ProductSearchParamsSchema),
    textDetectionParams: Type.Optional(GoogleCloudVisionV1p1beta1TextDetectionParamsSchema),
    webDetectionParams: Type.Optional(GoogleCloudVisionV1p1beta1WebDetectionParamsSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ImageContext',
    description: 'Image context and/or feature-specific parameters.',
  },
)

export type GoogleCloudVisionV1p1beta1ImageContext = Static<
  typeof GoogleCloudVisionV1p1beta1ImageContextSchema
>

export const GoogleCloudVisionV1p1beta1GcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1GcsSource',
    description: 'The Google Cloud Storage location where the input will be read from.',
  },
)

export type GoogleCloudVisionV1p1beta1GcsSource = Static<
  typeof GoogleCloudVisionV1p1beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p1beta1InputConfigSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: Type.Optional(GoogleCloudVisionV1p1beta1GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1InputConfig',
    description: 'The desired input location and metadata.',
  },
)

export type GoogleCloudVisionV1p1beta1InputConfig = Static<
  typeof GoogleCloudVisionV1p1beta1InputConfigSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema = Type.Object(
  {
    features: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1FeatureSchema, {
        description: 'Required. Requested features.',
      }),
    ),
    imageContext: Type.Optional(GoogleCloudVisionV1p1beta1ImageContextSchema),
    inputConfig: Type.Optional(GoogleCloudVisionV1p1beta1InputConfigSchema),
    pages: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Pages of the file to perform image annotation. Pages starts from 1, we assume the first page of the file is page 1. At most 5 pages are supported per request. Pages can be negative. Page 1 means the first page. Page 2 means the second page. Page -1 means the last page. Page -2 means the second to the last page. If the file is GIF instead of PDF or TIFF, page refers to GIF frames. If this field is empty, by default the service performs image annotation for the first 5 pages of the file.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1AnnotateFileRequest',
    description: 'A request to annotate one single file, e.g. a PDF, TIFF or GIF file.',
  },
)

export type GoogleCloudVisionV1p1beta1AnnotateFileRequest = Static<
  typeof GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema
>

export const GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema = Type.Object(
  {
    pageNumber: Type.Optional(
      Type.Integer({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'The URI of the file used to produce the image.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ImageAnnotationContext',
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export type GoogleCloudVisionV1p1beta1ImageAnnotationContext = Static<
  typeof GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p1beta1CropHintSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
    ),
    importanceFraction: Type.Optional(
      Type.Number({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1CropHint',
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  },
)

export type GoogleCloudVisionV1p1beta1CropHint = Static<
  typeof GoogleCloudVisionV1p1beta1CropHintSchema
>

export const GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema = Type.Object(
  {
    cropHints: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1CropHintSchema, { description: 'Crop hint results.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1CropHintsAnnotation',
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  },
)

export type GoogleCloudVisionV1p1beta1CropHintsAnnotation = Static<
  typeof GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1PositionSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
    z: Type.Optional(Type.Number({ description: 'Z coordinate (or depth).' })),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1Position',
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudVisionV1p1beta1Position = Static<
  typeof GoogleCloudVisionV1p1beta1PositionSchema
>

export const GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema = Type.Object(
  {
    position: Type.Optional(GoogleCloudVisionV1p1beta1PositionSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_LANDMARK'),
          Type.Literal('LEFT_EYE'),
          Type.Literal('RIGHT_EYE'),
          Type.Literal('LEFT_OF_LEFT_EYEBROW'),
          Type.Literal('RIGHT_OF_LEFT_EYEBROW'),
          Type.Literal('LEFT_OF_RIGHT_EYEBROW'),
          Type.Literal('RIGHT_OF_RIGHT_EYEBROW'),
          Type.Literal('MIDPOINT_BETWEEN_EYES'),
          Type.Literal('NOSE_TIP'),
          Type.Literal('UPPER_LIP'),
          Type.Literal('LOWER_LIP'),
          Type.Literal('MOUTH_LEFT'),
          Type.Literal('MOUTH_RIGHT'),
          Type.Literal('MOUTH_CENTER'),
          Type.Literal('NOSE_BOTTOM_RIGHT'),
          Type.Literal('NOSE_BOTTOM_LEFT'),
          Type.Literal('NOSE_BOTTOM_CENTER'),
          Type.Literal('LEFT_EYE_TOP_BOUNDARY'),
          Type.Literal('LEFT_EYE_RIGHT_CORNER'),
          Type.Literal('LEFT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('LEFT_EYE_LEFT_CORNER'),
          Type.Literal('RIGHT_EYE_TOP_BOUNDARY'),
          Type.Literal('RIGHT_EYE_RIGHT_CORNER'),
          Type.Literal('RIGHT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('RIGHT_EYE_LEFT_CORNER'),
          Type.Literal('LEFT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('RIGHT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('LEFT_EAR_TRAGION'),
          Type.Literal('RIGHT_EAR_TRAGION'),
          Type.Literal('LEFT_EYE_PUPIL'),
          Type.Literal('RIGHT_EYE_PUPIL'),
          Type.Literal('FOREHEAD_GLABELLA'),
          Type.Literal('CHIN_GNATHION'),
          Type.Literal('CHIN_LEFT_GONION'),
          Type.Literal('CHIN_RIGHT_GONION'),
          Type.Literal('LEFT_CHEEK_CENTER'),
          Type.Literal('RIGHT_CHEEK_CENTER'),
        ],
        { description: 'Face landmark type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1FaceAnnotationLandmark',
    description: 'A face-specific landmark (for example, a face feature).',
  },
)

export type GoogleCloudVisionV1p1beta1FaceAnnotationLandmark = Static<
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p1beta1FaceAnnotationSchema = Type.Object(
  {
    angerLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Anger likelihood.' },
      ),
    ),
    blurredLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Blurred likelihood.' },
      ),
    ),
    boundingPoly: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    detectionConfidence: Type.Optional(
      Type.Number({ description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    headwearLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Headwear likelihood.' },
      ),
    ),
    joyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Joy likelihood.' },
      ),
    ),
    landmarkingConfidence: Type.Optional(
      Type.Number({ description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema, {
        description: 'Detected face landmarks.',
      }),
    ),
    panAngle: Type.Optional(
      Type.Number({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    rollAngle: Type.Optional(
      Type.Number({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Sorrow likelihood.' },
      ),
    ),
    surpriseLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Surprise likelihood.' },
      ),
    ),
    tiltAngle: Type.Optional(
      Type.Number({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Under-exposed likelihood.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1FaceAnnotation',
    description: 'A face annotation object contains the results of face detection.',
  },
)

export type GoogleCloudVisionV1p1beta1FaceAnnotation = Static<
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema = Type.Object(
  {
    isPrefix: Type.Optional(Type.Boolean({ description: 'True if break prepends the element.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('SPACE'),
          Type.Literal('SURE_SPACE'),
          Type.Literal('EOL_SURE_SPACE'),
          Type.Literal('HYPHEN'),
          Type.Literal('LINE_BREAK'),
        ],
        { description: 'Detected break type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak',
    description: 'Detected start or end of a structural component.',
  },
)

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak = Static<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage',
    description: 'Detected language for a structural component.',
  },
)

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage = Static<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema = Type.Object(
  {
    detectedBreak: Type.Optional(GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1TextAnnotationTextProperty',
    description: 'Additional information detected on the structural component.',
  },
)

export type GoogleCloudVisionV1p1beta1TextAnnotationTextProperty = Static<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p1beta1SymbolSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
    text: Type.Optional(
      Type.String({ description: 'The actual UTF-8 representation of the symbol.' }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p1beta1Symbol', description: 'A single symbol representation.' },
)

export type GoogleCloudVisionV1p1beta1Symbol = Static<typeof GoogleCloudVisionV1p1beta1SymbolSchema>

export const GoogleCloudVisionV1p1beta1WordSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
    symbols: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p1beta1Word', description: 'A word representation.' },
)

export type GoogleCloudVisionV1p1beta1Word = Static<typeof GoogleCloudVisionV1p1beta1WordSchema>

export const GoogleCloudVisionV1p1beta1ParagraphSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
    words: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WordSchema, {
        description: 'List of all words in this paragraph.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1Paragraph',
    description: 'Structural unit of text representing a number of words in certain order.',
  },
)

export type GoogleCloudVisionV1p1beta1Paragraph = Static<
  typeof GoogleCloudVisionV1p1beta1ParagraphSchema
>

export const GoogleCloudVisionV1p1beta1BlockSchema = Type.Object(
  {
    blockType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('TEXT'),
          Type.Literal('TABLE'),
          Type.Literal('PICTURE'),
          Type.Literal('RULER'),
          Type.Literal('BARCODE'),
        ],
        { description: 'Detected block type (text, image etc) for this block.' },
      ),
    ),
    boundingBox: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
    ),
    paragraphs: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
  },
  { ref: 'GoogleCloudVisionV1p1beta1Block', description: 'Logical element on the page.' },
)

export type GoogleCloudVisionV1p1beta1Block = Static<typeof GoogleCloudVisionV1p1beta1BlockSchema>

export const GoogleCloudVisionV1p1beta1PageSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1BlockSchema, {
        description: 'List of blocks of text, images etc on this page.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
    ),
    height: Type.Optional(
      Type.Integer({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema),
    width: Type.Optional(
      Type.Integer({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p1beta1Page', description: 'Detected page from OCR.' },
)

export type GoogleCloudVisionV1p1beta1Page = Static<typeof GoogleCloudVisionV1p1beta1PageSchema>

export const GoogleCloudVisionV1p1beta1TextAnnotationSchema = Type.Object(
  {
    pages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1PageSchema, {
        description: 'List of pages detected by OCR.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1TextAnnotation',
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export type GoogleCloudVisionV1p1beta1TextAnnotation = Static<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ColorInfoSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    pixelFraction: Type.Optional(
      Type.Number({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ColorInfo',
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export type GoogleCloudVisionV1p1beta1ColorInfo = Static<
  typeof GoogleCloudVisionV1p1beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1DominantColorsAnnotation',
    description: 'Set of dominant colors and their corresponding scores.',
  },
)

export type GoogleCloudVisionV1p1beta1DominantColorsAnnotation = Static<
  typeof GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ImagePropertiesSchema = Type.Object(
  { dominantColors: Type.Optional(GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema) },
  {
    ref: 'GoogleCloudVisionV1p1beta1ImageProperties',
    description: 'Stores image properties, such as dominant colors.',
  },
)

export type GoogleCloudVisionV1p1beta1ImageProperties = Static<
  typeof GoogleCloudVisionV1p1beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p1beta1LocationInfoSchema = Type.Object(
  { latLng: Type.Optional(LatLngSchema) },
  {
    ref: 'GoogleCloudVisionV1p1beta1LocationInfo',
    description: 'Detected entity location information.',
  },
)

export type GoogleCloudVisionV1p1beta1LocationInfo = Static<
  typeof GoogleCloudVisionV1p1beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p1beta1PropertySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the property.' })),
    uint64Value: Type.Optional(Type.String({ description: 'Value of numeric properties.' })),
    value: Type.Optional(Type.String({ description: 'Value of the property.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1Property',
    description: 'A `Property` consists of a user-supplied name/value pair.',
  },
)

export type GoogleCloudVisionV1p1beta1Property = Static<
  typeof GoogleCloudVisionV1p1beta1PropertySchema
>

export const GoogleCloudVisionV1p1beta1EntityAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Entity textual description, expressed in its `locale` language.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: Type.Optional(
      Type.Number({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1EntityAnnotation',
    description: 'Set of detected entity features.',
  },
)

export type GoogleCloudVisionV1p1beta1EntityAnnotation = Static<
  typeof GoogleCloudVisionV1p1beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation',
    description: 'Set of detected objects with bounding boxes.',
  },
)

export type GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation = Static<
  typeof GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation',
    description: 'Prediction for what the object in the bounding box is.',
  },
)

export type GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation = Static<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ProductKeyValueSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ProductKeyValue',
    description: 'A product label represented as a key-value pair.',
  },
)

export type GoogleCloudVisionV1p1beta1ProductKeyValue = Static<
  typeof GoogleCloudVisionV1p1beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p1beta1ProductSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: Type.Optional(
      Type.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1ProductKeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p1beta1Product', description: 'A Product contains ReferenceImages.' },
)

export type GoogleCloudVisionV1p1beta1Product = Static<
  typeof GoogleCloudVisionV1p1beta1ProductSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema = Type.Object(
  {
    image: Type.Optional(
      Type.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: Type.Optional(GoogleCloudVisionV1p1beta1ProductSchema),
    score: Type.Optional(
      Type.Number({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsResult',
    description: 'Information about a product.',
  },
)

export type GoogleCloudVisionV1p1beta1ProductSearchResultsResult = Static<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p1beta1BoundingPolySchema),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult',
    description: 'Information about the products similar to a single product in a query image.',
  },
)

export type GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult = Static<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsSchema = Type.Object(
  {
    indexTime: Type.Optional(
      Type.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ProductSearchResults',
    description: 'Results for a product search request.',
  },
)

export type GoogleCloudVisionV1p1beta1ProductSearchResults = Static<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema = Type.Object(
  {
    adult: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        },
      ),
    ),
    medical: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood that this is a medical image.' },
      ),
    ),
    racy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        },
      ),
    ),
    spoof: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        },
      ),
    ),
    violence: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1SafeSearchAnnotation',
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export type GoogleCloudVisionV1p1beta1SafeSearchAnnotation = Static<
  typeof GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Label for extra metadata.' })),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebLabel',
    description: 'Label to provide extra metadata for the web detection.',
  },
)

export type GoogleCloudVisionV1p1beta1WebDetectionWebLabel = Static<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the image.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result image URL.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebImage',
    description: 'Metadata for online images.',
  },
)

export type GoogleCloudVisionV1p1beta1WebDetectionWebImage = Static<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema = Type.Object(
  {
    fullMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: Type.Optional(
      Type.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the web page.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result web page URL.' })),
  },
  { ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebPage', description: 'Metadata for web pages.' },
)

export type GoogleCloudVisionV1p1beta1WebDetectionWebPage = Static<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: Type.Optional(Type.String({ description: 'Opaque entity ID.' })),
    score: Type.Optional(
      Type.Number({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebEntity',
    description: 'Entity deduced from similar images on the Internet.',
  },
)

export type GoogleCloudVisionV1p1beta1WebDetectionWebEntity = Static<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionSchema = Type.Object(
  {
    bestGuessLabels: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema, {
        description: 'The visually similar image results.',
      }),
    ),
    webEntities: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1WebDetection',
    description: 'Relevant information for the image from the Internet.',
  },
)

export type GoogleCloudVisionV1p1beta1WebDetection = Static<
  typeof GoogleCloudVisionV1p1beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema = Type.Object(
  {
    context: Type.Optional(GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema),
    cropHintsAnnotation: Type.Optional(GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema),
    error: Type.Optional(StatusSchema),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: Type.Optional(GoogleCloudVisionV1p1beta1TextAnnotationSchema),
    imagePropertiesAnnotation: Type.Optional(GoogleCloudVisionV1p1beta1ImagePropertiesSchema),
    labelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: Type.Optional(GoogleCloudVisionV1p1beta1ProductSearchResultsSchema),
    safeSearchAnnotation: Type.Optional(GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: Type.Optional(GoogleCloudVisionV1p1beta1WebDetectionSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1AnnotateImageResponse',
    description: 'Response to an image annotation request.',
  },
)

export type GoogleCloudVisionV1p1beta1AnnotateImageResponse = Static<
  typeof GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    inputConfig: Type.Optional(GoogleCloudVisionV1p1beta1InputConfigSchema),
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: Type.Optional(
      Type.Integer({ description: 'This field gives the total number of pages in the file.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1AnnotateFileResponse',
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export type GoogleCloudVisionV1p1beta1AnnotateFileResponse = Static<
  typeof GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p1beta1ImageSourceSchema = Type.Object(
  {
    gcsImageUri: Type.Optional(
      Type.String({
        description:
          '**Use `image_uri` instead.** The Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      }),
    ),
    imageUri: Type.Optional(
      Type.String({
        description:
          'The URI of the source image. Can be either: 1. A Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info. 2. A publicly-accessible image HTTP/HTTPS URL. When fetching images from HTTP/HTTPS URLs, Google cannot guarantee that the request will be completed. Your request may fail if the specified host denies the request (e.g. due to request throttling or DOS prevention), or if Google throttles requests to the site for abuse prevention. You should not depend on externally-hosted images for production applications. When both `gcs_image_uri` and `image_uri` are specified, `image_uri` takes precedence.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1ImageSource',
    description: 'External image source (Google Cloud Storage or web URL image location).',
  },
)

export type GoogleCloudVisionV1p1beta1ImageSource = Static<
  typeof GoogleCloudVisionV1p1beta1ImageSourceSchema
>

export const GoogleCloudVisionV1p1beta1ImageSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Image content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateImages requests. It does not work for AsyncBatchAnnotateImages requests.',
      }),
    ),
    source: Type.Optional(GoogleCloudVisionV1p1beta1ImageSourceSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1Image',
    description: 'Client image to perform Google Cloud Vision API tasks over.',
  },
)

export type GoogleCloudVisionV1p1beta1Image = Static<typeof GoogleCloudVisionV1p1beta1ImageSchema>

export const GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema = Type.Object(
  {
    features: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1FeatureSchema, { description: 'Requested features.' }),
    ),
    image: Type.Optional(GoogleCloudVisionV1p1beta1ImageSchema),
    imageContext: Type.Optional(GoogleCloudVisionV1p1beta1ImageContextSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1AnnotateImageRequest',
    description:
      'Request for performing Google Cloud Vision API tasks over a user-provided image, with user-requested features, and with context information.',
  },
)

export type GoogleCloudVisionV1p1beta1AnnotateImageRequest = Static<
  typeof GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema
>

export const GoogleCloudVisionV1p1beta1GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1GcsDestination',
    description: 'The Google Cloud Storage location where the output will be written to.',
  },
)

export type GoogleCloudVisionV1p1beta1GcsDestination = Static<
  typeof GoogleCloudVisionV1p1beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p1beta1OutputConfigSchema = Type.Object(
  {
    batchSize: Type.Optional(
      Type.Integer({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: Type.Optional(GoogleCloudVisionV1p1beta1GcsDestinationSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1OutputConfig',
    description: 'The desired output location and metadata.',
  },
)

export type GoogleCloudVisionV1p1beta1OutputConfig = Static<
  typeof GoogleCloudVisionV1p1beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema = Type.Object(
  {
    features: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1FeatureSchema, {
        description: 'Required. Requested features.',
      }),
    ),
    imageContext: Type.Optional(GoogleCloudVisionV1p1beta1ImageContextSchema),
    inputConfig: Type.Optional(GoogleCloudVisionV1p1beta1InputConfigSchema),
    outputConfig: Type.Optional(GoogleCloudVisionV1p1beta1OutputConfigSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest',
    description: 'An offline file annotation request.',
  },
)

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest = Static<
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema
>

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema = Type.Object(
  { outputConfig: Type.Optional(GoogleCloudVisionV1p1beta1OutputConfigSchema) },
  {
    ref: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse',
    description: 'The response for a single offline file annotation request.',
  },
)

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse = Static<
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      }),
    ),
    requests: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema, {
        description: 'Required. Individual async file annotation requests for this batch.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest',
    description: 'Multiple async file annotation requests are batched into a single service call.',
  },
)

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest = Static<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse',
    description: 'Response to an async batch file annotation request.',
  },
)

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse = Static<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      }),
    ),
    outputConfig: Type.Optional(GoogleCloudVisionV1p1beta1OutputConfigSchema),
    parent: Type.Optional(
      Type.String({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      }),
    ),
    requests: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema, {
        description: 'Required. Individual image annotation requests for this batch.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest',
    description: 'Request for async image annotation for a list of images.',
  },
)

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest = Static<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      }),
    ),
    requests: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema, {
        description:
          'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest',
    description: 'A list of requests to annotate files using the BatchAnnotateFiles API.',
  },
)

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest = Static<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse',
    description: 'A list of file annotation responses.',
  },
)

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse = Static<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      }),
    ),
    requests: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema, {
        description: 'Required. Individual image annotation requests for this batch.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest',
    description: 'Multiple image annotation requests are batched into a single service call.',
  },
)

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest = Static<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema, {
        description: 'Individual responses to image annotation requests within the batch.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse',
    description: 'Response to a batch image annotation request.',
  },
)

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse = Static<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema
>

export const GoogleCloudVisionV1p1beta1OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was received.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Current state of the batch operation.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p1beta1OperationMetadata',
    description: 'Contains metadata for the BatchAnnotateImages operation.',
  },
)

export type GoogleCloudVisionV1p1beta1OperationMetadata = Static<
  typeof GoogleCloudVisionV1p1beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p2beta1GcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1GcsSource',
    description: 'The Google Cloud Storage location where the input will be read from.',
  },
)

export type GoogleCloudVisionV1p2beta1GcsSource = Static<
  typeof GoogleCloudVisionV1p2beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p2beta1InputConfigSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: Type.Optional(GoogleCloudVisionV1p2beta1GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1InputConfig',
    description: 'The desired input location and metadata.',
  },
)

export type GoogleCloudVisionV1p2beta1InputConfig = Static<
  typeof GoogleCloudVisionV1p2beta1InputConfigSchema
>

export const GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema = Type.Object(
  {
    pageNumber: Type.Optional(
      Type.Integer({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'The URI of the file used to produce the image.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1ImageAnnotationContext',
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export type GoogleCloudVisionV1p2beta1ImageAnnotationContext = Static<
  typeof GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p2beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVisionV1p2beta1NormalizedVertex = Static<
  typeof GoogleCloudVisionV1p2beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p2beta1VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Integer({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudVisionV1p2beta1Vertex = Static<typeof GoogleCloudVisionV1p2beta1VertexSchema>

export const GoogleCloudVisionV1p2beta1BoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1BoundingPoly',
    description: 'A bounding polygon for the detected image annotation.',
  },
)

export type GoogleCloudVisionV1p2beta1BoundingPoly = Static<
  typeof GoogleCloudVisionV1p2beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p2beta1CropHintSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
    ),
    importanceFraction: Type.Optional(
      Type.Number({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1CropHint',
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  },
)

export type GoogleCloudVisionV1p2beta1CropHint = Static<
  typeof GoogleCloudVisionV1p2beta1CropHintSchema
>

export const GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema = Type.Object(
  {
    cropHints: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1CropHintSchema, { description: 'Crop hint results.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1CropHintsAnnotation',
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  },
)

export type GoogleCloudVisionV1p2beta1CropHintsAnnotation = Static<
  typeof GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1PositionSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
    z: Type.Optional(Type.Number({ description: 'Z coordinate (or depth).' })),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1Position',
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudVisionV1p2beta1Position = Static<
  typeof GoogleCloudVisionV1p2beta1PositionSchema
>

export const GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema = Type.Object(
  {
    position: Type.Optional(GoogleCloudVisionV1p2beta1PositionSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_LANDMARK'),
          Type.Literal('LEFT_EYE'),
          Type.Literal('RIGHT_EYE'),
          Type.Literal('LEFT_OF_LEFT_EYEBROW'),
          Type.Literal('RIGHT_OF_LEFT_EYEBROW'),
          Type.Literal('LEFT_OF_RIGHT_EYEBROW'),
          Type.Literal('RIGHT_OF_RIGHT_EYEBROW'),
          Type.Literal('MIDPOINT_BETWEEN_EYES'),
          Type.Literal('NOSE_TIP'),
          Type.Literal('UPPER_LIP'),
          Type.Literal('LOWER_LIP'),
          Type.Literal('MOUTH_LEFT'),
          Type.Literal('MOUTH_RIGHT'),
          Type.Literal('MOUTH_CENTER'),
          Type.Literal('NOSE_BOTTOM_RIGHT'),
          Type.Literal('NOSE_BOTTOM_LEFT'),
          Type.Literal('NOSE_BOTTOM_CENTER'),
          Type.Literal('LEFT_EYE_TOP_BOUNDARY'),
          Type.Literal('LEFT_EYE_RIGHT_CORNER'),
          Type.Literal('LEFT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('LEFT_EYE_LEFT_CORNER'),
          Type.Literal('RIGHT_EYE_TOP_BOUNDARY'),
          Type.Literal('RIGHT_EYE_RIGHT_CORNER'),
          Type.Literal('RIGHT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('RIGHT_EYE_LEFT_CORNER'),
          Type.Literal('LEFT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('RIGHT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('LEFT_EAR_TRAGION'),
          Type.Literal('RIGHT_EAR_TRAGION'),
          Type.Literal('LEFT_EYE_PUPIL'),
          Type.Literal('RIGHT_EYE_PUPIL'),
          Type.Literal('FOREHEAD_GLABELLA'),
          Type.Literal('CHIN_GNATHION'),
          Type.Literal('CHIN_LEFT_GONION'),
          Type.Literal('CHIN_RIGHT_GONION'),
          Type.Literal('LEFT_CHEEK_CENTER'),
          Type.Literal('RIGHT_CHEEK_CENTER'),
        ],
        { description: 'Face landmark type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1FaceAnnotationLandmark',
    description: 'A face-specific landmark (for example, a face feature).',
  },
)

export type GoogleCloudVisionV1p2beta1FaceAnnotationLandmark = Static<
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p2beta1FaceAnnotationSchema = Type.Object(
  {
    angerLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Anger likelihood.' },
      ),
    ),
    blurredLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Blurred likelihood.' },
      ),
    ),
    boundingPoly: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    detectionConfidence: Type.Optional(
      Type.Number({ description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    headwearLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Headwear likelihood.' },
      ),
    ),
    joyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Joy likelihood.' },
      ),
    ),
    landmarkingConfidence: Type.Optional(
      Type.Number({ description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema, {
        description: 'Detected face landmarks.',
      }),
    ),
    panAngle: Type.Optional(
      Type.Number({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    rollAngle: Type.Optional(
      Type.Number({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Sorrow likelihood.' },
      ),
    ),
    surpriseLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Surprise likelihood.' },
      ),
    ),
    tiltAngle: Type.Optional(
      Type.Number({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Under-exposed likelihood.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1FaceAnnotation',
    description: 'A face annotation object contains the results of face detection.',
  },
)

export type GoogleCloudVisionV1p2beta1FaceAnnotation = Static<
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema = Type.Object(
  {
    isPrefix: Type.Optional(Type.Boolean({ description: 'True if break prepends the element.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('SPACE'),
          Type.Literal('SURE_SPACE'),
          Type.Literal('EOL_SURE_SPACE'),
          Type.Literal('HYPHEN'),
          Type.Literal('LINE_BREAK'),
        ],
        { description: 'Detected break type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak',
    description: 'Detected start or end of a structural component.',
  },
)

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak = Static<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage',
    description: 'Detected language for a structural component.',
  },
)

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage = Static<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema = Type.Object(
  {
    detectedBreak: Type.Optional(GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1TextAnnotationTextProperty',
    description: 'Additional information detected on the structural component.',
  },
)

export type GoogleCloudVisionV1p2beta1TextAnnotationTextProperty = Static<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p2beta1SymbolSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
    text: Type.Optional(
      Type.String({ description: 'The actual UTF-8 representation of the symbol.' }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p2beta1Symbol', description: 'A single symbol representation.' },
)

export type GoogleCloudVisionV1p2beta1Symbol = Static<typeof GoogleCloudVisionV1p2beta1SymbolSchema>

export const GoogleCloudVisionV1p2beta1WordSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
    symbols: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p2beta1Word', description: 'A word representation.' },
)

export type GoogleCloudVisionV1p2beta1Word = Static<typeof GoogleCloudVisionV1p2beta1WordSchema>

export const GoogleCloudVisionV1p2beta1ParagraphSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
    words: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WordSchema, {
        description: 'List of all words in this paragraph.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1Paragraph',
    description: 'Structural unit of text representing a number of words in certain order.',
  },
)

export type GoogleCloudVisionV1p2beta1Paragraph = Static<
  typeof GoogleCloudVisionV1p2beta1ParagraphSchema
>

export const GoogleCloudVisionV1p2beta1BlockSchema = Type.Object(
  {
    blockType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('TEXT'),
          Type.Literal('TABLE'),
          Type.Literal('PICTURE'),
          Type.Literal('RULER'),
          Type.Literal('BARCODE'),
        ],
        { description: 'Detected block type (text, image etc) for this block.' },
      ),
    ),
    boundingBox: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
    ),
    paragraphs: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
  },
  { ref: 'GoogleCloudVisionV1p2beta1Block', description: 'Logical element on the page.' },
)

export type GoogleCloudVisionV1p2beta1Block = Static<typeof GoogleCloudVisionV1p2beta1BlockSchema>

export const GoogleCloudVisionV1p2beta1PageSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1BlockSchema, {
        description: 'List of blocks of text, images etc on this page.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
    ),
    height: Type.Optional(
      Type.Integer({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema),
    width: Type.Optional(
      Type.Integer({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p2beta1Page', description: 'Detected page from OCR.' },
)

export type GoogleCloudVisionV1p2beta1Page = Static<typeof GoogleCloudVisionV1p2beta1PageSchema>

export const GoogleCloudVisionV1p2beta1TextAnnotationSchema = Type.Object(
  {
    pages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1PageSchema, {
        description: 'List of pages detected by OCR.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1TextAnnotation',
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export type GoogleCloudVisionV1p2beta1TextAnnotation = Static<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ColorInfoSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    pixelFraction: Type.Optional(
      Type.Number({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1ColorInfo',
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export type GoogleCloudVisionV1p2beta1ColorInfo = Static<
  typeof GoogleCloudVisionV1p2beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1DominantColorsAnnotation',
    description: 'Set of dominant colors and their corresponding scores.',
  },
)

export type GoogleCloudVisionV1p2beta1DominantColorsAnnotation = Static<
  typeof GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ImagePropertiesSchema = Type.Object(
  { dominantColors: Type.Optional(GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema) },
  {
    ref: 'GoogleCloudVisionV1p2beta1ImageProperties',
    description: 'Stores image properties, such as dominant colors.',
  },
)

export type GoogleCloudVisionV1p2beta1ImageProperties = Static<
  typeof GoogleCloudVisionV1p2beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p2beta1LocationInfoSchema = Type.Object(
  { latLng: Type.Optional(LatLngSchema) },
  {
    ref: 'GoogleCloudVisionV1p2beta1LocationInfo',
    description: 'Detected entity location information.',
  },
)

export type GoogleCloudVisionV1p2beta1LocationInfo = Static<
  typeof GoogleCloudVisionV1p2beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p2beta1PropertySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the property.' })),
    uint64Value: Type.Optional(Type.String({ description: 'Value of numeric properties.' })),
    value: Type.Optional(Type.String({ description: 'Value of the property.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1Property',
    description: 'A `Property` consists of a user-supplied name/value pair.',
  },
)

export type GoogleCloudVisionV1p2beta1Property = Static<
  typeof GoogleCloudVisionV1p2beta1PropertySchema
>

export const GoogleCloudVisionV1p2beta1EntityAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Entity textual description, expressed in its `locale` language.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: Type.Optional(
      Type.Number({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1EntityAnnotation',
    description: 'Set of detected entity features.',
  },
)

export type GoogleCloudVisionV1p2beta1EntityAnnotation = Static<
  typeof GoogleCloudVisionV1p2beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation',
    description: 'Set of detected objects with bounding boxes.',
  },
)

export type GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation = Static<
  typeof GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation',
    description: 'Prediction for what the object in the bounding box is.',
  },
)

export type GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation = Static<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ProductKeyValueSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1ProductKeyValue',
    description: 'A product label represented as a key-value pair.',
  },
)

export type GoogleCloudVisionV1p2beta1ProductKeyValue = Static<
  typeof GoogleCloudVisionV1p2beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p2beta1ProductSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: Type.Optional(
      Type.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1ProductKeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p2beta1Product', description: 'A Product contains ReferenceImages.' },
)

export type GoogleCloudVisionV1p2beta1Product = Static<
  typeof GoogleCloudVisionV1p2beta1ProductSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema = Type.Object(
  {
    image: Type.Optional(
      Type.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: Type.Optional(GoogleCloudVisionV1p2beta1ProductSchema),
    score: Type.Optional(
      Type.Number({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsResult',
    description: 'Information about a product.',
  },
)

export type GoogleCloudVisionV1p2beta1ProductSearchResultsResult = Static<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p2beta1BoundingPolySchema),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult',
    description: 'Information about the products similar to a single product in a query image.',
  },
)

export type GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult = Static<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsSchema = Type.Object(
  {
    indexTime: Type.Optional(
      Type.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1ProductSearchResults',
    description: 'Results for a product search request.',
  },
)

export type GoogleCloudVisionV1p2beta1ProductSearchResults = Static<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema = Type.Object(
  {
    adult: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        },
      ),
    ),
    medical: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood that this is a medical image.' },
      ),
    ),
    racy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        },
      ),
    ),
    spoof: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        },
      ),
    ),
    violence: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1SafeSearchAnnotation',
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export type GoogleCloudVisionV1p2beta1SafeSearchAnnotation = Static<
  typeof GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Label for extra metadata.' })),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebLabel',
    description: 'Label to provide extra metadata for the web detection.',
  },
)

export type GoogleCloudVisionV1p2beta1WebDetectionWebLabel = Static<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the image.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result image URL.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebImage',
    description: 'Metadata for online images.',
  },
)

export type GoogleCloudVisionV1p2beta1WebDetectionWebImage = Static<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema = Type.Object(
  {
    fullMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: Type.Optional(
      Type.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the web page.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result web page URL.' })),
  },
  { ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebPage', description: 'Metadata for web pages.' },
)

export type GoogleCloudVisionV1p2beta1WebDetectionWebPage = Static<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: Type.Optional(Type.String({ description: 'Opaque entity ID.' })),
    score: Type.Optional(
      Type.Number({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebEntity',
    description: 'Entity deduced from similar images on the Internet.',
  },
)

export type GoogleCloudVisionV1p2beta1WebDetectionWebEntity = Static<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionSchema = Type.Object(
  {
    bestGuessLabels: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema, {
        description: 'The visually similar image results.',
      }),
    ),
    webEntities: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1WebDetection',
    description: 'Relevant information for the image from the Internet.',
  },
)

export type GoogleCloudVisionV1p2beta1WebDetection = Static<
  typeof GoogleCloudVisionV1p2beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema = Type.Object(
  {
    context: Type.Optional(GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema),
    cropHintsAnnotation: Type.Optional(GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema),
    error: Type.Optional(StatusSchema),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: Type.Optional(GoogleCloudVisionV1p2beta1TextAnnotationSchema),
    imagePropertiesAnnotation: Type.Optional(GoogleCloudVisionV1p2beta1ImagePropertiesSchema),
    labelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: Type.Optional(GoogleCloudVisionV1p2beta1ProductSearchResultsSchema),
    safeSearchAnnotation: Type.Optional(GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: Type.Optional(GoogleCloudVisionV1p2beta1WebDetectionSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1AnnotateImageResponse',
    description: 'Response to an image annotation request.',
  },
)

export type GoogleCloudVisionV1p2beta1AnnotateImageResponse = Static<
  typeof GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    inputConfig: Type.Optional(GoogleCloudVisionV1p2beta1InputConfigSchema),
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: Type.Optional(
      Type.Integer({ description: 'This field gives the total number of pages in the file.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1AnnotateFileResponse',
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export type GoogleCloudVisionV1p2beta1AnnotateFileResponse = Static<
  typeof GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p2beta1GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1GcsDestination',
    description: 'The Google Cloud Storage location where the output will be written to.',
  },
)

export type GoogleCloudVisionV1p2beta1GcsDestination = Static<
  typeof GoogleCloudVisionV1p2beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p2beta1OutputConfigSchema = Type.Object(
  {
    batchSize: Type.Optional(
      Type.Integer({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: Type.Optional(GoogleCloudVisionV1p2beta1GcsDestinationSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1OutputConfig',
    description: 'The desired output location and metadata.',
  },
)

export type GoogleCloudVisionV1p2beta1OutputConfig = Static<
  typeof GoogleCloudVisionV1p2beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema = Type.Object(
  { outputConfig: Type.Optional(GoogleCloudVisionV1p2beta1OutputConfigSchema) },
  {
    ref: 'GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse',
    description: 'The response for a single offline file annotation request.',
  },
)

export type GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse = Static<
  typeof GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse',
    description: 'Response to an async batch file annotation request.',
  },
)

export type GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse = Static<
  typeof GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p2beta1OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was received.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Current state of the batch operation.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p2beta1OperationMetadata',
    description: 'Contains metadata for the BatchAnnotateImages operation.',
  },
)

export type GoogleCloudVisionV1p2beta1OperationMetadata = Static<
  typeof GoogleCloudVisionV1p2beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p3beta1GcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1GcsSource',
    description: 'The Google Cloud Storage location where the input will be read from.',
  },
)

export type GoogleCloudVisionV1p3beta1GcsSource = Static<
  typeof GoogleCloudVisionV1p3beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p3beta1InputConfigSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: Type.Optional(GoogleCloudVisionV1p3beta1GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1InputConfig',
    description: 'The desired input location and metadata.',
  },
)

export type GoogleCloudVisionV1p3beta1InputConfig = Static<
  typeof GoogleCloudVisionV1p3beta1InputConfigSchema
>

export const GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema = Type.Object(
  {
    pageNumber: Type.Optional(
      Type.Integer({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'The URI of the file used to produce the image.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ImageAnnotationContext',
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export type GoogleCloudVisionV1p3beta1ImageAnnotationContext = Static<
  typeof GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p3beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVisionV1p3beta1NormalizedVertex = Static<
  typeof GoogleCloudVisionV1p3beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p3beta1VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Integer({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudVisionV1p3beta1Vertex = Static<typeof GoogleCloudVisionV1p3beta1VertexSchema>

export const GoogleCloudVisionV1p3beta1BoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1BoundingPoly',
    description: 'A bounding polygon for the detected image annotation.',
  },
)

export type GoogleCloudVisionV1p3beta1BoundingPoly = Static<
  typeof GoogleCloudVisionV1p3beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p3beta1CropHintSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
    ),
    importanceFraction: Type.Optional(
      Type.Number({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1CropHint',
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  },
)

export type GoogleCloudVisionV1p3beta1CropHint = Static<
  typeof GoogleCloudVisionV1p3beta1CropHintSchema
>

export const GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema = Type.Object(
  {
    cropHints: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1CropHintSchema, { description: 'Crop hint results.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1CropHintsAnnotation',
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  },
)

export type GoogleCloudVisionV1p3beta1CropHintsAnnotation = Static<
  typeof GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1PositionSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
    z: Type.Optional(Type.Number({ description: 'Z coordinate (or depth).' })),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1Position',
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudVisionV1p3beta1Position = Static<
  typeof GoogleCloudVisionV1p3beta1PositionSchema
>

export const GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema = Type.Object(
  {
    position: Type.Optional(GoogleCloudVisionV1p3beta1PositionSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_LANDMARK'),
          Type.Literal('LEFT_EYE'),
          Type.Literal('RIGHT_EYE'),
          Type.Literal('LEFT_OF_LEFT_EYEBROW'),
          Type.Literal('RIGHT_OF_LEFT_EYEBROW'),
          Type.Literal('LEFT_OF_RIGHT_EYEBROW'),
          Type.Literal('RIGHT_OF_RIGHT_EYEBROW'),
          Type.Literal('MIDPOINT_BETWEEN_EYES'),
          Type.Literal('NOSE_TIP'),
          Type.Literal('UPPER_LIP'),
          Type.Literal('LOWER_LIP'),
          Type.Literal('MOUTH_LEFT'),
          Type.Literal('MOUTH_RIGHT'),
          Type.Literal('MOUTH_CENTER'),
          Type.Literal('NOSE_BOTTOM_RIGHT'),
          Type.Literal('NOSE_BOTTOM_LEFT'),
          Type.Literal('NOSE_BOTTOM_CENTER'),
          Type.Literal('LEFT_EYE_TOP_BOUNDARY'),
          Type.Literal('LEFT_EYE_RIGHT_CORNER'),
          Type.Literal('LEFT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('LEFT_EYE_LEFT_CORNER'),
          Type.Literal('RIGHT_EYE_TOP_BOUNDARY'),
          Type.Literal('RIGHT_EYE_RIGHT_CORNER'),
          Type.Literal('RIGHT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('RIGHT_EYE_LEFT_CORNER'),
          Type.Literal('LEFT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('RIGHT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('LEFT_EAR_TRAGION'),
          Type.Literal('RIGHT_EAR_TRAGION'),
          Type.Literal('LEFT_EYE_PUPIL'),
          Type.Literal('RIGHT_EYE_PUPIL'),
          Type.Literal('FOREHEAD_GLABELLA'),
          Type.Literal('CHIN_GNATHION'),
          Type.Literal('CHIN_LEFT_GONION'),
          Type.Literal('CHIN_RIGHT_GONION'),
          Type.Literal('LEFT_CHEEK_CENTER'),
          Type.Literal('RIGHT_CHEEK_CENTER'),
        ],
        { description: 'Face landmark type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1FaceAnnotationLandmark',
    description: 'A face-specific landmark (for example, a face feature).',
  },
)

export type GoogleCloudVisionV1p3beta1FaceAnnotationLandmark = Static<
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p3beta1FaceAnnotationSchema = Type.Object(
  {
    angerLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Anger likelihood.' },
      ),
    ),
    blurredLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Blurred likelihood.' },
      ),
    ),
    boundingPoly: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    detectionConfidence: Type.Optional(
      Type.Number({ description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    headwearLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Headwear likelihood.' },
      ),
    ),
    joyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Joy likelihood.' },
      ),
    ),
    landmarkingConfidence: Type.Optional(
      Type.Number({ description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema, {
        description: 'Detected face landmarks.',
      }),
    ),
    panAngle: Type.Optional(
      Type.Number({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    rollAngle: Type.Optional(
      Type.Number({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Sorrow likelihood.' },
      ),
    ),
    surpriseLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Surprise likelihood.' },
      ),
    ),
    tiltAngle: Type.Optional(
      Type.Number({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Under-exposed likelihood.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1FaceAnnotation',
    description: 'A face annotation object contains the results of face detection.',
  },
)

export type GoogleCloudVisionV1p3beta1FaceAnnotation = Static<
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema = Type.Object(
  {
    isPrefix: Type.Optional(Type.Boolean({ description: 'True if break prepends the element.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('SPACE'),
          Type.Literal('SURE_SPACE'),
          Type.Literal('EOL_SURE_SPACE'),
          Type.Literal('HYPHEN'),
          Type.Literal('LINE_BREAK'),
        ],
        { description: 'Detected break type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak',
    description: 'Detected start or end of a structural component.',
  },
)

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak = Static<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage',
    description: 'Detected language for a structural component.',
  },
)

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage = Static<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema = Type.Object(
  {
    detectedBreak: Type.Optional(GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1TextAnnotationTextProperty',
    description: 'Additional information detected on the structural component.',
  },
)

export type GoogleCloudVisionV1p3beta1TextAnnotationTextProperty = Static<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p3beta1SymbolSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
    text: Type.Optional(
      Type.String({ description: 'The actual UTF-8 representation of the symbol.' }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p3beta1Symbol', description: 'A single symbol representation.' },
)

export type GoogleCloudVisionV1p3beta1Symbol = Static<typeof GoogleCloudVisionV1p3beta1SymbolSchema>

export const GoogleCloudVisionV1p3beta1WordSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
    symbols: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p3beta1Word', description: 'A word representation.' },
)

export type GoogleCloudVisionV1p3beta1Word = Static<typeof GoogleCloudVisionV1p3beta1WordSchema>

export const GoogleCloudVisionV1p3beta1ParagraphSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
    words: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WordSchema, {
        description: 'List of all words in this paragraph.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1Paragraph',
    description: 'Structural unit of text representing a number of words in certain order.',
  },
)

export type GoogleCloudVisionV1p3beta1Paragraph = Static<
  typeof GoogleCloudVisionV1p3beta1ParagraphSchema
>

export const GoogleCloudVisionV1p3beta1BlockSchema = Type.Object(
  {
    blockType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('TEXT'),
          Type.Literal('TABLE'),
          Type.Literal('PICTURE'),
          Type.Literal('RULER'),
          Type.Literal('BARCODE'),
        ],
        { description: 'Detected block type (text, image etc) for this block.' },
      ),
    ),
    boundingBox: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
    ),
    paragraphs: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
  },
  { ref: 'GoogleCloudVisionV1p3beta1Block', description: 'Logical element on the page.' },
)

export type GoogleCloudVisionV1p3beta1Block = Static<typeof GoogleCloudVisionV1p3beta1BlockSchema>

export const GoogleCloudVisionV1p3beta1PageSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1BlockSchema, {
        description: 'List of blocks of text, images etc on this page.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
    ),
    height: Type.Optional(
      Type.Integer({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema),
    width: Type.Optional(
      Type.Integer({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p3beta1Page', description: 'Detected page from OCR.' },
)

export type GoogleCloudVisionV1p3beta1Page = Static<typeof GoogleCloudVisionV1p3beta1PageSchema>

export const GoogleCloudVisionV1p3beta1TextAnnotationSchema = Type.Object(
  {
    pages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1PageSchema, {
        description: 'List of pages detected by OCR.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1TextAnnotation',
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export type GoogleCloudVisionV1p3beta1TextAnnotation = Static<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ColorInfoSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    pixelFraction: Type.Optional(
      Type.Number({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ColorInfo',
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export type GoogleCloudVisionV1p3beta1ColorInfo = Static<
  typeof GoogleCloudVisionV1p3beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1DominantColorsAnnotation',
    description: 'Set of dominant colors and their corresponding scores.',
  },
)

export type GoogleCloudVisionV1p3beta1DominantColorsAnnotation = Static<
  typeof GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ImagePropertiesSchema = Type.Object(
  { dominantColors: Type.Optional(GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema) },
  {
    ref: 'GoogleCloudVisionV1p3beta1ImageProperties',
    description: 'Stores image properties, such as dominant colors.',
  },
)

export type GoogleCloudVisionV1p3beta1ImageProperties = Static<
  typeof GoogleCloudVisionV1p3beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p3beta1LocationInfoSchema = Type.Object(
  { latLng: Type.Optional(LatLngSchema) },
  {
    ref: 'GoogleCloudVisionV1p3beta1LocationInfo',
    description: 'Detected entity location information.',
  },
)

export type GoogleCloudVisionV1p3beta1LocationInfo = Static<
  typeof GoogleCloudVisionV1p3beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p3beta1PropertySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the property.' })),
    uint64Value: Type.Optional(Type.String({ description: 'Value of numeric properties.' })),
    value: Type.Optional(Type.String({ description: 'Value of the property.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1Property',
    description: 'A `Property` consists of a user-supplied name/value pair.',
  },
)

export type GoogleCloudVisionV1p3beta1Property = Static<
  typeof GoogleCloudVisionV1p3beta1PropertySchema
>

export const GoogleCloudVisionV1p3beta1EntityAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Entity textual description, expressed in its `locale` language.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: Type.Optional(
      Type.Number({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1EntityAnnotation',
    description: 'Set of detected entity features.',
  },
)

export type GoogleCloudVisionV1p3beta1EntityAnnotation = Static<
  typeof GoogleCloudVisionV1p3beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation',
    description: 'Set of detected objects with bounding boxes.',
  },
)

export type GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation = Static<
  typeof GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation',
    description: 'Prediction for what the object in the bounding box is.',
  },
)

export type GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation = Static<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ProductKeyValueSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ProductKeyValue',
    description: 'A product label represented as a key-value pair.',
  },
)

export type GoogleCloudVisionV1p3beta1ProductKeyValue = Static<
  typeof GoogleCloudVisionV1p3beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p3beta1ProductSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: Type.Optional(
      Type.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1ProductKeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p3beta1Product', description: 'A Product contains ReferenceImages.' },
)

export type GoogleCloudVisionV1p3beta1Product = Static<
  typeof GoogleCloudVisionV1p3beta1ProductSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema = Type.Object(
  {
    image: Type.Optional(
      Type.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: Type.Optional(GoogleCloudVisionV1p3beta1ProductSchema),
    score: Type.Optional(
      Type.Number({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsResult',
    description: 'Information about a product.',
  },
)

export type GoogleCloudVisionV1p3beta1ProductSearchResultsResult = Static<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p3beta1BoundingPolySchema),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult',
    description: 'Information about the products similar to a single product in a query image.',
  },
)

export type GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult = Static<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsSchema = Type.Object(
  {
    indexTime: Type.Optional(
      Type.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ProductSearchResults',
    description: 'Results for a product search request.',
  },
)

export type GoogleCloudVisionV1p3beta1ProductSearchResults = Static<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema = Type.Object(
  {
    adult: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        },
      ),
    ),
    medical: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood that this is a medical image.' },
      ),
    ),
    racy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        },
      ),
    ),
    spoof: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        },
      ),
    ),
    violence: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1SafeSearchAnnotation',
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export type GoogleCloudVisionV1p3beta1SafeSearchAnnotation = Static<
  typeof GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Label for extra metadata.' })),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebLabel',
    description: 'Label to provide extra metadata for the web detection.',
  },
)

export type GoogleCloudVisionV1p3beta1WebDetectionWebLabel = Static<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the image.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result image URL.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebImage',
    description: 'Metadata for online images.',
  },
)

export type GoogleCloudVisionV1p3beta1WebDetectionWebImage = Static<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema = Type.Object(
  {
    fullMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: Type.Optional(
      Type.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the web page.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result web page URL.' })),
  },
  { ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebPage', description: 'Metadata for web pages.' },
)

export type GoogleCloudVisionV1p3beta1WebDetectionWebPage = Static<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: Type.Optional(Type.String({ description: 'Opaque entity ID.' })),
    score: Type.Optional(
      Type.Number({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebEntity',
    description: 'Entity deduced from similar images on the Internet.',
  },
)

export type GoogleCloudVisionV1p3beta1WebDetectionWebEntity = Static<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionSchema = Type.Object(
  {
    bestGuessLabels: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema, {
        description: 'The visually similar image results.',
      }),
    ),
    webEntities: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1WebDetection',
    description: 'Relevant information for the image from the Internet.',
  },
)

export type GoogleCloudVisionV1p3beta1WebDetection = Static<
  typeof GoogleCloudVisionV1p3beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema = Type.Object(
  {
    context: Type.Optional(GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema),
    cropHintsAnnotation: Type.Optional(GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema),
    error: Type.Optional(StatusSchema),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: Type.Optional(GoogleCloudVisionV1p3beta1TextAnnotationSchema),
    imagePropertiesAnnotation: Type.Optional(GoogleCloudVisionV1p3beta1ImagePropertiesSchema),
    labelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: Type.Optional(GoogleCloudVisionV1p3beta1ProductSearchResultsSchema),
    safeSearchAnnotation: Type.Optional(GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: Type.Optional(GoogleCloudVisionV1p3beta1WebDetectionSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1AnnotateImageResponse',
    description: 'Response to an image annotation request.',
  },
)

export type GoogleCloudVisionV1p3beta1AnnotateImageResponse = Static<
  typeof GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    inputConfig: Type.Optional(GoogleCloudVisionV1p3beta1InputConfigSchema),
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: Type.Optional(
      Type.Integer({ description: 'This field gives the total number of pages in the file.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1AnnotateFileResponse',
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export type GoogleCloudVisionV1p3beta1AnnotateFileResponse = Static<
  typeof GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p3beta1GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1GcsDestination',
    description: 'The Google Cloud Storage location where the output will be written to.',
  },
)

export type GoogleCloudVisionV1p3beta1GcsDestination = Static<
  typeof GoogleCloudVisionV1p3beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p3beta1OutputConfigSchema = Type.Object(
  {
    batchSize: Type.Optional(
      Type.Integer({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: Type.Optional(GoogleCloudVisionV1p3beta1GcsDestinationSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1OutputConfig',
    description: 'The desired output location and metadata.',
  },
)

export type GoogleCloudVisionV1p3beta1OutputConfig = Static<
  typeof GoogleCloudVisionV1p3beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema = Type.Object(
  { outputConfig: Type.Optional(GoogleCloudVisionV1p3beta1OutputConfigSchema) },
  {
    ref: 'GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse',
    description: 'The response for a single offline file annotation request.',
  },
)

export type GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse = Static<
  typeof GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse',
    description: 'Response to an async batch file annotation request.',
  },
)

export type GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse = Static<
  typeof GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PROCESSING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The current state of the batch operation.' },
      ),
    ),
    submitTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was submitted to the server.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1BatchOperationMetadata',
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVisionV1p3beta1BatchOperationMetadata = Static<
  typeof GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema
>

export const GoogleCloudVisionV1p3beta1ReferenceImageSchema = Type.Object(
  {
    boundingPolys: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1BoundingPolySchema, {
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ReferenceImage',
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  },
)

export type GoogleCloudVisionV1p3beta1ReferenceImage = Static<
  typeof GoogleCloudVisionV1p3beta1ReferenceImageSchema
>

export const GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema = Type.Object(
  {
    referenceImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p3beta1ReferenceImageSchema, {
        description: 'The list of reference_images that are imported successfully.',
      }),
    ),
    statuses: Type.Optional(
      Type.Array(StatusSchema, {
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1ImportProductSetsResponse',
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  },
)

export type GoogleCloudVisionV1p3beta1ImportProductSetsResponse = Static<
  typeof GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema
>

export const GoogleCloudVisionV1p3beta1OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was received.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Current state of the batch operation.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p3beta1OperationMetadata',
    description: 'Contains metadata for the BatchAnnotateImages operation.',
  },
)

export type GoogleCloudVisionV1p3beta1OperationMetadata = Static<
  typeof GoogleCloudVisionV1p3beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p4beta1GcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1GcsSource',
    description: 'The Google Cloud Storage location where the input will be read from.',
  },
)

export type GoogleCloudVisionV1p4beta1GcsSource = Static<
  typeof GoogleCloudVisionV1p4beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p4beta1InputConfigSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      }),
    ),
    gcsSource: Type.Optional(GoogleCloudVisionV1p4beta1GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1InputConfig',
    description: 'The desired input location and metadata.',
  },
)

export type GoogleCloudVisionV1p4beta1InputConfig = Static<
  typeof GoogleCloudVisionV1p4beta1InputConfigSchema
>

export const GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema = Type.Object(
  {
    pageNumber: Type.Optional(
      Type.Integer({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'The URI of the file used to produce the image.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ImageAnnotationContext',
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  },
)

export type GoogleCloudVisionV1p4beta1ImageAnnotationContext = Static<
  typeof GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p4beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVisionV1p4beta1NormalizedVertex = Static<
  typeof GoogleCloudVisionV1p4beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p4beta1VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Integer({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudVisionV1p4beta1Vertex = Static<typeof GoogleCloudVisionV1p4beta1VertexSchema>

export const GoogleCloudVisionV1p4beta1BoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1BoundingPoly',
    description: 'A bounding polygon for the detected image annotation.',
  },
)

export type GoogleCloudVisionV1p4beta1BoundingPoly = Static<
  typeof GoogleCloudVisionV1p4beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p4beta1CropHintSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
    ),
    importanceFraction: Type.Optional(
      Type.Number({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1CropHint',
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  },
)

export type GoogleCloudVisionV1p4beta1CropHint = Static<
  typeof GoogleCloudVisionV1p4beta1CropHintSchema
>

export const GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema = Type.Object(
  {
    cropHints: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1CropHintSchema, { description: 'Crop hint results.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1CropHintsAnnotation',
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  },
)

export type GoogleCloudVisionV1p4beta1CropHintsAnnotation = Static<
  typeof GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1PositionSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
    z: Type.Optional(Type.Number({ description: 'Z coordinate (or depth).' })),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1Position',
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudVisionV1p4beta1Position = Static<
  typeof GoogleCloudVisionV1p4beta1PositionSchema
>

export const GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema = Type.Object(
  {
    position: Type.Optional(GoogleCloudVisionV1p4beta1PositionSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_LANDMARK'),
          Type.Literal('LEFT_EYE'),
          Type.Literal('RIGHT_EYE'),
          Type.Literal('LEFT_OF_LEFT_EYEBROW'),
          Type.Literal('RIGHT_OF_LEFT_EYEBROW'),
          Type.Literal('LEFT_OF_RIGHT_EYEBROW'),
          Type.Literal('RIGHT_OF_RIGHT_EYEBROW'),
          Type.Literal('MIDPOINT_BETWEEN_EYES'),
          Type.Literal('NOSE_TIP'),
          Type.Literal('UPPER_LIP'),
          Type.Literal('LOWER_LIP'),
          Type.Literal('MOUTH_LEFT'),
          Type.Literal('MOUTH_RIGHT'),
          Type.Literal('MOUTH_CENTER'),
          Type.Literal('NOSE_BOTTOM_RIGHT'),
          Type.Literal('NOSE_BOTTOM_LEFT'),
          Type.Literal('NOSE_BOTTOM_CENTER'),
          Type.Literal('LEFT_EYE_TOP_BOUNDARY'),
          Type.Literal('LEFT_EYE_RIGHT_CORNER'),
          Type.Literal('LEFT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('LEFT_EYE_LEFT_CORNER'),
          Type.Literal('RIGHT_EYE_TOP_BOUNDARY'),
          Type.Literal('RIGHT_EYE_RIGHT_CORNER'),
          Type.Literal('RIGHT_EYE_BOTTOM_BOUNDARY'),
          Type.Literal('RIGHT_EYE_LEFT_CORNER'),
          Type.Literal('LEFT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('RIGHT_EYEBROW_UPPER_MIDPOINT'),
          Type.Literal('LEFT_EAR_TRAGION'),
          Type.Literal('RIGHT_EAR_TRAGION'),
          Type.Literal('LEFT_EYE_PUPIL'),
          Type.Literal('RIGHT_EYE_PUPIL'),
          Type.Literal('FOREHEAD_GLABELLA'),
          Type.Literal('CHIN_GNATHION'),
          Type.Literal('CHIN_LEFT_GONION'),
          Type.Literal('CHIN_RIGHT_GONION'),
          Type.Literal('LEFT_CHEEK_CENTER'),
          Type.Literal('RIGHT_CHEEK_CENTER'),
        ],
        { description: 'Face landmark type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1FaceAnnotationLandmark',
    description: 'A face-specific landmark (for example, a face feature).',
  },
)

export type GoogleCloudVisionV1p4beta1FaceAnnotationLandmark = Static<
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p4beta1CelebritySchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: "The Celebrity's description." })),
    displayName: Type.Optional(Type.String({ description: "The Celebrity's display name." })),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the preloaded Celebrity. Has the format `builtin/{mid}`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1Celebrity',
    description: 'A Celebrity is a group of Faces with an identity.',
  },
)

export type GoogleCloudVisionV1p4beta1Celebrity = Static<
  typeof GoogleCloudVisionV1p4beta1CelebritySchema
>

export const GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema = Type.Object(
  {
    celebrity: Type.Optional(GoogleCloudVisionV1p4beta1CelebritySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Recognition confidence. Range [0, 1].' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1FaceRecognitionResult',
    description: "Information about a face's identity.",
  },
)

export type GoogleCloudVisionV1p4beta1FaceRecognitionResult = Static<
  typeof GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema
>

export const GoogleCloudVisionV1p4beta1FaceAnnotationSchema = Type.Object(
  {
    angerLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Anger likelihood.' },
      ),
    ),
    blurredLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Blurred likelihood.' },
      ),
    ),
    boundingPoly: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    detectionConfidence: Type.Optional(
      Type.Number({ description: 'Detection confidence. Range [0, 1].' }),
    ),
    fdBoundingPoly: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    headwearLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Headwear likelihood.' },
      ),
    ),
    joyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Joy likelihood.' },
      ),
    ),
    landmarkingConfidence: Type.Optional(
      Type.Number({ description: 'Face landmarking confidence. Range [0, 1].' }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema, {
        description: 'Detected face landmarks.',
      }),
    ),
    panAngle: Type.Optional(
      Type.Number({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      }),
    ),
    recognitionResult: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema, {
        description:
          'Additional recognition information. Only computed if image_context.face_recognition_params is provided, **and** a match is found to a Celebrity in the input CelebritySet. This field is sorted in order of decreasing confidence values.',
      }),
    ),
    rollAngle: Type.Optional(
      Type.Number({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      }),
    ),
    sorrowLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Sorrow likelihood.' },
      ),
    ),
    surpriseLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Surprise likelihood.' },
      ),
    ),
    tiltAngle: Type.Optional(
      Type.Number({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      }),
    ),
    underExposedLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Under-exposed likelihood.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1FaceAnnotation',
    description: 'A face annotation object contains the results of face detection.',
  },
)

export type GoogleCloudVisionV1p4beta1FaceAnnotation = Static<
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema = Type.Object(
  {
    isPrefix: Type.Optional(Type.Boolean({ description: 'True if break prepends the element.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('SPACE'),
          Type.Literal('SURE_SPACE'),
          Type.Literal('EOL_SURE_SPACE'),
          Type.Literal('HYPHEN'),
          Type.Literal('LINE_BREAK'),
        ],
        { description: 'Detected break type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak',
    description: 'Detected start or end of a structural component.',
  },
)

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak = Static<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of detected language. Range [0, 1].' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage',
    description: 'Detected language for a structural component.',
  },
)

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage = Static<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema = Type.Object(
  {
    detectedBreak: Type.Optional(GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1TextAnnotationTextProperty',
    description: 'Additional information detected on the structural component.',
  },
)

export type GoogleCloudVisionV1p4beta1TextAnnotationTextProperty = Static<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p4beta1SymbolSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
    text: Type.Optional(
      Type.String({ description: 'The actual UTF-8 representation of the symbol.' }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p4beta1Symbol', description: 'A single symbol representation.' },
)

export type GoogleCloudVisionV1p4beta1Symbol = Static<typeof GoogleCloudVisionV1p4beta1SymbolSchema>

export const GoogleCloudVisionV1p4beta1WordSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
    symbols: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1SymbolSchema, {
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p4beta1Word', description: 'A word representation.' },
)

export type GoogleCloudVisionV1p4beta1Word = Static<typeof GoogleCloudVisionV1p4beta1WordSchema>

export const GoogleCloudVisionV1p4beta1ParagraphSchema = Type.Object(
  {
    boundingBox: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description: 'Confidence of the OCR results for the paragraph. Range [0, 1].',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
    words: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WordSchema, {
        description: 'List of all words in this paragraph.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1Paragraph',
    description: 'Structural unit of text representing a number of words in certain order.',
  },
)

export type GoogleCloudVisionV1p4beta1Paragraph = Static<
  typeof GoogleCloudVisionV1p4beta1ParagraphSchema
>

export const GoogleCloudVisionV1p4beta1BlockSchema = Type.Object(
  {
    blockType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('TEXT'),
          Type.Literal('TABLE'),
          Type.Literal('PICTURE'),
          Type.Literal('RULER'),
          Type.Literal('BARCODE'),
        ],
        { description: 'Detected block type (text, image etc) for this block.' },
      ),
    ),
    boundingBox: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
    ),
    paragraphs: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1ParagraphSchema, {
        description: 'List of paragraphs in this block (if this blocks is of type text).',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
  },
  { ref: 'GoogleCloudVisionV1p4beta1Block', description: 'Logical element on the page.' },
)

export type GoogleCloudVisionV1p4beta1Block = Static<typeof GoogleCloudVisionV1p4beta1BlockSchema>

export const GoogleCloudVisionV1p4beta1PageSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1BlockSchema, {
        description: 'List of blocks of text, images etc on this page.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
    ),
    height: Type.Optional(
      Type.Integer({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
    property: Type.Optional(GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema),
    width: Type.Optional(
      Type.Integer({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p4beta1Page', description: 'Detected page from OCR.' },
)

export type GoogleCloudVisionV1p4beta1Page = Static<typeof GoogleCloudVisionV1p4beta1PageSchema>

export const GoogleCloudVisionV1p4beta1TextAnnotationSchema = Type.Object(
  {
    pages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1PageSchema, {
        description: 'List of pages detected by OCR.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'UTF-8 text detected on the pages.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1TextAnnotation',
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  },
)

export type GoogleCloudVisionV1p4beta1TextAnnotation = Static<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ColorInfoSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    pixelFraction: Type.Optional(
      Type.Number({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ColorInfo',
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  },
)

export type GoogleCloudVisionV1p4beta1ColorInfo = Static<
  typeof GoogleCloudVisionV1p4beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1ColorInfoSchema, {
        description: 'RGB color values with their score and pixel fraction.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1DominantColorsAnnotation',
    description: 'Set of dominant colors and their corresponding scores.',
  },
)

export type GoogleCloudVisionV1p4beta1DominantColorsAnnotation = Static<
  typeof GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ImagePropertiesSchema = Type.Object(
  { dominantColors: Type.Optional(GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema) },
  {
    ref: 'GoogleCloudVisionV1p4beta1ImageProperties',
    description: 'Stores image properties, such as dominant colors.',
  },
)

export type GoogleCloudVisionV1p4beta1ImageProperties = Static<
  typeof GoogleCloudVisionV1p4beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p4beta1LocationInfoSchema = Type.Object(
  { latLng: Type.Optional(LatLngSchema) },
  {
    ref: 'GoogleCloudVisionV1p4beta1LocationInfo',
    description: 'Detected entity location information.',
  },
)

export type GoogleCloudVisionV1p4beta1LocationInfo = Static<
  typeof GoogleCloudVisionV1p4beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p4beta1PropertySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the property.' })),
    uint64Value: Type.Optional(Type.String({ description: 'Value of numeric properties.' })),
    value: Type.Optional(Type.String({ description: 'Value of the property.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1Property',
    description: 'A `Property` consists of a user-supplied name/value pair.',
  },
)

export type GoogleCloudVisionV1p4beta1Property = Static<
  typeof GoogleCloudVisionV1p4beta1PropertySchema
>

export const GoogleCloudVisionV1p4beta1EntityAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Entity textual description, expressed in its `locale` language.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      }),
    ),
    locations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1LocationInfoSchema, {
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      }),
    ),
    mid: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    properties: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1PropertySchema, {
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Overall score of the result. Range [0, 1].' }),
    ),
    topicality: Type.Optional(
      Type.Number({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1EntityAnnotation',
    description: 'Set of detected entity features.',
  },
)

export type GoogleCloudVisionV1p4beta1EntityAnnotation = Static<
  typeof GoogleCloudVisionV1p4beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation',
    description: 'Set of detected objects with bounding boxes.',
  },
)

export type GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation = Static<
  typeof GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    mid: Type.Optional(
      Type.String({ description: 'Object ID that should align with EntityAnnotation mid.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Object name, expressed in its `language_code` language.' }),
    ),
    score: Type.Optional(Type.Number({ description: 'Score of the result. Range [0, 1].' })),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation',
    description: 'Prediction for what the object in the bounding box is.',
  },
)

export type GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation = Static<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ProductKeyValueSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ProductKeyValue',
    description: 'A product label represented as a key-value pair.',
  },
)

export type GoogleCloudVisionV1p4beta1ProductKeyValue = Static<
  typeof GoogleCloudVisionV1p4beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p4beta1ProductSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      }),
    ),
    productCategory: Type.Optional(
      Type.String({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      }),
    ),
    productLabels: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1ProductKeyValueSchema, {
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      }),
    ),
  },
  { ref: 'GoogleCloudVisionV1p4beta1Product', description: 'A Product contains ReferenceImages.' },
)

export type GoogleCloudVisionV1p4beta1Product = Static<
  typeof GoogleCloudVisionV1p4beta1ProductSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema = Type.Object(
  {
    image: Type.Optional(
      Type.String({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      }),
    ),
    product: Type.Optional(GoogleCloudVisionV1p4beta1ProductSchema),
    score: Type.Optional(
      Type.Number({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsResult',
    description: 'Information about a product.',
  },
)

export type GoogleCloudVisionV1p4beta1ProductSearchResultsResult = Static<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudVisionV1p4beta1BoundingPolySchema),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema, {
        description: 'List of generic predictions for the object in the bounding box.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult',
    description: 'Information about the products similar to a single product in a query image.',
  },
)

export type GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult = Static<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsSchema = Type.Object(
  {
    indexTime: Type.Optional(
      Type.String({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      }),
    ),
    productGroupedResults: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema, {
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema, {
        description: 'List of results, one for each product match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ProductSearchResults',
    description: 'Results for a product search request.',
  },
)

export type GoogleCloudVisionV1p4beta1ProductSearchResults = Static<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema = Type.Object(
  {
    adult: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
        },
      ),
    ),
    medical: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood that this is a medical image.' },
      ),
    ),
    racy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
        },
      ),
    ),
    spoof: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
        },
      ),
    ),
    violence: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1SafeSearchAnnotation',
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  },
)

export type GoogleCloudVisionV1p4beta1SafeSearchAnnotation = Static<
  typeof GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Label for extra metadata.' })),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebLabel',
    description: 'Label to provide extra metadata for the web detection.',
  },
)

export type GoogleCloudVisionV1p4beta1WebDetectionWebLabel = Static<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the image.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result image URL.' })),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebImage',
    description: 'Metadata for online images.',
  },
)

export type GoogleCloudVisionV1p4beta1WebDetectionWebImage = Static<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema = Type.Object(
  {
    fullMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      }),
    ),
    pageTitle: Type.Optional(
      Type.String({ description: 'Title for the web page, may contain HTML markups.' }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: '(Deprecated) Overall relevancy score for the web page.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The result web page URL.' })),
  },
  { ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebPage', description: 'Metadata for web pages.' },
)

export type GoogleCloudVisionV1p4beta1WebDetectionWebPage = Static<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Canonical description of the entity, in English.' }),
    ),
    entityId: Type.Optional(Type.String({ description: 'Opaque entity ID.' })),
    score: Type.Optional(
      Type.Number({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebEntity',
    description: 'Entity deduced from similar images on the Internet.',
  },
)

export type GoogleCloudVisionV1p4beta1WebDetectionWebEntity = Static<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionSchema = Type.Object(
  {
    bestGuessLabels: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema, {
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      }),
    ),
    fullMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      }),
    ),
    pagesWithMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema, {
        description: 'Web pages containing the matching images from the Internet.',
      }),
    ),
    partialMatchingImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      }),
    ),
    visuallySimilarImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema, {
        description: 'The visually similar image results.',
      }),
    ),
    webEntities: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema, {
        description: 'Deduced entities from similar images on the Internet.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1WebDetection',
    description: 'Relevant information for the image from the Internet.',
  },
)

export type GoogleCloudVisionV1p4beta1WebDetection = Static<
  typeof GoogleCloudVisionV1p4beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema = Type.Object(
  {
    context: Type.Optional(GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema),
    cropHintsAnnotation: Type.Optional(GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema),
    error: Type.Optional(StatusSchema),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1FaceAnnotationSchema, {
        description: 'If present, face detection has completed successfully.',
      }),
    ),
    fullTextAnnotation: Type.Optional(GoogleCloudVisionV1p4beta1TextAnnotationSchema),
    imagePropertiesAnnotation: Type.Optional(GoogleCloudVisionV1p4beta1ImagePropertiesSchema),
    labelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema, {
        description: 'If present, label detection has completed successfully.',
      }),
    ),
    landmarkAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema, {
        description: 'If present, landmark detection has completed successfully.',
      }),
    ),
    localizedObjectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema, {
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      }),
    ),
    logoAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema, {
        description: 'If present, logo detection has completed successfully.',
      }),
    ),
    productSearchResults: Type.Optional(GoogleCloudVisionV1p4beta1ProductSearchResultsSchema),
    safeSearchAnnotation: Type.Optional(GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema, {
        description: 'If present, text (OCR) detection has completed successfully.',
      }),
    ),
    webDetection: Type.Optional(GoogleCloudVisionV1p4beta1WebDetectionSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1AnnotateImageResponse',
    description: 'Response to an image annotation request.',
  },
)

export type GoogleCloudVisionV1p4beta1AnnotateImageResponse = Static<
  typeof GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    inputConfig: Type.Optional(GoogleCloudVisionV1p4beta1InputConfigSchema),
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema, {
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      }),
    ),
    totalPages: Type.Optional(
      Type.Integer({ description: 'This field gives the total number of pages in the file.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1AnnotateFileResponse',
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  },
)

export type GoogleCloudVisionV1p4beta1AnnotateFileResponse = Static<
  typeof GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p4beta1GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1GcsDestination',
    description: 'The Google Cloud Storage location where the output will be written to.',
  },
)

export type GoogleCloudVisionV1p4beta1GcsDestination = Static<
  typeof GoogleCloudVisionV1p4beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p4beta1OutputConfigSchema = Type.Object(
  {
    batchSize: Type.Optional(
      Type.Integer({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      }),
    ),
    gcsDestination: Type.Optional(GoogleCloudVisionV1p4beta1GcsDestinationSchema),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1OutputConfig',
    description: 'The desired output location and metadata.',
  },
)

export type GoogleCloudVisionV1p4beta1OutputConfig = Static<
  typeof GoogleCloudVisionV1p4beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema = Type.Object(
  { outputConfig: Type.Optional(GoogleCloudVisionV1p4beta1OutputConfigSchema) },
  {
    ref: 'GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse',
    description: 'The response for a single offline file annotation request.',
  },
)

export type GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse = Static<
  typeof GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse',
    description: 'Response to an async batch file annotation request.',
  },
)

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse = Static<
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema = Type.Object(
  { outputConfig: Type.Optional(GoogleCloudVisionV1p4beta1OutputConfigSchema) },
  {
    ref: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse',
    description: 'Response to an async batch image annotation request.',
  },
)

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse = Static<
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema
>

export const GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema, {
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse',
    description: 'A list of file annotation responses.',
  },
)

export type GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse = Static<
  typeof GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PROCESSING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The current state of the batch operation.' },
      ),
    ),
    submitTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was submitted to the server.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1BatchOperationMetadata',
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVisionV1p4beta1BatchOperationMetadata = Static<
  typeof GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema
>

export const GoogleCloudVisionV1p4beta1ReferenceImageSchema = Type.Object(
  {
    boundingPolys: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1BoundingPolySchema, {
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ReferenceImage',
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  },
)

export type GoogleCloudVisionV1p4beta1ReferenceImage = Static<
  typeof GoogleCloudVisionV1p4beta1ReferenceImageSchema
>

export const GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema = Type.Object(
  {
    referenceImages: Type.Optional(
      Type.Array(GoogleCloudVisionV1p4beta1ReferenceImageSchema, {
        description: 'The list of reference_images that are imported successfully.',
      }),
    ),
    statuses: Type.Optional(
      Type.Array(StatusSchema, {
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1ImportProductSetsResponse',
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  },
)

export type GoogleCloudVisionV1p4beta1ImportProductSetsResponse = Static<
  typeof GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema
>

export const GoogleCloudVisionV1p4beta1OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was received.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Current state of the batch operation.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudVisionV1p4beta1OperationMetadata',
    description: 'Contains metadata for the BatchAnnotateImages operation.',
  },
)

export type GoogleCloudVisionV1p4beta1OperationMetadata = Static<
  typeof GoogleCloudVisionV1p4beta1OperationMetadataSchema
>

export const ReferenceImageSchema = Type.Object(
  {
    boundingPolys: Type.Optional(
      Type.Array(BoundingPolySchema, {
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      }),
    ),
  },
  {
    ref: 'ReferenceImage',
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  },
)

export type ReferenceImage = Static<typeof ReferenceImageSchema>

export const ImportProductSetsResponseSchema = Type.Object(
  {
    referenceImages: Type.Optional(
      Type.Array(ReferenceImageSchema, {
        description: 'The list of reference_images that are imported successfully.',
      }),
    ),
    statuses: Type.Optional(
      Type.Array(StatusSchema, {
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      }),
    ),
  },
  {
    ref: 'ImportProductSetsResponse',
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  },
)

export type ImportProductSetsResponse = Static<typeof ImportProductSetsResponseSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the batch request was received.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Current state of the batch operation.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The time when the operation result was last updated.' }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Contains metadata for the BatchAnnotateImages operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-vision':
          'Apply machine learning models to understand and label images',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-vision':
          'Apply machine learning models to understand and label images',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
