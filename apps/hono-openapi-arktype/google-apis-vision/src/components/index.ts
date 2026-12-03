import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
})
  .describe(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  )
  .configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const GcsSourceSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
  ),
})
  .describe('The Google Cloud Storage location where the input will be read from.')
  .configure({ ref: 'GcsSource' })

export type GcsSource = typeof GcsSourceSchema.infer

export const InputConfigSchema = type({
  'content?': type('string').describe(
    'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
  ),
  'gcsSource?': GcsSourceSchema.describe(
    'The Google Cloud Storage location to read the input from.',
  ),
  'mimeType?': type('string').describe(
    'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
  ),
})
  .describe('The desired input location and metadata.')
  .configure({ ref: 'InputConfig' })

export type InputConfig = typeof InputConfigSchema.infer

export const ImageAnnotationContextSchema = type({
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
  ),
  'uri?': type('string').describe('The URI of the file used to produce the image.'),
})
  .describe(
    'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  )
  .configure({ ref: 'ImageAnnotationContext' })

export type ImageAnnotationContext = typeof ImageAnnotationContextSchema.infer

export const NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'NormalizedVertex' })

export type NormalizedVertex = typeof NormalizedVertexSchema.infer

export const VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate.',
  ),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'Vertex' })

export type Vertex = typeof VertexSchema.infer

export const BoundingPolySchema = type({
  'normalizedVertices?': type(NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
  'vertices?': type(VertexSchema).array().describe('The bounding polygon vertices.'),
})
  .describe('A bounding polygon for the detected image annotation.')
  .configure({ ref: 'BoundingPoly' })

export type BoundingPoly = typeof BoundingPolySchema.infer

export const CropHintSchema = type({
  'boundingPoly?': BoundingPolySchema.describe(
    "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of this being a salient region. Range [0, 1].'),
  'importanceFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fraction of importance of this salient region with respect to the original image.'),
})
  .describe('Single crop hint that is used to generate a new crop when serving an image.')
  .configure({ ref: 'CropHint' })

export type CropHint = typeof CropHintSchema.infer

export const CropHintsAnnotationSchema = type({
  'cropHints?': type(CropHintSchema).array().describe('Crop hint results.'),
})
  .describe('Set of crop hints that are used to generate new crops when serving images.')
  .configure({ ref: 'CropHintsAnnotation' })

export type CropHintsAnnotation = typeof CropHintsAnnotationSchema.infer

export const PositionSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
  'z?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Z coordinate (or depth).'),
})
  .describe(
    'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'Position' })

export type Position = typeof PositionSchema.infer

export const LandmarkSchema = type({
  'position?': PositionSchema.describe('Face landmark position.'),
  'type?': type
    .enumerated(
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
    )
    .describe('Face landmark type.'),
})
  .describe('A face-specific landmark (for example, a face feature).')
  .configure({ ref: 'Landmark' })

export type Landmark = typeof LandmarkSchema.infer

export const FaceAnnotationSchema = type({
  'angerLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Anger likelihood.'),
  'blurredLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Blurred likelihood.'),
  'boundingPoly?': BoundingPolySchema.describe(
    'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
  ),
  'detectionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detection confidence. Range [0, 1].'),
  'fdBoundingPoly?': BoundingPolySchema.describe(
    'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
  ),
  'headwearLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Headwear likelihood.'),
  'joyLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Joy likelihood.'),
  'landmarkingConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Face landmarking confidence. Range [0, 1].'),
  'landmarks?': type(LandmarkSchema).array().describe('Detected face landmarks.'),
  'panAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    ),
  'rollAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    ),
  'sorrowLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Sorrow likelihood.'),
  'surpriseLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Surprise likelihood.'),
  'tiltAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    ),
  'underExposedLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Under-exposed likelihood.'),
})
  .describe('A face annotation object contains the results of face detection.')
  .configure({ ref: 'FaceAnnotation' })

export type FaceAnnotation = typeof FaceAnnotationSchema.infer

export const DetectedBreakSchema = type({
  'isPrefix?': type('boolean').describe('True if break prepends the element.'),
  'type?': type(
    "'UNKNOWN' | 'SPACE' | 'SURE_SPACE' | 'EOL_SURE_SPACE' | 'HYPHEN' | 'LINE_BREAK'",
  ).describe('Detected break type.'),
})
  .describe('Detected start or end of a structural component.')
  .configure({ ref: 'DetectedBreak' })

export type DetectedBreak = typeof DetectedBreakSchema.infer

export const DetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of detected language. Range [0, 1].'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Detected language for a structural component.')
  .configure({ ref: 'DetectedLanguage' })

export type DetectedLanguage = typeof DetectedLanguageSchema.infer

export const TextPropertySchema = type({
  'detectedBreak?': DetectedBreakSchema.describe('Detected start or end of a text segment.'),
  'detectedLanguages?': type(DetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
})
  .describe('Additional information detected on the structural component.')
  .configure({ ref: 'TextProperty' })

export type TextProperty = typeof TextPropertySchema.infer

export const SymbolSchema = type({
  'boundingBox?': BoundingPolySchema.describe(
    "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the symbol. Range [0, 1].'),
  'property?': TextPropertySchema.describe('Additional information detected for the symbol.'),
  'text?': type('string').describe('The actual UTF-8 representation of the symbol.'),
})
  .describe('A single symbol representation.')
  .configure({ ref: 'Symbol' })

export type Symbol = typeof SymbolSchema.infer

export const WordSchema = type({
  'boundingBox?': BoundingPolySchema.describe(
    "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the word. Range [0, 1].'),
  'property?': TextPropertySchema.describe('Additional information detected for the word.'),
  'symbols?': type(SymbolSchema)
    .array()
    .describe(
      'List of symbols in the word. The order of the symbols follows the natural reading order.',
    ),
})
  .describe('A word representation.')
  .configure({ ref: 'Word' })

export type Word = typeof WordSchema.infer

export const ParagraphSchema = type({
  'boundingBox?': BoundingPolySchema.describe(
    "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the paragraph. Range [0, 1].'),
  'property?': TextPropertySchema.describe('Additional information detected for the paragraph.'),
  'words?': type(WordSchema).array().describe('List of all words in this paragraph.'),
})
  .describe('Structural unit of text representing a number of words in certain order.')
  .configure({ ref: 'Paragraph' })

export type Paragraph = typeof ParagraphSchema.infer

export const BlockSchema = type({
  'blockType?': type("'UNKNOWN' | 'TEXT' | 'TABLE' | 'PICTURE' | 'RULER' | 'BARCODE'").describe(
    'Detected block type (text, image etc) for this block.',
  ),
  'boundingBox?': BoundingPolySchema.describe(
    "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the block. Range [0, 1].'),
  'paragraphs?': type(ParagraphSchema)
    .array()
    .describe('List of paragraphs in this block (if this blocks is of type text).'),
  'property?': TextPropertySchema.describe('Additional information detected for the block.'),
})
  .describe('Logical element on the page.')
  .configure({ ref: 'Block' })

export type Block = typeof BlockSchema.infer

export const PageSchema = type({
  'blocks?': type(BlockSchema).array().describe('List of blocks of text, images etc on this page.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the page. Range [0, 1].'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
  'property?': TextPropertySchema.describe('Additional information detected on the page.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
})
  .describe('Detected page from OCR.')
  .configure({ ref: 'Page' })

export type Page = typeof PageSchema.infer

export const TextAnnotationSchema = type({
  'pages?': type(PageSchema).array().describe('List of pages detected by OCR.'),
  'text?': type('string').describe('UTF-8 text detected on the pages.'),
})
  .describe(
    'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  )
  .configure({ ref: 'TextAnnotation' })

export type TextAnnotation = typeof TextAnnotationSchema.infer

export const ColorSchema = type({
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    ),
  'blue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of blue in the color as a value in the interval [0, 1].'),
  'green?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of green in the color as a value in the interval [0, 1].'),
  'red?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of red in the color as a value in the interval [0, 1].'),
})
  .describe(
    "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  )
  .configure({ ref: 'Color' })

export type Color = typeof ColorSchema.infer

export const ColorInfoSchema = type({
  'color?': ColorSchema.describe('RGB components of the color.'),
  'pixelFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The fraction of pixels the color occupies in the image. Value in range [0, 1].'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Image-specific score for this color. Value in range [0, 1].'),
})
  .describe(
    'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  )
  .configure({ ref: 'ColorInfo' })

export type ColorInfo = typeof ColorInfoSchema.infer

export const DominantColorsAnnotationSchema = type({
  'colors?': type(ColorInfoSchema)
    .array()
    .describe('RGB color values with their score and pixel fraction.'),
})
  .describe('Set of dominant colors and their corresponding scores.')
  .configure({ ref: 'DominantColorsAnnotation' })

export type DominantColorsAnnotation = typeof DominantColorsAnnotationSchema.infer

export const ImagePropertiesSchema = type({
  'dominantColors?': DominantColorsAnnotationSchema.describe(
    'If present, dominant colors completed successfully.',
  ),
})
  .describe('Stores image properties, such as dominant colors.')
  .configure({ ref: 'ImageProperties' })

export type ImageProperties = typeof ImagePropertiesSchema.infer

export const LatLngSchema = type({
  'latitude?': type('number').describe(
    'The latitude in degrees. It must be in the range [-90.0, +90.0].',
  ),
  'longitude?': type('number').describe(
    'The longitude in degrees. It must be in the range [-180.0, +180.0].',
  ),
})
  .describe(
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  )
  .configure({ ref: 'LatLng' })

export type LatLng = typeof LatLngSchema.infer

export const LocationInfoSchema = type({
  'latLng?': LatLngSchema.describe('lat/long location coordinates.'),
})
  .describe('Detected entity location information.')
  .configure({ ref: 'LocationInfo' })

export type LocationInfo = typeof LocationInfoSchema.infer

export const PropertySchema = type({
  'name?': type('string').describe('Name of the property.'),
  'uint64Value?': type('string').describe('Value of numeric properties.'),
  'value?': type('string').describe('Value of the property.'),
})
  .describe('A `Property` consists of a user-supplied name/value pair.')
  .configure({ ref: 'Property' })

export type Property = typeof PropertySchema.infer

export const EntityAnnotationSchema = type({
  'boundingPoly?': BoundingPolySchema.describe(
    'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
    ),
  'description?': type('string').describe(
    'Entity textual description, expressed in its `locale` language.',
  ),
  'locale?': type('string').describe(
    'The language code for the locale in which the entity textual `description` is expressed.',
  ),
  'locations?': type(LocationInfoSchema)
    .array()
    .describe(
      'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    ),
  'mid?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'properties?': type(PropertySchema)
    .array()
    .describe(
      'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Overall score of the result. Range [0, 1].'),
  'topicality?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    ),
})
  .describe('Set of detected entity features.')
  .configure({ ref: 'EntityAnnotation' })

export type EntityAnnotation = typeof EntityAnnotationSchema.infer

export const LocalizedObjectAnnotationSchema = type({
  'boundingPoly?': BoundingPolySchema.describe(
    'Image region to which this object belongs. This must be populated.',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Set of detected objects with bounding boxes.')
  .configure({ ref: 'LocalizedObjectAnnotation' })

export type LocalizedObjectAnnotation = typeof LocalizedObjectAnnotationSchema.infer

export const ObjectAnnotationSchema = type({
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Prediction for what the object in the bounding box is.')
  .configure({ ref: 'ObjectAnnotation' })

export type ObjectAnnotation = typeof ObjectAnnotationSchema.infer

export const KeyValueSchema = type({
  'key?': type('string').describe(
    'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
  'value?': type('string').describe(
    'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
})
  .describe('A product label represented as a key-value pair.')
  .configure({ ref: 'KeyValue' })

export type KeyValue = typeof KeyValueSchema.infer

export const ProductSchema = type({
  'description?': type('string').describe(
    'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
  ),
  'displayName?': type('string').describe(
    'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
  ),
  'name?': type('string').describe(
    'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
  ),
  'productCategory?': type('string').describe(
    'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
  ),
  'productLabels?': type(KeyValueSchema)
    .array()
    .describe(
      'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    ),
})
  .describe('A Product contains ReferenceImages.')
  .configure({ ref: 'Product' })

export type Product = typeof ProductSchema.infer

export const ResultSchema = type({
  'image?': type('string').describe(
    'The resource name of the image from the product that is the closest match to the query.',
  ),
  'product?': ProductSchema.describe('The Product.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    ),
})
  .describe('Information about a product.')
  .configure({ ref: 'Result' })

export type Result = typeof ResultSchema.infer

export const GroupedResultSchema = type({
  'boundingPoly?': BoundingPolySchema.describe(
    'The bounding polygon around the product detected in the query image.',
  ),
  'objectAnnotations?': type(ObjectAnnotationSchema)
    .array()
    .describe('List of generic predictions for the object in the bounding box.'),
  'results?': type(ResultSchema).array().describe('List of results, one for each product match.'),
})
  .describe('Information about the products similar to a single product in a query image.')
  .configure({ ref: 'GroupedResult' })

export type GroupedResult = typeof GroupedResultSchema.infer

export const ProductSearchResultsSchema = type({
  'indexTime?': type('string').describe(
    'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
  ),
  'productGroupedResults?': type(GroupedResultSchema)
    .array()
    .describe(
      'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    ),
  'results?': type(ResultSchema).array().describe('List of results, one for each product match.'),
})
  .describe('Results for a product search request.')
  .configure({ ref: 'ProductSearchResults' })

export type ProductSearchResults = typeof ProductSearchResultsSchema.infer

export const SafeSearchAnnotationSchema = type({
  'adult?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
  ),
  'medical?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood that this is a medical image.'),
  'racy?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
  ),
  'spoof?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
  ),
  'violence?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
  ),
})
  .describe(
    'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  )
  .configure({ ref: 'SafeSearchAnnotation' })

export type SafeSearchAnnotation = typeof SafeSearchAnnotationSchema.infer

export const WebLabelSchema = type({
  'label?': type('string').describe('Label for extra metadata.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Label to provide extra metadata for the web detection.')
  .configure({ ref: 'WebLabel' })

export type WebLabel = typeof WebLabelSchema.infer

export const WebImageSchema = type({
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the image.'),
  'url?': type('string').describe('The result image URL.'),
})
  .describe('Metadata for online images.')
  .configure({ ref: 'WebImage' })

export type WebImage = typeof WebImageSchema.infer

export const WebPageSchema = type({
  'fullMatchingImages?': type(WebImageSchema)
    .array()
    .describe('Fully matching images on the page. Can include resized copies of the query image.'),
  'pageTitle?': type('string').describe('Title for the web page, may contain HTML markups.'),
  'partialMatchingImages?': type(WebImageSchema)
    .array()
    .describe(
      'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the web page.'),
  'url?': type('string').describe('The result web page URL.'),
})
  .describe('Metadata for web pages.')
  .configure({ ref: 'WebPage' })

export type WebPage = typeof WebPageSchema.infer

export const WebEntitySchema = type({
  'description?': type('string').describe('Canonical description of the entity, in English.'),
  'entityId?': type('string').describe('Opaque entity ID.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    ),
})
  .describe('Entity deduced from similar images on the Internet.')
  .configure({ ref: 'WebEntity' })

export type WebEntity = typeof WebEntitySchema.infer

export const WebDetectionSchema = type({
  'bestGuessLabels?': type(WebLabelSchema)
    .array()
    .describe(
      "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    ),
  'fullMatchingImages?': type(WebImageSchema)
    .array()
    .describe(
      'Fully matching images from the Internet. Can include resized copies of the query image.',
    ),
  'pagesWithMatchingImages?': type(WebPageSchema)
    .array()
    .describe('Web pages containing the matching images from the Internet.'),
  'partialMatchingImages?': type(WebImageSchema)
    .array()
    .describe(
      'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'visuallySimilarImages?': type(WebImageSchema)
    .array()
    .describe('The visually similar image results.'),
  'webEntities?': type(WebEntitySchema)
    .array()
    .describe('Deduced entities from similar images on the Internet.'),
})
  .describe('Relevant information for the image from the Internet.')
  .configure({ ref: 'WebDetection' })

export type WebDetection = typeof WebDetectionSchema.infer

export const AnnotateImageResponseSchema = type({
  'context?': ImageAnnotationContextSchema.describe(
    'If present, contextual information is needed to understand where this image comes from.',
  ),
  'cropHintsAnnotation?': CropHintsAnnotationSchema.describe(
    'If present, crop hints have completed successfully.',
  ),
  'error?': StatusSchema.describe(
    'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
  ),
  'faceAnnotations?': type(FaceAnnotationSchema)
    .array()
    .describe('If present, face detection has completed successfully.'),
  'fullTextAnnotation?': TextAnnotationSchema.describe(
    'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
  ),
  'imagePropertiesAnnotation?': ImagePropertiesSchema.describe(
    'If present, image properties were extracted successfully.',
  ),
  'labelAnnotations?': type(EntityAnnotationSchema)
    .array()
    .describe('If present, label detection has completed successfully.'),
  'landmarkAnnotations?': type(EntityAnnotationSchema)
    .array()
    .describe('If present, landmark detection has completed successfully.'),
  'localizedObjectAnnotations?': type(LocalizedObjectAnnotationSchema)
    .array()
    .describe(
      'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    ),
  'logoAnnotations?': type(EntityAnnotationSchema)
    .array()
    .describe('If present, logo detection has completed successfully.'),
  'productSearchResults?': ProductSearchResultsSchema.describe(
    'If present, product search has completed successfully.',
  ),
  'safeSearchAnnotation?': SafeSearchAnnotationSchema.describe(
    'If present, safe-search annotation has completed successfully.',
  ),
  'textAnnotations?': type(EntityAnnotationSchema)
    .array()
    .describe('If present, text (OCR) detection has completed successfully.'),
  'webDetection?': WebDetectionSchema.describe(
    'If present, web detection has completed successfully.',
  ),
})
  .describe('Response to an image annotation request.')
  .configure({ ref: 'AnnotateImageResponse' })

export type AnnotateImageResponse = typeof AnnotateImageResponseSchema.infer

export const AnnotateFileResponseSchema = type({
  'error?': StatusSchema.describe(
    'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
  ),
  'inputConfig?': InputConfigSchema.describe(
    'Information about the file for which this response is generated.',
  ),
  'responses?': type(AnnotateImageResponseSchema)
    .array()
    .describe(
      'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    ),
  'totalPages?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This field gives the total number of pages in the file.',
  ),
})
  .describe(
    'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  )
  .configure({ ref: 'AnnotateFileResponse' })

export type AnnotateFileResponse = typeof AnnotateFileResponseSchema.infer

export const GcsDestinationSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
  ),
})
  .describe('The Google Cloud Storage location where the output will be written to.')
  .configure({ ref: 'GcsDestination' })

export type GcsDestination = typeof GcsDestinationSchema.infer

export const OutputConfigSchema = type({
  'batchSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
  ),
  'gcsDestination?': GcsDestinationSchema.describe(
    'The Google Cloud Storage location to write the output(s) to.',
  ),
})
  .describe('The desired output location and metadata.')
  .configure({ ref: 'OutputConfig' })

export type OutputConfig = typeof OutputConfigSchema.infer

export const AsyncAnnotateFileResponseSchema = type({
  'outputConfig?': OutputConfigSchema.describe(
    'The output location and metadata from AsyncAnnotateFileRequest.',
  ),
})
  .describe('The response for a single offline file annotation request.')
  .configure({ ref: 'AsyncAnnotateFileResponse' })

export type AsyncAnnotateFileResponse = typeof AsyncAnnotateFileResponseSchema.infer

export const AsyncBatchAnnotateFilesResponseSchema = type({
  'responses?': type(AsyncAnnotateFileResponseSchema)
    .array()
    .describe(
      'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    ),
})
  .describe('Response to an async batch file annotation request.')
  .configure({ ref: 'AsyncBatchAnnotateFilesResponse' })

export type AsyncBatchAnnotateFilesResponse = typeof AsyncBatchAnnotateFilesResponseSchema.infer

export const AsyncBatchAnnotateImagesResponseSchema = type({
  'outputConfig?': OutputConfigSchema.describe(
    'The output location and metadata from AsyncBatchAnnotateImagesRequest.',
  ),
})
  .describe('Response to an async batch image annotation request.')
  .configure({ ref: 'AsyncBatchAnnotateImagesResponse' })

export type AsyncBatchAnnotateImagesResponse = typeof AsyncBatchAnnotateImagesResponseSchema.infer

export const BatchAnnotateFilesResponseSchema = type({
  'responses?': type(AnnotateFileResponseSchema)
    .array()
    .describe(
      'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
    ),
})
  .describe('A list of file annotation responses.')
  .configure({ ref: 'BatchAnnotateFilesResponse' })

export type BatchAnnotateFilesResponse = typeof BatchAnnotateFilesResponseSchema.infer

export const BatchOperationMetadataSchema = type({
  'endTime?': type('string').describe(
    'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PROCESSING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The current state of the batch operation.'),
  'submitTime?': type('string').describe(
    'The time when the batch request was submitted to the server.',
  ),
})
  .describe(
    'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'BatchOperationMetadata' })

export type BatchOperationMetadata = typeof BatchOperationMetadataSchema.infer

export const GoogleCloudVisionV1p1beta1FeatureSchema = type({
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results of this type. Does not apply to `TEXT_DETECTION`, `DOCUMENT_TEXT_DETECTION`, or `CROP_HINTS`.',
  ),
  'model?': type('string').describe(
    'Model to use for the feature. Supported values: "builtin/stable" (the default if unset) and "builtin/latest". `DOCUMENT_TEXT_DETECTION` and `TEXT_DETECTION` also support "builtin/weekly" for the bleeding edge release updated weekly.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'FACE_DETECTION' | 'LANDMARK_DETECTION' | 'LOGO_DETECTION' | 'LABEL_DETECTION' | 'TEXT_DETECTION' | 'DOCUMENT_TEXT_DETECTION' | 'SAFE_SEARCH_DETECTION' | 'IMAGE_PROPERTIES' | 'CROP_HINTS' | 'WEB_DETECTION' | 'PRODUCT_SEARCH' | 'OBJECT_LOCALIZATION'",
  ).describe('The feature type.'),
})
  .describe(
    'The type of Google Cloud Vision API detection to perform, and the maximum number of results to return for that type. Multiple `Feature` objects can be specified in the `features` list.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Feature' })

export type GoogleCloudVisionV1p1beta1Feature = typeof GoogleCloudVisionV1p1beta1FeatureSchema.infer

export const GoogleCloudVisionV1p1beta1CropHintsParamsSchema = type({
  'aspectRatios?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'Aspect ratios in floats, representing the ratio of the width to the height of the image. For example, if the desired aspect ratio is 4/3, the corresponding float value should be 1.33333. If not specified, the best possible crop is returned. The number of provided aspect ratios is limited to a maximum of 16; any aspect ratios provided after the 16th are ignored.',
    ),
})
  .describe('Parameters for crop hints annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1CropHintsParams' })

export type GoogleCloudVisionV1p1beta1CropHintsParams =
  typeof GoogleCloudVisionV1p1beta1CropHintsParamsSchema.infer

export const GoogleCloudVisionV1p1beta1LatLongRectSchema = type({
  'maxLatLng?': LatLngSchema.describe('Max lat/long pair.'),
  'minLatLng?': LatLngSchema.describe('Min lat/long pair.'),
})
  .describe('Rectangle determined by min and max `LatLng` pairs.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1LatLongRect' })

export type GoogleCloudVisionV1p1beta1LatLongRect =
  typeof GoogleCloudVisionV1p1beta1LatLongRectSchema.infer

export const GoogleCloudVisionV1p1beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1NormalizedVertex' })

export type GoogleCloudVisionV1p1beta1NormalizedVertex =
  typeof GoogleCloudVisionV1p1beta1NormalizedVertexSchema.infer

export const GoogleCloudVisionV1p1beta1VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate.',
  ),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Vertex' })

export type GoogleCloudVisionV1p1beta1Vertex = typeof GoogleCloudVisionV1p1beta1VertexSchema.infer

export const GoogleCloudVisionV1p1beta1BoundingPolySchema = type({
  'normalizedVertices?': type(GoogleCloudVisionV1p1beta1NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
  'vertices?': type(GoogleCloudVisionV1p1beta1VertexSchema)
    .array()
    .describe('The bounding polygon vertices.'),
})
  .describe('A bounding polygon for the detected image annotation.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1BoundingPoly' })

export type GoogleCloudVisionV1p1beta1BoundingPoly =
  typeof GoogleCloudVisionV1p1beta1BoundingPolySchema.infer

export const GoogleCloudVisionV1p1beta1ProductSearchParamsSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    'The bounding polygon around the area of interest in the image. If it is not specified, system discretion will be applied.',
  ),
  'filter?': type('string').describe(
    'The filtering expression. This can be used to restrict search results based on Product labels. We currently support an AND of OR of key-value expressions, where each expression within an OR must have the same key. An \'=\' should be used to connect the key and value. For example, "(color = red OR color = blue) AND brand = Google" is acceptable, but "(color = red OR brand = Google)" is not acceptable. "color: red" is not acceptable because it uses a \':\' instead of an \'=\'.',
  ),
  'productCategories?': type('string[]').describe(
    'The list of product categories to search in. Currently, we only consider the first category, and either "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1", or "general-v1" should be specified. The legacy categories "homegoods", "apparel", and "toys" are still supported but will be deprecated. For new products, please use "homegoods-v2", "apparel-v2", or "toys-v2" for better product search accuracy. It is recommended to migrate existing products to these categories as well.',
  ),
  'productSet?': type('string').describe(
    'The resource name of a ProductSet to be searched for similar images. Format is: `projects/PROJECT_ID/locations/LOC_ID/productSets/PRODUCT_SET_ID`.',
  ),
})
  .describe('Parameters for a product search request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchParams' })

export type GoogleCloudVisionV1p1beta1ProductSearchParams =
  typeof GoogleCloudVisionV1p1beta1ProductSearchParamsSchema.infer

export const GoogleCloudVisionV1p1beta1TextDetectionParamsSchema = type({
  'advancedOcrOptions?': type('string[]').describe(
    'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
  ),
  'enableTextDetectionConfidenceScore?': type('boolean').describe(
    'By default, Cloud Vision API only includes confidence score for DOCUMENT_TEXT_DETECTION result. Set the flag to true to include confidence score for TEXT_DETECTION as well.',
  ),
})
  .describe(
    'Parameters for text detections. This is used to control TEXT_DETECTION and DOCUMENT_TEXT_DETECTION features.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1TextDetectionParams' })

export type GoogleCloudVisionV1p1beta1TextDetectionParams =
  typeof GoogleCloudVisionV1p1beta1TextDetectionParamsSchema.infer

export const GoogleCloudVisionV1p1beta1WebDetectionParamsSchema = type({
  'includeGeoResults?': type('boolean').describe('This field has no effect on results.'),
})
  .describe('Parameters for web detection request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionParams' })

export type GoogleCloudVisionV1p1beta1WebDetectionParams =
  typeof GoogleCloudVisionV1p1beta1WebDetectionParamsSchema.infer

export const GoogleCloudVisionV1p1beta1ImageContextSchema = type({
  'cropHintsParams?': GoogleCloudVisionV1p1beta1CropHintsParamsSchema.describe(
    'Parameters for crop hints annotation request.',
  ),
  'languageHints?': type('string[]').describe(
    'List of languages to use for TEXT_DETECTION. In most cases, an empty value yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting `language_hints` is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong). Text detection returns an error if one or more of the specified languages is not one of the [supported languages](https://cloud.google.com/vision/docs/languages).',
  ),
  'latLongRect?': GoogleCloudVisionV1p1beta1LatLongRectSchema.describe('Not used.'),
  'productSearchParams?': GoogleCloudVisionV1p1beta1ProductSearchParamsSchema.describe(
    'Parameters for product search.',
  ),
  'textDetectionParams?': GoogleCloudVisionV1p1beta1TextDetectionParamsSchema.describe(
    'Parameters for text detection and document text detection.',
  ),
  'webDetectionParams?': GoogleCloudVisionV1p1beta1WebDetectionParamsSchema.describe(
    'Parameters for web detection.',
  ),
})
  .describe('Image context and/or feature-specific parameters.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ImageContext' })

export type GoogleCloudVisionV1p1beta1ImageContext =
  typeof GoogleCloudVisionV1p1beta1ImageContextSchema.infer

export const GoogleCloudVisionV1p1beta1GcsSourceSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
  ),
})
  .describe('The Google Cloud Storage location where the input will be read from.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1GcsSource' })

export type GoogleCloudVisionV1p1beta1GcsSource =
  typeof GoogleCloudVisionV1p1beta1GcsSourceSchema.infer

export const GoogleCloudVisionV1p1beta1InputConfigSchema = type({
  'content?': type('string').describe(
    'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
  ),
  'gcsSource?': GoogleCloudVisionV1p1beta1GcsSourceSchema.describe(
    'The Google Cloud Storage location to read the input from.',
  ),
  'mimeType?': type('string').describe(
    'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
  ),
})
  .describe('The desired input location and metadata.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1InputConfig' })

export type GoogleCloudVisionV1p1beta1InputConfig =
  typeof GoogleCloudVisionV1p1beta1InputConfigSchema.infer

export const GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema = type({
  'features?': type(GoogleCloudVisionV1p1beta1FeatureSchema)
    .array()
    .describe('Required. Requested features.'),
  'imageContext?': GoogleCloudVisionV1p1beta1ImageContextSchema.describe(
    'Additional context that may accompany the image(s) in the file.',
  ),
  'inputConfig?': GoogleCloudVisionV1p1beta1InputConfigSchema.describe(
    'Required. Information about the input file.',
  ),
  'pages?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Pages of the file to perform image annotation. Pages starts from 1, we assume the first page of the file is page 1. At most 5 pages are supported per request. Pages can be negative. Page 1 means the first page. Page 2 means the second page. Page -1 means the last page. Page -2 means the second to the last page. If the file is GIF instead of PDF or TIFF, page refers to GIF frames. If this field is empty, by default the service performs image annotation for the first 5 pages of the file.',
    ),
})
  .describe('A request to annotate one single file, e.g. a PDF, TIFF or GIF file.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AnnotateFileRequest' })

export type GoogleCloudVisionV1p1beta1AnnotateFileRequest =
  typeof GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema.infer

export const GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema = type({
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
  ),
  'uri?': type('string').describe('The URI of the file used to produce the image.'),
})
  .describe(
    'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p1beta1ImageAnnotationContext =
  typeof GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema.infer

export const GoogleCloudVisionV1p1beta1CropHintSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of this being a salient region. Range [0, 1].'),
  'importanceFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fraction of importance of this salient region with respect to the original image.'),
})
  .describe('Single crop hint that is used to generate a new crop when serving an image.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1CropHint' })

export type GoogleCloudVisionV1p1beta1CropHint =
  typeof GoogleCloudVisionV1p1beta1CropHintSchema.infer

export const GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema = type({
  'cropHints?': type(GoogleCloudVisionV1p1beta1CropHintSchema)
    .array()
    .describe('Crop hint results.'),
})
  .describe('Set of crop hints that are used to generate new crops when serving images.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p1beta1CropHintsAnnotation =
  typeof GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema.infer

export const GoogleCloudVisionV1p1beta1PositionSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
  'z?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Z coordinate (or depth).'),
})
  .describe(
    'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Position' })

export type GoogleCloudVisionV1p1beta1Position =
  typeof GoogleCloudVisionV1p1beta1PositionSchema.infer

export const GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema = type({
  'position?': GoogleCloudVisionV1p1beta1PositionSchema.describe('Face landmark position.'),
  'type?': type
    .enumerated(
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
    )
    .describe('Face landmark type.'),
})
  .describe('A face-specific landmark (for example, a face feature).')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p1beta1FaceAnnotationLandmark =
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema.infer

export const GoogleCloudVisionV1p1beta1FaceAnnotationSchema = type({
  'angerLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Anger likelihood.'),
  'blurredLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Blurred likelihood.'),
  'boundingPoly?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
  ),
  'detectionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detection confidence. Range [0, 1].'),
  'fdBoundingPoly?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
  ),
  'headwearLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Headwear likelihood.'),
  'joyLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Joy likelihood.'),
  'landmarkingConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Face landmarking confidence. Range [0, 1].'),
  'landmarks?': type(GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema)
    .array()
    .describe('Detected face landmarks.'),
  'panAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    ),
  'rollAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    ),
  'sorrowLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Sorrow likelihood.'),
  'surpriseLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Surprise likelihood.'),
  'tiltAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    ),
  'underExposedLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Under-exposed likelihood.'),
})
  .describe('A face annotation object contains the results of face detection.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1FaceAnnotation' })

export type GoogleCloudVisionV1p1beta1FaceAnnotation =
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationSchema.infer

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema = type({
  'isPrefix?': type('boolean').describe('True if break prepends the element.'),
  'type?': type(
    "'UNKNOWN' | 'SPACE' | 'SURE_SPACE' | 'EOL_SURE_SPACE' | 'HYPHEN' | 'LINE_BREAK'",
  ).describe('Detected break type.'),
})
  .describe('Detected start or end of a structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak =
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema.infer

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of detected language. Range [0, 1].'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Detected language for a structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage =
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema.infer

export const GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema = type({
  'detectedBreak?': GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema.describe(
    'Detected start or end of a text segment.',
  ),
  'detectedLanguages?': type(GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
})
  .describe('Additional information detected on the structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p1beta1TextAnnotationTextProperty =
  typeof GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.infer

export const GoogleCloudVisionV1p1beta1SymbolSchema = type({
  'boundingBox?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the symbol. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the symbol.',
  ),
  'text?': type('string').describe('The actual UTF-8 representation of the symbol.'),
})
  .describe('A single symbol representation.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Symbol' })

export type GoogleCloudVisionV1p1beta1Symbol = typeof GoogleCloudVisionV1p1beta1SymbolSchema.infer

export const GoogleCloudVisionV1p1beta1WordSchema = type({
  'boundingBox?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the word. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the word.',
  ),
  'symbols?': type(GoogleCloudVisionV1p1beta1SymbolSchema)
    .array()
    .describe(
      'List of symbols in the word. The order of the symbols follows the natural reading order.',
    ),
})
  .describe('A word representation.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Word' })

export type GoogleCloudVisionV1p1beta1Word = typeof GoogleCloudVisionV1p1beta1WordSchema.infer

export const GoogleCloudVisionV1p1beta1ParagraphSchema = type({
  'boundingBox?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the paragraph. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the paragraph.',
  ),
  'words?': type(GoogleCloudVisionV1p1beta1WordSchema)
    .array()
    .describe('List of all words in this paragraph.'),
})
  .describe('Structural unit of text representing a number of words in certain order.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Paragraph' })

export type GoogleCloudVisionV1p1beta1Paragraph =
  typeof GoogleCloudVisionV1p1beta1ParagraphSchema.infer

export const GoogleCloudVisionV1p1beta1BlockSchema = type({
  'blockType?': type("'UNKNOWN' | 'TEXT' | 'TABLE' | 'PICTURE' | 'RULER' | 'BARCODE'").describe(
    'Detected block type (text, image etc) for this block.',
  ),
  'boundingBox?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the block. Range [0, 1].'),
  'paragraphs?': type(GoogleCloudVisionV1p1beta1ParagraphSchema)
    .array()
    .describe('List of paragraphs in this block (if this blocks is of type text).'),
  'property?': GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the block.',
  ),
})
  .describe('Logical element on the page.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Block' })

export type GoogleCloudVisionV1p1beta1Block = typeof GoogleCloudVisionV1p1beta1BlockSchema.infer

export const GoogleCloudVisionV1p1beta1PageSchema = type({
  'blocks?': type(GoogleCloudVisionV1p1beta1BlockSchema)
    .array()
    .describe('List of blocks of text, images etc on this page.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the page. Range [0, 1].'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
  'property?': GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected on the page.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
})
  .describe('Detected page from OCR.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Page' })

export type GoogleCloudVisionV1p1beta1Page = typeof GoogleCloudVisionV1p1beta1PageSchema.infer

export const GoogleCloudVisionV1p1beta1TextAnnotationSchema = type({
  'pages?': type(GoogleCloudVisionV1p1beta1PageSchema)
    .array()
    .describe('List of pages detected by OCR.'),
  'text?': type('string').describe('UTF-8 text detected on the pages.'),
})
  .describe(
    'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotation' })

export type GoogleCloudVisionV1p1beta1TextAnnotation =
  typeof GoogleCloudVisionV1p1beta1TextAnnotationSchema.infer

export const GoogleCloudVisionV1p1beta1ColorInfoSchema = type({
  'color?': ColorSchema.describe('RGB components of the color.'),
  'pixelFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The fraction of pixels the color occupies in the image. Value in range [0, 1].'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Image-specific score for this color. Value in range [0, 1].'),
})
  .describe(
    'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ColorInfo' })

export type GoogleCloudVisionV1p1beta1ColorInfo =
  typeof GoogleCloudVisionV1p1beta1ColorInfoSchema.infer

export const GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema = type({
  'colors?': type(GoogleCloudVisionV1p1beta1ColorInfoSchema)
    .array()
    .describe('RGB color values with their score and pixel fraction.'),
})
  .describe('Set of dominant colors and their corresponding scores.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p1beta1DominantColorsAnnotation =
  typeof GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema.infer

export const GoogleCloudVisionV1p1beta1ImagePropertiesSchema = type({
  'dominantColors?': GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema.describe(
    'If present, dominant colors completed successfully.',
  ),
})
  .describe('Stores image properties, such as dominant colors.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ImageProperties' })

export type GoogleCloudVisionV1p1beta1ImageProperties =
  typeof GoogleCloudVisionV1p1beta1ImagePropertiesSchema.infer

export const GoogleCloudVisionV1p1beta1LocationInfoSchema = type({
  'latLng?': LatLngSchema.describe('lat/long location coordinates.'),
})
  .describe('Detected entity location information.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1LocationInfo' })

export type GoogleCloudVisionV1p1beta1LocationInfo =
  typeof GoogleCloudVisionV1p1beta1LocationInfoSchema.infer

export const GoogleCloudVisionV1p1beta1PropertySchema = type({
  'name?': type('string').describe('Name of the property.'),
  'uint64Value?': type('string').describe('Value of numeric properties.'),
  'value?': type('string').describe('Value of the property.'),
})
  .describe('A `Property` consists of a user-supplied name/value pair.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Property' })

export type GoogleCloudVisionV1p1beta1Property =
  typeof GoogleCloudVisionV1p1beta1PropertySchema.infer

export const GoogleCloudVisionV1p1beta1EntityAnnotationSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
    ),
  'description?': type('string').describe(
    'Entity textual description, expressed in its `locale` language.',
  ),
  'locale?': type('string').describe(
    'The language code for the locale in which the entity textual `description` is expressed.',
  ),
  'locations?': type(GoogleCloudVisionV1p1beta1LocationInfoSchema)
    .array()
    .describe(
      'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    ),
  'mid?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'properties?': type(GoogleCloudVisionV1p1beta1PropertySchema)
    .array()
    .describe(
      'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Overall score of the result. Range [0, 1].'),
  'topicality?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    ),
})
  .describe('Set of detected entity features.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1EntityAnnotation' })

export type GoogleCloudVisionV1p1beta1EntityAnnotation =
  typeof GoogleCloudVisionV1p1beta1EntityAnnotationSchema.infer

export const GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    'Image region to which this object belongs. This must be populated.',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Set of detected objects with bounding boxes.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation =
  typeof GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema.infer

export const GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema = type({
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Prediction for what the object in the bounding box is.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation =
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema.infer

export const GoogleCloudVisionV1p1beta1ProductKeyValueSchema = type({
  'key?': type('string').describe(
    'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
  'value?': type('string').describe(
    'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
})
  .describe('A product label represented as a key-value pair.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ProductKeyValue' })

export type GoogleCloudVisionV1p1beta1ProductKeyValue =
  typeof GoogleCloudVisionV1p1beta1ProductKeyValueSchema.infer

export const GoogleCloudVisionV1p1beta1ProductSchema = type({
  'description?': type('string').describe(
    'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
  ),
  'displayName?': type('string').describe(
    'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
  ),
  'name?': type('string').describe(
    'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
  ),
  'productCategory?': type('string').describe(
    'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
  ),
  'productLabels?': type(GoogleCloudVisionV1p1beta1ProductKeyValueSchema)
    .array()
    .describe(
      'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    ),
})
  .describe('A Product contains ReferenceImages.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Product' })

export type GoogleCloudVisionV1p1beta1Product = typeof GoogleCloudVisionV1p1beta1ProductSchema.infer

export const GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema = type({
  'image?': type('string').describe(
    'The resource name of the image from the product that is the closest match to the query.',
  ),
  'product?': GoogleCloudVisionV1p1beta1ProductSchema.describe('The Product.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    ),
})
  .describe('Information about a product.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsResult =
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema.infer

export const GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p1beta1BoundingPolySchema.describe(
    'The bounding polygon around the product detected in the query image.',
  ),
  'objectAnnotations?': type(GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema)
    .array()
    .describe('List of generic predictions for the object in the bounding box.'),
  'results?': type(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema)
    .array()
    .describe('List of results, one for each product match.'),
})
  .describe('Information about the products similar to a single product in a query image.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult =
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema.infer

export const GoogleCloudVisionV1p1beta1ProductSearchResultsSchema = type({
  'indexTime?': type('string').describe(
    'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
  ),
  'productGroupedResults?': type(GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema)
    .array()
    .describe(
      'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    ),
  'results?': type(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema)
    .array()
    .describe('List of results, one for each product match.'),
})
  .describe('Results for a product search request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResults' })

export type GoogleCloudVisionV1p1beta1ProductSearchResults =
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsSchema.infer

export const GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema = type({
  'adult?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
  ),
  'medical?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood that this is a medical image.'),
  'racy?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
  ),
  'spoof?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
  ),
  'violence?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
  ),
})
  .describe(
    'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p1beta1SafeSearchAnnotation =
  typeof GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema.infer

export const GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema = type({
  'label?': type('string').describe('Label for extra metadata.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Label to provide extra metadata for the web detection.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebLabel =
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema.infer

export const GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema = type({
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the image.'),
  'url?': type('string').describe('The result image URL.'),
})
  .describe('Metadata for online images.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebImage =
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema.infer

export const GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema = type({
  'fullMatchingImages?': type(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
    .array()
    .describe('Fully matching images on the page. Can include resized copies of the query image.'),
  'pageTitle?': type('string').describe('Title for the web page, may contain HTML markups.'),
  'partialMatchingImages?': type(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the web page.'),
  'url?': type('string').describe('The result web page URL.'),
})
  .describe('Metadata for web pages.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebPage =
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema.infer

export const GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema = type({
  'description?': type('string').describe('Canonical description of the entity, in English.'),
  'entityId?': type('string').describe('Opaque entity ID.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    ),
})
  .describe('Entity deduced from similar images on the Internet.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebEntity =
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema.infer

export const GoogleCloudVisionV1p1beta1WebDetectionSchema = type({
  'bestGuessLabels?': type(GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema)
    .array()
    .describe(
      "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    ),
  'fullMatchingImages?': type(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Fully matching images from the Internet. Can include resized copies of the query image.',
    ),
  'pagesWithMatchingImages?': type(GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema)
    .array()
    .describe('Web pages containing the matching images from the Internet.'),
  'partialMatchingImages?': type(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'visuallySimilarImages?': type(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
    .array()
    .describe('The visually similar image results.'),
  'webEntities?': type(GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema)
    .array()
    .describe('Deduced entities from similar images on the Internet.'),
})
  .describe('Relevant information for the image from the Internet.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1WebDetection' })

export type GoogleCloudVisionV1p1beta1WebDetection =
  typeof GoogleCloudVisionV1p1beta1WebDetectionSchema.infer

export const GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema = type({
  'context?': GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema.describe(
    'If present, contextual information is needed to understand where this image comes from.',
  ),
  'cropHintsAnnotation?': GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema.describe(
    'If present, crop hints have completed successfully.',
  ),
  'error?': StatusSchema.describe(
    'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
  ),
  'faceAnnotations?': type(GoogleCloudVisionV1p1beta1FaceAnnotationSchema)
    .array()
    .describe('If present, face detection has completed successfully.'),
  'fullTextAnnotation?': GoogleCloudVisionV1p1beta1TextAnnotationSchema.describe(
    'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
  ),
  'imagePropertiesAnnotation?': GoogleCloudVisionV1p1beta1ImagePropertiesSchema.describe(
    'If present, image properties were extracted successfully.',
  ),
  'labelAnnotations?': type(GoogleCloudVisionV1p1beta1EntityAnnotationSchema)
    .array()
    .describe('If present, label detection has completed successfully.'),
  'landmarkAnnotations?': type(GoogleCloudVisionV1p1beta1EntityAnnotationSchema)
    .array()
    .describe('If present, landmark detection has completed successfully.'),
  'localizedObjectAnnotations?': type(GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema)
    .array()
    .describe(
      'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    ),
  'logoAnnotations?': type(GoogleCloudVisionV1p1beta1EntityAnnotationSchema)
    .array()
    .describe('If present, logo detection has completed successfully.'),
  'productSearchResults?': GoogleCloudVisionV1p1beta1ProductSearchResultsSchema.describe(
    'If present, product search has completed successfully.',
  ),
  'safeSearchAnnotation?': GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema.describe(
    'If present, safe-search annotation has completed successfully.',
  ),
  'textAnnotations?': type(GoogleCloudVisionV1p1beta1EntityAnnotationSchema)
    .array()
    .describe('If present, text (OCR) detection has completed successfully.'),
  'webDetection?': GoogleCloudVisionV1p1beta1WebDetectionSchema.describe(
    'If present, web detection has completed successfully.',
  ),
})
  .describe('Response to an image annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p1beta1AnnotateImageResponse =
  typeof GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema.infer

export const GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema = type({
  'error?': StatusSchema.describe(
    'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
  ),
  'inputConfig?': GoogleCloudVisionV1p1beta1InputConfigSchema.describe(
    'Information about the file for which this response is generated.',
  ),
  'responses?': type(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema)
    .array()
    .describe(
      'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    ),
  'totalPages?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This field gives the total number of pages in the file.',
  ),
})
  .describe(
    'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p1beta1AnnotateFileResponse =
  typeof GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema.infer

export const GoogleCloudVisionV1p1beta1ImageSourceSchema = type({
  'gcsImageUri?': type('string').describe(
    '**Use `image_uri` instead.** The Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
  ),
  'imageUri?': type('string').describe(
    'The URI of the source image. Can be either: 1. A Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info. 2. A publicly-accessible image HTTP/HTTPS URL. When fetching images from HTTP/HTTPS URLs, Google cannot guarantee that the request will be completed. Your request may fail if the specified host denies the request (e.g. due to request throttling or DOS prevention), or if Google throttles requests to the site for abuse prevention. You should not depend on externally-hosted images for production applications. When both `gcs_image_uri` and `image_uri` are specified, `image_uri` takes precedence.',
  ),
})
  .describe('External image source (Google Cloud Storage or web URL image location).')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1ImageSource' })

export type GoogleCloudVisionV1p1beta1ImageSource =
  typeof GoogleCloudVisionV1p1beta1ImageSourceSchema.infer

export const GoogleCloudVisionV1p1beta1ImageSchema = type({
  'content?': type('string').describe(
    'Image content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateImages requests. It does not work for AsyncBatchAnnotateImages requests.',
  ),
  'source?': GoogleCloudVisionV1p1beta1ImageSourceSchema.describe(
    'Google Cloud Storage image location, or publicly-accessible image URL. If both `content` and `source` are provided for an image, `content` takes precedence and is used to perform the image annotation request.',
  ),
})
  .describe('Client image to perform Google Cloud Vision API tasks over.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1Image' })

export type GoogleCloudVisionV1p1beta1Image = typeof GoogleCloudVisionV1p1beta1ImageSchema.infer

export const GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema = type({
  'features?': type(GoogleCloudVisionV1p1beta1FeatureSchema)
    .array()
    .describe('Requested features.'),
  'image?': GoogleCloudVisionV1p1beta1ImageSchema.describe('The image to be processed.'),
  'imageContext?': GoogleCloudVisionV1p1beta1ImageContextSchema.describe(
    'Additional context that may accompany the image.',
  ),
})
  .describe(
    'Request for performing Google Cloud Vision API tasks over a user-provided image, with user-requested features, and with context information.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AnnotateImageRequest' })

export type GoogleCloudVisionV1p1beta1AnnotateImageRequest =
  typeof GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema.infer

export const GoogleCloudVisionV1p1beta1GcsDestinationSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
  ),
})
  .describe('The Google Cloud Storage location where the output will be written to.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1GcsDestination' })

export type GoogleCloudVisionV1p1beta1GcsDestination =
  typeof GoogleCloudVisionV1p1beta1GcsDestinationSchema.infer

export const GoogleCloudVisionV1p1beta1OutputConfigSchema = type({
  'batchSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
  ),
  'gcsDestination?': GoogleCloudVisionV1p1beta1GcsDestinationSchema.describe(
    'The Google Cloud Storage location to write the output(s) to.',
  ),
})
  .describe('The desired output location and metadata.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1OutputConfig' })

export type GoogleCloudVisionV1p1beta1OutputConfig =
  typeof GoogleCloudVisionV1p1beta1OutputConfigSchema.infer

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema = type({
  'features?': type(GoogleCloudVisionV1p1beta1FeatureSchema)
    .array()
    .describe('Required. Requested features.'),
  'imageContext?': GoogleCloudVisionV1p1beta1ImageContextSchema.describe(
    'Additional context that may accompany the image(s) in the file.',
  ),
  'inputConfig?': GoogleCloudVisionV1p1beta1InputConfigSchema.describe(
    'Required. Information about the input file.',
  ),
  'outputConfig?': GoogleCloudVisionV1p1beta1OutputConfigSchema.describe(
    'Required. The desired output location and metadata (e.g. format).',
  ),
})
  .describe('An offline file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest' })

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest =
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema.infer

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema = type({
  'outputConfig?': GoogleCloudVisionV1p1beta1OutputConfigSchema.describe(
    'The output location and metadata from AsyncAnnotateFileRequest.',
  ),
})
  .describe('The response for a single offline file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse =
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema.infer

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
  ),
  'parent?': type('string').describe(
    'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
  ),
  'requests?': type(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema)
    .array()
    .describe('Required. Individual async file annotation requests for this batch.'),
})
  .describe('Multiple async file annotation requests are batched into a single service call.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest =
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema.infer

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema = type({
  'responses?': type(GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema)
    .array()
    .describe(
      'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    ),
})
  .describe('Response to an async batch file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse =
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema.infer

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
  ),
  'outputConfig?': GoogleCloudVisionV1p1beta1OutputConfigSchema.describe(
    'Required. The desired output location and metadata (e.g. format).',
  ),
  'parent?': type('string').describe(
    'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
  ),
  'requests?': type(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema)
    .array()
    .describe('Required. Individual image annotation requests for this batch.'),
})
  .describe('Request for async image annotation for a list of images.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest =
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema.infer

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
  ),
  'parent?': type('string').describe(
    'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
  ),
  'requests?': type(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema)
    .array()
    .describe(
      'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
    ),
})
  .describe('A list of requests to annotate files using the BatchAnnotateFiles API.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest =
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema.infer

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema = type({
  'responses?': type(GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema)
    .array()
    .describe(
      'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
    ),
})
  .describe('A list of file annotation responses.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse =
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema.infer

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
  ),
  'parent?': type('string').describe(
    'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
  ),
  'requests?': type(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema)
    .array()
    .describe('Required. Individual image annotation requests for this batch.'),
})
  .describe('Multiple image annotation requests are batched into a single service call.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest =
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema.infer

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema = type({
  'responses?': type(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema)
    .array()
    .describe('Individual responses to image annotation requests within the batch.'),
})
  .describe('Response to a batch image annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse =
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema.infer

export const GoogleCloudVisionV1p1beta1OperationMetadataSchema = type({
  'createTime?': type('string').describe('The time when the batch request was received.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATED' | 'RUNNING' | 'DONE' | 'CANCELLED'").describe(
    'Current state of the batch operation.',
  ),
  'updateTime?': type('string').describe('The time when the operation result was last updated.'),
})
  .describe('Contains metadata for the BatchAnnotateImages operation.')
  .configure({ ref: 'GoogleCloudVisionV1p1beta1OperationMetadata' })

export type GoogleCloudVisionV1p1beta1OperationMetadata =
  typeof GoogleCloudVisionV1p1beta1OperationMetadataSchema.infer

export const GoogleCloudVisionV1p2beta1GcsSourceSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
  ),
})
  .describe('The Google Cloud Storage location where the input will be read from.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1GcsSource' })

export type GoogleCloudVisionV1p2beta1GcsSource =
  typeof GoogleCloudVisionV1p2beta1GcsSourceSchema.infer

export const GoogleCloudVisionV1p2beta1InputConfigSchema = type({
  'content?': type('string').describe(
    'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
  ),
  'gcsSource?': GoogleCloudVisionV1p2beta1GcsSourceSchema.describe(
    'The Google Cloud Storage location to read the input from.',
  ),
  'mimeType?': type('string').describe(
    'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
  ),
})
  .describe('The desired input location and metadata.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1InputConfig' })

export type GoogleCloudVisionV1p2beta1InputConfig =
  typeof GoogleCloudVisionV1p2beta1InputConfigSchema.infer

export const GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema = type({
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
  ),
  'uri?': type('string').describe('The URI of the file used to produce the image.'),
})
  .describe(
    'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p2beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p2beta1ImageAnnotationContext =
  typeof GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema.infer

export const GoogleCloudVisionV1p2beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p2beta1NormalizedVertex' })

export type GoogleCloudVisionV1p2beta1NormalizedVertex =
  typeof GoogleCloudVisionV1p2beta1NormalizedVertexSchema.infer

export const GoogleCloudVisionV1p2beta1VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate.',
  ),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Vertex' })

export type GoogleCloudVisionV1p2beta1Vertex = typeof GoogleCloudVisionV1p2beta1VertexSchema.infer

export const GoogleCloudVisionV1p2beta1BoundingPolySchema = type({
  'normalizedVertices?': type(GoogleCloudVisionV1p2beta1NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
  'vertices?': type(GoogleCloudVisionV1p2beta1VertexSchema)
    .array()
    .describe('The bounding polygon vertices.'),
})
  .describe('A bounding polygon for the detected image annotation.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1BoundingPoly' })

export type GoogleCloudVisionV1p2beta1BoundingPoly =
  typeof GoogleCloudVisionV1p2beta1BoundingPolySchema.infer

export const GoogleCloudVisionV1p2beta1CropHintSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of this being a salient region. Range [0, 1].'),
  'importanceFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fraction of importance of this salient region with respect to the original image.'),
})
  .describe('Single crop hint that is used to generate a new crop when serving an image.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1CropHint' })

export type GoogleCloudVisionV1p2beta1CropHint =
  typeof GoogleCloudVisionV1p2beta1CropHintSchema.infer

export const GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema = type({
  'cropHints?': type(GoogleCloudVisionV1p2beta1CropHintSchema)
    .array()
    .describe('Crop hint results.'),
})
  .describe('Set of crop hints that are used to generate new crops when serving images.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p2beta1CropHintsAnnotation =
  typeof GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema.infer

export const GoogleCloudVisionV1p2beta1PositionSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
  'z?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Z coordinate (or depth).'),
})
  .describe(
    'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Position' })

export type GoogleCloudVisionV1p2beta1Position =
  typeof GoogleCloudVisionV1p2beta1PositionSchema.infer

export const GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema = type({
  'position?': GoogleCloudVisionV1p2beta1PositionSchema.describe('Face landmark position.'),
  'type?': type
    .enumerated(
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
    )
    .describe('Face landmark type.'),
})
  .describe('A face-specific landmark (for example, a face feature).')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p2beta1FaceAnnotationLandmark =
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema.infer

export const GoogleCloudVisionV1p2beta1FaceAnnotationSchema = type({
  'angerLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Anger likelihood.'),
  'blurredLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Blurred likelihood.'),
  'boundingPoly?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
  ),
  'detectionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detection confidence. Range [0, 1].'),
  'fdBoundingPoly?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
  ),
  'headwearLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Headwear likelihood.'),
  'joyLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Joy likelihood.'),
  'landmarkingConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Face landmarking confidence. Range [0, 1].'),
  'landmarks?': type(GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema)
    .array()
    .describe('Detected face landmarks.'),
  'panAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    ),
  'rollAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    ),
  'sorrowLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Sorrow likelihood.'),
  'surpriseLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Surprise likelihood.'),
  'tiltAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    ),
  'underExposedLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Under-exposed likelihood.'),
})
  .describe('A face annotation object contains the results of face detection.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1FaceAnnotation' })

export type GoogleCloudVisionV1p2beta1FaceAnnotation =
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationSchema.infer

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema = type({
  'isPrefix?': type('boolean').describe('True if break prepends the element.'),
  'type?': type(
    "'UNKNOWN' | 'SPACE' | 'SURE_SPACE' | 'EOL_SURE_SPACE' | 'HYPHEN' | 'LINE_BREAK'",
  ).describe('Detected break type.'),
})
  .describe('Detected start or end of a structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak =
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema.infer

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of detected language. Range [0, 1].'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Detected language for a structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage =
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema.infer

export const GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema = type({
  'detectedBreak?': GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema.describe(
    'Detected start or end of a text segment.',
  ),
  'detectedLanguages?': type(GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
})
  .describe('Additional information detected on the structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p2beta1TextAnnotationTextProperty =
  typeof GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.infer

export const GoogleCloudVisionV1p2beta1SymbolSchema = type({
  'boundingBox?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the symbol. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the symbol.',
  ),
  'text?': type('string').describe('The actual UTF-8 representation of the symbol.'),
})
  .describe('A single symbol representation.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Symbol' })

export type GoogleCloudVisionV1p2beta1Symbol = typeof GoogleCloudVisionV1p2beta1SymbolSchema.infer

export const GoogleCloudVisionV1p2beta1WordSchema = type({
  'boundingBox?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the word. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the word.',
  ),
  'symbols?': type(GoogleCloudVisionV1p2beta1SymbolSchema)
    .array()
    .describe(
      'List of symbols in the word. The order of the symbols follows the natural reading order.',
    ),
})
  .describe('A word representation.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Word' })

export type GoogleCloudVisionV1p2beta1Word = typeof GoogleCloudVisionV1p2beta1WordSchema.infer

export const GoogleCloudVisionV1p2beta1ParagraphSchema = type({
  'boundingBox?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the paragraph. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the paragraph.',
  ),
  'words?': type(GoogleCloudVisionV1p2beta1WordSchema)
    .array()
    .describe('List of all words in this paragraph.'),
})
  .describe('Structural unit of text representing a number of words in certain order.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Paragraph' })

export type GoogleCloudVisionV1p2beta1Paragraph =
  typeof GoogleCloudVisionV1p2beta1ParagraphSchema.infer

export const GoogleCloudVisionV1p2beta1BlockSchema = type({
  'blockType?': type("'UNKNOWN' | 'TEXT' | 'TABLE' | 'PICTURE' | 'RULER' | 'BARCODE'").describe(
    'Detected block type (text, image etc) for this block.',
  ),
  'boundingBox?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the block. Range [0, 1].'),
  'paragraphs?': type(GoogleCloudVisionV1p2beta1ParagraphSchema)
    .array()
    .describe('List of paragraphs in this block (if this blocks is of type text).'),
  'property?': GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the block.',
  ),
})
  .describe('Logical element on the page.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Block' })

export type GoogleCloudVisionV1p2beta1Block = typeof GoogleCloudVisionV1p2beta1BlockSchema.infer

export const GoogleCloudVisionV1p2beta1PageSchema = type({
  'blocks?': type(GoogleCloudVisionV1p2beta1BlockSchema)
    .array()
    .describe('List of blocks of text, images etc on this page.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the page. Range [0, 1].'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
  'property?': GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected on the page.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
})
  .describe('Detected page from OCR.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Page' })

export type GoogleCloudVisionV1p2beta1Page = typeof GoogleCloudVisionV1p2beta1PageSchema.infer

export const GoogleCloudVisionV1p2beta1TextAnnotationSchema = type({
  'pages?': type(GoogleCloudVisionV1p2beta1PageSchema)
    .array()
    .describe('List of pages detected by OCR.'),
  'text?': type('string').describe('UTF-8 text detected on the pages.'),
})
  .describe(
    'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotation' })

export type GoogleCloudVisionV1p2beta1TextAnnotation =
  typeof GoogleCloudVisionV1p2beta1TextAnnotationSchema.infer

export const GoogleCloudVisionV1p2beta1ColorInfoSchema = type({
  'color?': ColorSchema.describe('RGB components of the color.'),
  'pixelFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The fraction of pixels the color occupies in the image. Value in range [0, 1].'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Image-specific score for this color. Value in range [0, 1].'),
})
  .describe(
    'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p2beta1ColorInfo' })

export type GoogleCloudVisionV1p2beta1ColorInfo =
  typeof GoogleCloudVisionV1p2beta1ColorInfoSchema.infer

export const GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema = type({
  'colors?': type(GoogleCloudVisionV1p2beta1ColorInfoSchema)
    .array()
    .describe('RGB color values with their score and pixel fraction.'),
})
  .describe('Set of dominant colors and their corresponding scores.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p2beta1DominantColorsAnnotation =
  typeof GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema.infer

export const GoogleCloudVisionV1p2beta1ImagePropertiesSchema = type({
  'dominantColors?': GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema.describe(
    'If present, dominant colors completed successfully.',
  ),
})
  .describe('Stores image properties, such as dominant colors.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1ImageProperties' })

export type GoogleCloudVisionV1p2beta1ImageProperties =
  typeof GoogleCloudVisionV1p2beta1ImagePropertiesSchema.infer

export const GoogleCloudVisionV1p2beta1LocationInfoSchema = type({
  'latLng?': LatLngSchema.describe('lat/long location coordinates.'),
})
  .describe('Detected entity location information.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1LocationInfo' })

export type GoogleCloudVisionV1p2beta1LocationInfo =
  typeof GoogleCloudVisionV1p2beta1LocationInfoSchema.infer

export const GoogleCloudVisionV1p2beta1PropertySchema = type({
  'name?': type('string').describe('Name of the property.'),
  'uint64Value?': type('string').describe('Value of numeric properties.'),
  'value?': type('string').describe('Value of the property.'),
})
  .describe('A `Property` consists of a user-supplied name/value pair.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Property' })

export type GoogleCloudVisionV1p2beta1Property =
  typeof GoogleCloudVisionV1p2beta1PropertySchema.infer

export const GoogleCloudVisionV1p2beta1EntityAnnotationSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
    ),
  'description?': type('string').describe(
    'Entity textual description, expressed in its `locale` language.',
  ),
  'locale?': type('string').describe(
    'The language code for the locale in which the entity textual `description` is expressed.',
  ),
  'locations?': type(GoogleCloudVisionV1p2beta1LocationInfoSchema)
    .array()
    .describe(
      'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    ),
  'mid?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'properties?': type(GoogleCloudVisionV1p2beta1PropertySchema)
    .array()
    .describe(
      'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Overall score of the result. Range [0, 1].'),
  'topicality?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    ),
})
  .describe('Set of detected entity features.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1EntityAnnotation' })

export type GoogleCloudVisionV1p2beta1EntityAnnotation =
  typeof GoogleCloudVisionV1p2beta1EntityAnnotationSchema.infer

export const GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    'Image region to which this object belongs. This must be populated.',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Set of detected objects with bounding boxes.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation =
  typeof GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema.infer

export const GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema = type({
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Prediction for what the object in the bounding box is.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation =
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema.infer

export const GoogleCloudVisionV1p2beta1ProductKeyValueSchema = type({
  'key?': type('string').describe(
    'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
  'value?': type('string').describe(
    'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
})
  .describe('A product label represented as a key-value pair.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1ProductKeyValue' })

export type GoogleCloudVisionV1p2beta1ProductKeyValue =
  typeof GoogleCloudVisionV1p2beta1ProductKeyValueSchema.infer

export const GoogleCloudVisionV1p2beta1ProductSchema = type({
  'description?': type('string').describe(
    'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
  ),
  'displayName?': type('string').describe(
    'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
  ),
  'name?': type('string').describe(
    'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
  ),
  'productCategory?': type('string').describe(
    'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
  ),
  'productLabels?': type(GoogleCloudVisionV1p2beta1ProductKeyValueSchema)
    .array()
    .describe(
      'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    ),
})
  .describe('A Product contains ReferenceImages.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1Product' })

export type GoogleCloudVisionV1p2beta1Product = typeof GoogleCloudVisionV1p2beta1ProductSchema.infer

export const GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema = type({
  'image?': type('string').describe(
    'The resource name of the image from the product that is the closest match to the query.',
  ),
  'product?': GoogleCloudVisionV1p2beta1ProductSchema.describe('The Product.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    ),
})
  .describe('Information about a product.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsResult =
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema.infer

export const GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p2beta1BoundingPolySchema.describe(
    'The bounding polygon around the product detected in the query image.',
  ),
  'objectAnnotations?': type(GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema)
    .array()
    .describe('List of generic predictions for the object in the bounding box.'),
  'results?': type(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema)
    .array()
    .describe('List of results, one for each product match.'),
})
  .describe('Information about the products similar to a single product in a query image.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult =
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema.infer

export const GoogleCloudVisionV1p2beta1ProductSearchResultsSchema = type({
  'indexTime?': type('string').describe(
    'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
  ),
  'productGroupedResults?': type(GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema)
    .array()
    .describe(
      'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    ),
  'results?': type(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema)
    .array()
    .describe('List of results, one for each product match.'),
})
  .describe('Results for a product search request.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResults' })

export type GoogleCloudVisionV1p2beta1ProductSearchResults =
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsSchema.infer

export const GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema = type({
  'adult?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
  ),
  'medical?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood that this is a medical image.'),
  'racy?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
  ),
  'spoof?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
  ),
  'violence?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
  ),
})
  .describe(
    'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  )
  .configure({ ref: 'GoogleCloudVisionV1p2beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p2beta1SafeSearchAnnotation =
  typeof GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema.infer

export const GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema = type({
  'label?': type('string').describe('Label for extra metadata.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Label to provide extra metadata for the web detection.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebLabel =
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema.infer

export const GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema = type({
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the image.'),
  'url?': type('string').describe('The result image URL.'),
})
  .describe('Metadata for online images.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebImage =
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema.infer

export const GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema = type({
  'fullMatchingImages?': type(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
    .array()
    .describe('Fully matching images on the page. Can include resized copies of the query image.'),
  'pageTitle?': type('string').describe('Title for the web page, may contain HTML markups.'),
  'partialMatchingImages?': type(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the web page.'),
  'url?': type('string').describe('The result web page URL.'),
})
  .describe('Metadata for web pages.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebPage =
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema.infer

export const GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema = type({
  'description?': type('string').describe('Canonical description of the entity, in English.'),
  'entityId?': type('string').describe('Opaque entity ID.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    ),
})
  .describe('Entity deduced from similar images on the Internet.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebEntity =
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema.infer

export const GoogleCloudVisionV1p2beta1WebDetectionSchema = type({
  'bestGuessLabels?': type(GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema)
    .array()
    .describe(
      "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    ),
  'fullMatchingImages?': type(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Fully matching images from the Internet. Can include resized copies of the query image.',
    ),
  'pagesWithMatchingImages?': type(GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema)
    .array()
    .describe('Web pages containing the matching images from the Internet.'),
  'partialMatchingImages?': type(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'visuallySimilarImages?': type(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
    .array()
    .describe('The visually similar image results.'),
  'webEntities?': type(GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema)
    .array()
    .describe('Deduced entities from similar images on the Internet.'),
})
  .describe('Relevant information for the image from the Internet.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1WebDetection' })

export type GoogleCloudVisionV1p2beta1WebDetection =
  typeof GoogleCloudVisionV1p2beta1WebDetectionSchema.infer

export const GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema = type({
  'context?': GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema.describe(
    'If present, contextual information is needed to understand where this image comes from.',
  ),
  'cropHintsAnnotation?': GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema.describe(
    'If present, crop hints have completed successfully.',
  ),
  'error?': StatusSchema.describe(
    'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
  ),
  'faceAnnotations?': type(GoogleCloudVisionV1p2beta1FaceAnnotationSchema)
    .array()
    .describe('If present, face detection has completed successfully.'),
  'fullTextAnnotation?': GoogleCloudVisionV1p2beta1TextAnnotationSchema.describe(
    'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
  ),
  'imagePropertiesAnnotation?': GoogleCloudVisionV1p2beta1ImagePropertiesSchema.describe(
    'If present, image properties were extracted successfully.',
  ),
  'labelAnnotations?': type(GoogleCloudVisionV1p2beta1EntityAnnotationSchema)
    .array()
    .describe('If present, label detection has completed successfully.'),
  'landmarkAnnotations?': type(GoogleCloudVisionV1p2beta1EntityAnnotationSchema)
    .array()
    .describe('If present, landmark detection has completed successfully.'),
  'localizedObjectAnnotations?': type(GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema)
    .array()
    .describe(
      'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    ),
  'logoAnnotations?': type(GoogleCloudVisionV1p2beta1EntityAnnotationSchema)
    .array()
    .describe('If present, logo detection has completed successfully.'),
  'productSearchResults?': GoogleCloudVisionV1p2beta1ProductSearchResultsSchema.describe(
    'If present, product search has completed successfully.',
  ),
  'safeSearchAnnotation?': GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema.describe(
    'If present, safe-search annotation has completed successfully.',
  ),
  'textAnnotations?': type(GoogleCloudVisionV1p2beta1EntityAnnotationSchema)
    .array()
    .describe('If present, text (OCR) detection has completed successfully.'),
  'webDetection?': GoogleCloudVisionV1p2beta1WebDetectionSchema.describe(
    'If present, web detection has completed successfully.',
  ),
})
  .describe('Response to an image annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p2beta1AnnotateImageResponse =
  typeof GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema.infer

export const GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema = type({
  'error?': StatusSchema.describe(
    'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
  ),
  'inputConfig?': GoogleCloudVisionV1p2beta1InputConfigSchema.describe(
    'Information about the file for which this response is generated.',
  ),
  'responses?': type(GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema)
    .array()
    .describe(
      'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    ),
  'totalPages?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This field gives the total number of pages in the file.',
  ),
})
  .describe(
    'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p2beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p2beta1AnnotateFileResponse =
  typeof GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema.infer

export const GoogleCloudVisionV1p2beta1GcsDestinationSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
  ),
})
  .describe('The Google Cloud Storage location where the output will be written to.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1GcsDestination' })

export type GoogleCloudVisionV1p2beta1GcsDestination =
  typeof GoogleCloudVisionV1p2beta1GcsDestinationSchema.infer

export const GoogleCloudVisionV1p2beta1OutputConfigSchema = type({
  'batchSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
  ),
  'gcsDestination?': GoogleCloudVisionV1p2beta1GcsDestinationSchema.describe(
    'The Google Cloud Storage location to write the output(s) to.',
  ),
})
  .describe('The desired output location and metadata.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1OutputConfig' })

export type GoogleCloudVisionV1p2beta1OutputConfig =
  typeof GoogleCloudVisionV1p2beta1OutputConfigSchema.infer

export const GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema = type({
  'outputConfig?': GoogleCloudVisionV1p2beta1OutputConfigSchema.describe(
    'The output location and metadata from AsyncAnnotateFileRequest.',
  ),
})
  .describe('The response for a single offline file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse =
  typeof GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema.infer

export const GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema = type({
  'responses?': type(GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema)
    .array()
    .describe(
      'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    ),
})
  .describe('Response to an async batch file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse =
  typeof GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema.infer

export const GoogleCloudVisionV1p2beta1OperationMetadataSchema = type({
  'createTime?': type('string').describe('The time when the batch request was received.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATED' | 'RUNNING' | 'DONE' | 'CANCELLED'").describe(
    'Current state of the batch operation.',
  ),
  'updateTime?': type('string').describe('The time when the operation result was last updated.'),
})
  .describe('Contains metadata for the BatchAnnotateImages operation.')
  .configure({ ref: 'GoogleCloudVisionV1p2beta1OperationMetadata' })

export type GoogleCloudVisionV1p2beta1OperationMetadata =
  typeof GoogleCloudVisionV1p2beta1OperationMetadataSchema.infer

export const GoogleCloudVisionV1p3beta1GcsSourceSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
  ),
})
  .describe('The Google Cloud Storage location where the input will be read from.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1GcsSource' })

export type GoogleCloudVisionV1p3beta1GcsSource =
  typeof GoogleCloudVisionV1p3beta1GcsSourceSchema.infer

export const GoogleCloudVisionV1p3beta1InputConfigSchema = type({
  'content?': type('string').describe(
    'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
  ),
  'gcsSource?': GoogleCloudVisionV1p3beta1GcsSourceSchema.describe(
    'The Google Cloud Storage location to read the input from.',
  ),
  'mimeType?': type('string').describe(
    'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
  ),
})
  .describe('The desired input location and metadata.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1InputConfig' })

export type GoogleCloudVisionV1p3beta1InputConfig =
  typeof GoogleCloudVisionV1p3beta1InputConfigSchema.infer

export const GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema = type({
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
  ),
  'uri?': type('string').describe('The URI of the file used to produce the image.'),
})
  .describe(
    'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p3beta1ImageAnnotationContext =
  typeof GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema.infer

export const GoogleCloudVisionV1p3beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1NormalizedVertex' })

export type GoogleCloudVisionV1p3beta1NormalizedVertex =
  typeof GoogleCloudVisionV1p3beta1NormalizedVertexSchema.infer

export const GoogleCloudVisionV1p3beta1VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate.',
  ),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Vertex' })

export type GoogleCloudVisionV1p3beta1Vertex = typeof GoogleCloudVisionV1p3beta1VertexSchema.infer

export const GoogleCloudVisionV1p3beta1BoundingPolySchema = type({
  'normalizedVertices?': type(GoogleCloudVisionV1p3beta1NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
  'vertices?': type(GoogleCloudVisionV1p3beta1VertexSchema)
    .array()
    .describe('The bounding polygon vertices.'),
})
  .describe('A bounding polygon for the detected image annotation.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1BoundingPoly' })

export type GoogleCloudVisionV1p3beta1BoundingPoly =
  typeof GoogleCloudVisionV1p3beta1BoundingPolySchema.infer

export const GoogleCloudVisionV1p3beta1CropHintSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of this being a salient region. Range [0, 1].'),
  'importanceFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fraction of importance of this salient region with respect to the original image.'),
})
  .describe('Single crop hint that is used to generate a new crop when serving an image.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1CropHint' })

export type GoogleCloudVisionV1p3beta1CropHint =
  typeof GoogleCloudVisionV1p3beta1CropHintSchema.infer

export const GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema = type({
  'cropHints?': type(GoogleCloudVisionV1p3beta1CropHintSchema)
    .array()
    .describe('Crop hint results.'),
})
  .describe('Set of crop hints that are used to generate new crops when serving images.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p3beta1CropHintsAnnotation =
  typeof GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema.infer

export const GoogleCloudVisionV1p3beta1PositionSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
  'z?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Z coordinate (or depth).'),
})
  .describe(
    'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Position' })

export type GoogleCloudVisionV1p3beta1Position =
  typeof GoogleCloudVisionV1p3beta1PositionSchema.infer

export const GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema = type({
  'position?': GoogleCloudVisionV1p3beta1PositionSchema.describe('Face landmark position.'),
  'type?': type
    .enumerated(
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
    )
    .describe('Face landmark type.'),
})
  .describe('A face-specific landmark (for example, a face feature).')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p3beta1FaceAnnotationLandmark =
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema.infer

export const GoogleCloudVisionV1p3beta1FaceAnnotationSchema = type({
  'angerLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Anger likelihood.'),
  'blurredLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Blurred likelihood.'),
  'boundingPoly?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
  ),
  'detectionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detection confidence. Range [0, 1].'),
  'fdBoundingPoly?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
  ),
  'headwearLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Headwear likelihood.'),
  'joyLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Joy likelihood.'),
  'landmarkingConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Face landmarking confidence. Range [0, 1].'),
  'landmarks?': type(GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema)
    .array()
    .describe('Detected face landmarks.'),
  'panAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    ),
  'rollAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    ),
  'sorrowLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Sorrow likelihood.'),
  'surpriseLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Surprise likelihood.'),
  'tiltAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    ),
  'underExposedLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Under-exposed likelihood.'),
})
  .describe('A face annotation object contains the results of face detection.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1FaceAnnotation' })

export type GoogleCloudVisionV1p3beta1FaceAnnotation =
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationSchema.infer

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema = type({
  'isPrefix?': type('boolean').describe('True if break prepends the element.'),
  'type?': type(
    "'UNKNOWN' | 'SPACE' | 'SURE_SPACE' | 'EOL_SURE_SPACE' | 'HYPHEN' | 'LINE_BREAK'",
  ).describe('Detected break type.'),
})
  .describe('Detected start or end of a structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak =
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema.infer

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of detected language. Range [0, 1].'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Detected language for a structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage =
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema.infer

export const GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema = type({
  'detectedBreak?': GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema.describe(
    'Detected start or end of a text segment.',
  ),
  'detectedLanguages?': type(GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
})
  .describe('Additional information detected on the structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p3beta1TextAnnotationTextProperty =
  typeof GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.infer

export const GoogleCloudVisionV1p3beta1SymbolSchema = type({
  'boundingBox?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the symbol. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the symbol.',
  ),
  'text?': type('string').describe('The actual UTF-8 representation of the symbol.'),
})
  .describe('A single symbol representation.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Symbol' })

export type GoogleCloudVisionV1p3beta1Symbol = typeof GoogleCloudVisionV1p3beta1SymbolSchema.infer

export const GoogleCloudVisionV1p3beta1WordSchema = type({
  'boundingBox?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the word. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the word.',
  ),
  'symbols?': type(GoogleCloudVisionV1p3beta1SymbolSchema)
    .array()
    .describe(
      'List of symbols in the word. The order of the symbols follows the natural reading order.',
    ),
})
  .describe('A word representation.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Word' })

export type GoogleCloudVisionV1p3beta1Word = typeof GoogleCloudVisionV1p3beta1WordSchema.infer

export const GoogleCloudVisionV1p3beta1ParagraphSchema = type({
  'boundingBox?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the paragraph. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the paragraph.',
  ),
  'words?': type(GoogleCloudVisionV1p3beta1WordSchema)
    .array()
    .describe('List of all words in this paragraph.'),
})
  .describe('Structural unit of text representing a number of words in certain order.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Paragraph' })

export type GoogleCloudVisionV1p3beta1Paragraph =
  typeof GoogleCloudVisionV1p3beta1ParagraphSchema.infer

export const GoogleCloudVisionV1p3beta1BlockSchema = type({
  'blockType?': type("'UNKNOWN' | 'TEXT' | 'TABLE' | 'PICTURE' | 'RULER' | 'BARCODE'").describe(
    'Detected block type (text, image etc) for this block.',
  ),
  'boundingBox?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the block. Range [0, 1].'),
  'paragraphs?': type(GoogleCloudVisionV1p3beta1ParagraphSchema)
    .array()
    .describe('List of paragraphs in this block (if this blocks is of type text).'),
  'property?': GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the block.',
  ),
})
  .describe('Logical element on the page.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Block' })

export type GoogleCloudVisionV1p3beta1Block = typeof GoogleCloudVisionV1p3beta1BlockSchema.infer

export const GoogleCloudVisionV1p3beta1PageSchema = type({
  'blocks?': type(GoogleCloudVisionV1p3beta1BlockSchema)
    .array()
    .describe('List of blocks of text, images etc on this page.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the page. Range [0, 1].'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
  'property?': GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected on the page.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
})
  .describe('Detected page from OCR.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Page' })

export type GoogleCloudVisionV1p3beta1Page = typeof GoogleCloudVisionV1p3beta1PageSchema.infer

export const GoogleCloudVisionV1p3beta1TextAnnotationSchema = type({
  'pages?': type(GoogleCloudVisionV1p3beta1PageSchema)
    .array()
    .describe('List of pages detected by OCR.'),
  'text?': type('string').describe('UTF-8 text detected on the pages.'),
})
  .describe(
    'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotation' })

export type GoogleCloudVisionV1p3beta1TextAnnotation =
  typeof GoogleCloudVisionV1p3beta1TextAnnotationSchema.infer

export const GoogleCloudVisionV1p3beta1ColorInfoSchema = type({
  'color?': ColorSchema.describe('RGB components of the color.'),
  'pixelFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The fraction of pixels the color occupies in the image. Value in range [0, 1].'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Image-specific score for this color. Value in range [0, 1].'),
})
  .describe(
    'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ColorInfo' })

export type GoogleCloudVisionV1p3beta1ColorInfo =
  typeof GoogleCloudVisionV1p3beta1ColorInfoSchema.infer

export const GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema = type({
  'colors?': type(GoogleCloudVisionV1p3beta1ColorInfoSchema)
    .array()
    .describe('RGB color values with their score and pixel fraction.'),
})
  .describe('Set of dominant colors and their corresponding scores.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p3beta1DominantColorsAnnotation =
  typeof GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema.infer

export const GoogleCloudVisionV1p3beta1ImagePropertiesSchema = type({
  'dominantColors?': GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema.describe(
    'If present, dominant colors completed successfully.',
  ),
})
  .describe('Stores image properties, such as dominant colors.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ImageProperties' })

export type GoogleCloudVisionV1p3beta1ImageProperties =
  typeof GoogleCloudVisionV1p3beta1ImagePropertiesSchema.infer

export const GoogleCloudVisionV1p3beta1LocationInfoSchema = type({
  'latLng?': LatLngSchema.describe('lat/long location coordinates.'),
})
  .describe('Detected entity location information.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1LocationInfo' })

export type GoogleCloudVisionV1p3beta1LocationInfo =
  typeof GoogleCloudVisionV1p3beta1LocationInfoSchema.infer

export const GoogleCloudVisionV1p3beta1PropertySchema = type({
  'name?': type('string').describe('Name of the property.'),
  'uint64Value?': type('string').describe('Value of numeric properties.'),
  'value?': type('string').describe('Value of the property.'),
})
  .describe('A `Property` consists of a user-supplied name/value pair.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Property' })

export type GoogleCloudVisionV1p3beta1Property =
  typeof GoogleCloudVisionV1p3beta1PropertySchema.infer

export const GoogleCloudVisionV1p3beta1EntityAnnotationSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
    ),
  'description?': type('string').describe(
    'Entity textual description, expressed in its `locale` language.',
  ),
  'locale?': type('string').describe(
    'The language code for the locale in which the entity textual `description` is expressed.',
  ),
  'locations?': type(GoogleCloudVisionV1p3beta1LocationInfoSchema)
    .array()
    .describe(
      'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    ),
  'mid?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'properties?': type(GoogleCloudVisionV1p3beta1PropertySchema)
    .array()
    .describe(
      'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Overall score of the result. Range [0, 1].'),
  'topicality?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    ),
})
  .describe('Set of detected entity features.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1EntityAnnotation' })

export type GoogleCloudVisionV1p3beta1EntityAnnotation =
  typeof GoogleCloudVisionV1p3beta1EntityAnnotationSchema.infer

export const GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    'Image region to which this object belongs. This must be populated.',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Set of detected objects with bounding boxes.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation =
  typeof GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema.infer

export const GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema = type({
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Prediction for what the object in the bounding box is.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation =
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema.infer

export const GoogleCloudVisionV1p3beta1ProductKeyValueSchema = type({
  'key?': type('string').describe(
    'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
  'value?': type('string').describe(
    'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
})
  .describe('A product label represented as a key-value pair.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ProductKeyValue' })

export type GoogleCloudVisionV1p3beta1ProductKeyValue =
  typeof GoogleCloudVisionV1p3beta1ProductKeyValueSchema.infer

export const GoogleCloudVisionV1p3beta1ProductSchema = type({
  'description?': type('string').describe(
    'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
  ),
  'displayName?': type('string').describe(
    'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
  ),
  'name?': type('string').describe(
    'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
  ),
  'productCategory?': type('string').describe(
    'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
  ),
  'productLabels?': type(GoogleCloudVisionV1p3beta1ProductKeyValueSchema)
    .array()
    .describe(
      'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    ),
})
  .describe('A Product contains ReferenceImages.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1Product' })

export type GoogleCloudVisionV1p3beta1Product = typeof GoogleCloudVisionV1p3beta1ProductSchema.infer

export const GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema = type({
  'image?': type('string').describe(
    'The resource name of the image from the product that is the closest match to the query.',
  ),
  'product?': GoogleCloudVisionV1p3beta1ProductSchema.describe('The Product.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    ),
})
  .describe('Information about a product.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsResult =
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema.infer

export const GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p3beta1BoundingPolySchema.describe(
    'The bounding polygon around the product detected in the query image.',
  ),
  'objectAnnotations?': type(GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema)
    .array()
    .describe('List of generic predictions for the object in the bounding box.'),
  'results?': type(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema)
    .array()
    .describe('List of results, one for each product match.'),
})
  .describe('Information about the products similar to a single product in a query image.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult =
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema.infer

export const GoogleCloudVisionV1p3beta1ProductSearchResultsSchema = type({
  'indexTime?': type('string').describe(
    'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
  ),
  'productGroupedResults?': type(GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema)
    .array()
    .describe(
      'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    ),
  'results?': type(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema)
    .array()
    .describe('List of results, one for each product match.'),
})
  .describe('Results for a product search request.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResults' })

export type GoogleCloudVisionV1p3beta1ProductSearchResults =
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsSchema.infer

export const GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema = type({
  'adult?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
  ),
  'medical?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood that this is a medical image.'),
  'racy?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
  ),
  'spoof?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
  ),
  'violence?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
  ),
})
  .describe(
    'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p3beta1SafeSearchAnnotation =
  typeof GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema.infer

export const GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema = type({
  'label?': type('string').describe('Label for extra metadata.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Label to provide extra metadata for the web detection.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebLabel =
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema.infer

export const GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema = type({
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the image.'),
  'url?': type('string').describe('The result image URL.'),
})
  .describe('Metadata for online images.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebImage =
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema.infer

export const GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema = type({
  'fullMatchingImages?': type(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
    .array()
    .describe('Fully matching images on the page. Can include resized copies of the query image.'),
  'pageTitle?': type('string').describe('Title for the web page, may contain HTML markups.'),
  'partialMatchingImages?': type(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the web page.'),
  'url?': type('string').describe('The result web page URL.'),
})
  .describe('Metadata for web pages.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebPage =
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema.infer

export const GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema = type({
  'description?': type('string').describe('Canonical description of the entity, in English.'),
  'entityId?': type('string').describe('Opaque entity ID.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    ),
})
  .describe('Entity deduced from similar images on the Internet.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebEntity =
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema.infer

export const GoogleCloudVisionV1p3beta1WebDetectionSchema = type({
  'bestGuessLabels?': type(GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema)
    .array()
    .describe(
      "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    ),
  'fullMatchingImages?': type(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Fully matching images from the Internet. Can include resized copies of the query image.',
    ),
  'pagesWithMatchingImages?': type(GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema)
    .array()
    .describe('Web pages containing the matching images from the Internet.'),
  'partialMatchingImages?': type(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'visuallySimilarImages?': type(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
    .array()
    .describe('The visually similar image results.'),
  'webEntities?': type(GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema)
    .array()
    .describe('Deduced entities from similar images on the Internet.'),
})
  .describe('Relevant information for the image from the Internet.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1WebDetection' })

export type GoogleCloudVisionV1p3beta1WebDetection =
  typeof GoogleCloudVisionV1p3beta1WebDetectionSchema.infer

export const GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema = type({
  'context?': GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema.describe(
    'If present, contextual information is needed to understand where this image comes from.',
  ),
  'cropHintsAnnotation?': GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema.describe(
    'If present, crop hints have completed successfully.',
  ),
  'error?': StatusSchema.describe(
    'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
  ),
  'faceAnnotations?': type(GoogleCloudVisionV1p3beta1FaceAnnotationSchema)
    .array()
    .describe('If present, face detection has completed successfully.'),
  'fullTextAnnotation?': GoogleCloudVisionV1p3beta1TextAnnotationSchema.describe(
    'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
  ),
  'imagePropertiesAnnotation?': GoogleCloudVisionV1p3beta1ImagePropertiesSchema.describe(
    'If present, image properties were extracted successfully.',
  ),
  'labelAnnotations?': type(GoogleCloudVisionV1p3beta1EntityAnnotationSchema)
    .array()
    .describe('If present, label detection has completed successfully.'),
  'landmarkAnnotations?': type(GoogleCloudVisionV1p3beta1EntityAnnotationSchema)
    .array()
    .describe('If present, landmark detection has completed successfully.'),
  'localizedObjectAnnotations?': type(GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema)
    .array()
    .describe(
      'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    ),
  'logoAnnotations?': type(GoogleCloudVisionV1p3beta1EntityAnnotationSchema)
    .array()
    .describe('If present, logo detection has completed successfully.'),
  'productSearchResults?': GoogleCloudVisionV1p3beta1ProductSearchResultsSchema.describe(
    'If present, product search has completed successfully.',
  ),
  'safeSearchAnnotation?': GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema.describe(
    'If present, safe-search annotation has completed successfully.',
  ),
  'textAnnotations?': type(GoogleCloudVisionV1p3beta1EntityAnnotationSchema)
    .array()
    .describe('If present, text (OCR) detection has completed successfully.'),
  'webDetection?': GoogleCloudVisionV1p3beta1WebDetectionSchema.describe(
    'If present, web detection has completed successfully.',
  ),
})
  .describe('Response to an image annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p3beta1AnnotateImageResponse =
  typeof GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema.infer

export const GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema = type({
  'error?': StatusSchema.describe(
    'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
  ),
  'inputConfig?': GoogleCloudVisionV1p3beta1InputConfigSchema.describe(
    'Information about the file for which this response is generated.',
  ),
  'responses?': type(GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema)
    .array()
    .describe(
      'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    ),
  'totalPages?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This field gives the total number of pages in the file.',
  ),
})
  .describe(
    'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p3beta1AnnotateFileResponse =
  typeof GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema.infer

export const GoogleCloudVisionV1p3beta1GcsDestinationSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
  ),
})
  .describe('The Google Cloud Storage location where the output will be written to.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1GcsDestination' })

export type GoogleCloudVisionV1p3beta1GcsDestination =
  typeof GoogleCloudVisionV1p3beta1GcsDestinationSchema.infer

export const GoogleCloudVisionV1p3beta1OutputConfigSchema = type({
  'batchSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
  ),
  'gcsDestination?': GoogleCloudVisionV1p3beta1GcsDestinationSchema.describe(
    'The Google Cloud Storage location to write the output(s) to.',
  ),
})
  .describe('The desired output location and metadata.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1OutputConfig' })

export type GoogleCloudVisionV1p3beta1OutputConfig =
  typeof GoogleCloudVisionV1p3beta1OutputConfigSchema.infer

export const GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema = type({
  'outputConfig?': GoogleCloudVisionV1p3beta1OutputConfigSchema.describe(
    'The output location and metadata from AsyncAnnotateFileRequest.',
  ),
})
  .describe('The response for a single offline file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse =
  typeof GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema.infer

export const GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema = type({
  'responses?': type(GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema)
    .array()
    .describe(
      'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    ),
})
  .describe('Response to an async batch file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse =
  typeof GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema.infer

export const GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema = type({
  'endTime?': type('string').describe(
    'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PROCESSING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The current state of the batch operation.'),
  'submitTime?': type('string').describe(
    'The time when the batch request was submitted to the server.',
  ),
})
  .describe(
    'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1BatchOperationMetadata' })

export type GoogleCloudVisionV1p3beta1BatchOperationMetadata =
  typeof GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema.infer

export const GoogleCloudVisionV1p3beta1ReferenceImageSchema = type({
  'boundingPolys?': type(GoogleCloudVisionV1p3beta1BoundingPolySchema)
    .array()
    .describe(
      'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
    ),
  'name?': type('string').describe(
    'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
  ),
  'uri?': type('string').describe(
    'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
  ),
})
  .describe(
    'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ReferenceImage' })

export type GoogleCloudVisionV1p3beta1ReferenceImage =
  typeof GoogleCloudVisionV1p3beta1ReferenceImageSchema.infer

export const GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema = type({
  'referenceImages?': type(GoogleCloudVisionV1p3beta1ReferenceImageSchema)
    .array()
    .describe('The list of reference_images that are imported successfully.'),
  'statuses?': type(StatusSchema)
    .array()
    .describe(
      'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
    ),
})
  .describe(
    'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p3beta1ImportProductSetsResponse' })

export type GoogleCloudVisionV1p3beta1ImportProductSetsResponse =
  typeof GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema.infer

export const GoogleCloudVisionV1p3beta1OperationMetadataSchema = type({
  'createTime?': type('string').describe('The time when the batch request was received.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATED' | 'RUNNING' | 'DONE' | 'CANCELLED'").describe(
    'Current state of the batch operation.',
  ),
  'updateTime?': type('string').describe('The time when the operation result was last updated.'),
})
  .describe('Contains metadata for the BatchAnnotateImages operation.')
  .configure({ ref: 'GoogleCloudVisionV1p3beta1OperationMetadata' })

export type GoogleCloudVisionV1p3beta1OperationMetadata =
  typeof GoogleCloudVisionV1p3beta1OperationMetadataSchema.infer

export const GoogleCloudVisionV1p4beta1GcsSourceSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
  ),
})
  .describe('The Google Cloud Storage location where the input will be read from.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1GcsSource' })

export type GoogleCloudVisionV1p4beta1GcsSource =
  typeof GoogleCloudVisionV1p4beta1GcsSourceSchema.infer

export const GoogleCloudVisionV1p4beta1InputConfigSchema = type({
  'content?': type('string').describe(
    'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
  ),
  'gcsSource?': GoogleCloudVisionV1p4beta1GcsSourceSchema.describe(
    'The Google Cloud Storage location to read the input from.',
  ),
  'mimeType?': type('string').describe(
    'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
  ),
})
  .describe('The desired input location and metadata.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1InputConfig' })

export type GoogleCloudVisionV1p4beta1InputConfig =
  typeof GoogleCloudVisionV1p4beta1InputConfigSchema.infer

export const GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema = type({
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
  ),
  'uri?': type('string').describe('The URI of the file used to produce the image.'),
})
  .describe(
    'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p4beta1ImageAnnotationContext =
  typeof GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema.infer

export const GoogleCloudVisionV1p4beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1NormalizedVertex' })

export type GoogleCloudVisionV1p4beta1NormalizedVertex =
  typeof GoogleCloudVisionV1p4beta1NormalizedVertexSchema.infer

export const GoogleCloudVisionV1p4beta1VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate.',
  ),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Vertex' })

export type GoogleCloudVisionV1p4beta1Vertex = typeof GoogleCloudVisionV1p4beta1VertexSchema.infer

export const GoogleCloudVisionV1p4beta1BoundingPolySchema = type({
  'normalizedVertices?': type(GoogleCloudVisionV1p4beta1NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
  'vertices?': type(GoogleCloudVisionV1p4beta1VertexSchema)
    .array()
    .describe('The bounding polygon vertices.'),
})
  .describe('A bounding polygon for the detected image annotation.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1BoundingPoly' })

export type GoogleCloudVisionV1p4beta1BoundingPoly =
  typeof GoogleCloudVisionV1p4beta1BoundingPolySchema.infer

export const GoogleCloudVisionV1p4beta1CropHintSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of this being a salient region. Range [0, 1].'),
  'importanceFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fraction of importance of this salient region with respect to the original image.'),
})
  .describe('Single crop hint that is used to generate a new crop when serving an image.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1CropHint' })

export type GoogleCloudVisionV1p4beta1CropHint =
  typeof GoogleCloudVisionV1p4beta1CropHintSchema.infer

export const GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema = type({
  'cropHints?': type(GoogleCloudVisionV1p4beta1CropHintSchema)
    .array()
    .describe('Crop hint results.'),
})
  .describe('Set of crop hints that are used to generate new crops when serving images.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p4beta1CropHintsAnnotation =
  typeof GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema.infer

export const GoogleCloudVisionV1p4beta1PositionSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
  'z?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Z coordinate (or depth).'),
})
  .describe(
    'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Position' })

export type GoogleCloudVisionV1p4beta1Position =
  typeof GoogleCloudVisionV1p4beta1PositionSchema.infer

export const GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema = type({
  'position?': GoogleCloudVisionV1p4beta1PositionSchema.describe('Face landmark position.'),
  'type?': type
    .enumerated(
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
    )
    .describe('Face landmark type.'),
})
  .describe('A face-specific landmark (for example, a face feature).')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p4beta1FaceAnnotationLandmark =
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema.infer

export const GoogleCloudVisionV1p4beta1CelebritySchema = type({
  'description?': type('string').describe("The Celebrity's description."),
  'displayName?': type('string').describe("The Celebrity's display name."),
  'name?': type('string').describe(
    'The resource name of the preloaded Celebrity. Has the format `builtin/{mid}`.',
  ),
})
  .describe('A Celebrity is a group of Faces with an identity.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Celebrity' })

export type GoogleCloudVisionV1p4beta1Celebrity =
  typeof GoogleCloudVisionV1p4beta1CelebritySchema.infer

export const GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema = type({
  'celebrity?': GoogleCloudVisionV1p4beta1CelebritySchema.describe(
    'The Celebrity that this face was matched to.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Recognition confidence. Range [0, 1].'),
})
  .describe("Information about a face's identity.")
  .configure({ ref: 'GoogleCloudVisionV1p4beta1FaceRecognitionResult' })

export type GoogleCloudVisionV1p4beta1FaceRecognitionResult =
  typeof GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema.infer

export const GoogleCloudVisionV1p4beta1FaceAnnotationSchema = type({
  'angerLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Anger likelihood.'),
  'blurredLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Blurred likelihood.'),
  'boundingPoly?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
  ),
  'detectionConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detection confidence. Range [0, 1].'),
  'fdBoundingPoly?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
  ),
  'headwearLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Headwear likelihood.'),
  'joyLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Joy likelihood.'),
  'landmarkingConfidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Face landmarking confidence. Range [0, 1].'),
  'landmarks?': type(GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema)
    .array()
    .describe('Detected face landmarks.'),
  'panAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    ),
  'recognitionResult?': type(GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema)
    .array()
    .describe(
      'Additional recognition information. Only computed if image_context.face_recognition_params is provided, **and** a match is found to a Celebrity in the input CelebritySet. This field is sorted in order of decreasing confidence values.',
    ),
  'rollAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    ),
  'sorrowLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Sorrow likelihood.'),
  'surpriseLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Surprise likelihood.'),
  'tiltAngle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    ),
  'underExposedLikelihood?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Under-exposed likelihood.'),
})
  .describe('A face annotation object contains the results of face detection.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1FaceAnnotation' })

export type GoogleCloudVisionV1p4beta1FaceAnnotation =
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationSchema.infer

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema = type({
  'isPrefix?': type('boolean').describe('True if break prepends the element.'),
  'type?': type(
    "'UNKNOWN' | 'SPACE' | 'SURE_SPACE' | 'EOL_SURE_SPACE' | 'HYPHEN' | 'LINE_BREAK'",
  ).describe('Detected break type.'),
})
  .describe('Detected start or end of a structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak =
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema.infer

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of detected language. Range [0, 1].'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Detected language for a structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage =
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema.infer

export const GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema = type({
  'detectedBreak?': GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema.describe(
    'Detected start or end of a text segment.',
  ),
  'detectedLanguages?': type(GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
})
  .describe('Additional information detected on the structural component.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p4beta1TextAnnotationTextProperty =
  typeof GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.infer

export const GoogleCloudVisionV1p4beta1SymbolSchema = type({
  'boundingBox?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the symbol. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the symbol.',
  ),
  'text?': type('string').describe('The actual UTF-8 representation of the symbol.'),
})
  .describe('A single symbol representation.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Symbol' })

export type GoogleCloudVisionV1p4beta1Symbol = typeof GoogleCloudVisionV1p4beta1SymbolSchema.infer

export const GoogleCloudVisionV1p4beta1WordSchema = type({
  'boundingBox?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the word. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the word.',
  ),
  'symbols?': type(GoogleCloudVisionV1p4beta1SymbolSchema)
    .array()
    .describe(
      'List of symbols in the word. The order of the symbols follows the natural reading order.',
    ),
})
  .describe('A word representation.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Word' })

export type GoogleCloudVisionV1p4beta1Word = typeof GoogleCloudVisionV1p4beta1WordSchema.infer

export const GoogleCloudVisionV1p4beta1ParagraphSchema = type({
  'boundingBox?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results for the paragraph. Range [0, 1].'),
  'property?': GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the paragraph.',
  ),
  'words?': type(GoogleCloudVisionV1p4beta1WordSchema)
    .array()
    .describe('List of all words in this paragraph.'),
})
  .describe('Structural unit of text representing a number of words in certain order.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Paragraph' })

export type GoogleCloudVisionV1p4beta1Paragraph =
  typeof GoogleCloudVisionV1p4beta1ParagraphSchema.infer

export const GoogleCloudVisionV1p4beta1BlockSchema = type({
  'blockType?': type("'UNKNOWN' | 'TEXT' | 'TABLE' | 'PICTURE' | 'RULER' | 'BARCODE'").describe(
    'Detected block type (text, image etc) for this block.',
  ),
  'boundingBox?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the block. Range [0, 1].'),
  'paragraphs?': type(GoogleCloudVisionV1p4beta1ParagraphSchema)
    .array()
    .describe('List of paragraphs in this block (if this blocks is of type text).'),
  'property?': GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected for the block.',
  ),
})
  .describe('Logical element on the page.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Block' })

export type GoogleCloudVisionV1p4beta1Block = typeof GoogleCloudVisionV1p4beta1BlockSchema.infer

export const GoogleCloudVisionV1p4beta1PageSchema = type({
  'blocks?': type(GoogleCloudVisionV1p4beta1BlockSchema)
    .array()
    .describe('List of blocks of text, images etc on this page.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of the OCR results on the page. Range [0, 1].'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
  'property?': GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.describe(
    'Additional information detected on the page.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
  ),
})
  .describe('Detected page from OCR.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Page' })

export type GoogleCloudVisionV1p4beta1Page = typeof GoogleCloudVisionV1p4beta1PageSchema.infer

export const GoogleCloudVisionV1p4beta1TextAnnotationSchema = type({
  'pages?': type(GoogleCloudVisionV1p4beta1PageSchema)
    .array()
    .describe('List of pages detected by OCR.'),
  'text?': type('string').describe('UTF-8 text detected on the pages.'),
})
  .describe(
    'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotation' })

export type GoogleCloudVisionV1p4beta1TextAnnotation =
  typeof GoogleCloudVisionV1p4beta1TextAnnotationSchema.infer

export const GoogleCloudVisionV1p4beta1ColorInfoSchema = type({
  'color?': ColorSchema.describe('RGB components of the color.'),
  'pixelFraction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The fraction of pixels the color occupies in the image. Value in range [0, 1].'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Image-specific score for this color. Value in range [0, 1].'),
})
  .describe(
    'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ColorInfo' })

export type GoogleCloudVisionV1p4beta1ColorInfo =
  typeof GoogleCloudVisionV1p4beta1ColorInfoSchema.infer

export const GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema = type({
  'colors?': type(GoogleCloudVisionV1p4beta1ColorInfoSchema)
    .array()
    .describe('RGB color values with their score and pixel fraction.'),
})
  .describe('Set of dominant colors and their corresponding scores.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p4beta1DominantColorsAnnotation =
  typeof GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema.infer

export const GoogleCloudVisionV1p4beta1ImagePropertiesSchema = type({
  'dominantColors?': GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema.describe(
    'If present, dominant colors completed successfully.',
  ),
})
  .describe('Stores image properties, such as dominant colors.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ImageProperties' })

export type GoogleCloudVisionV1p4beta1ImageProperties =
  typeof GoogleCloudVisionV1p4beta1ImagePropertiesSchema.infer

export const GoogleCloudVisionV1p4beta1LocationInfoSchema = type({
  'latLng?': LatLngSchema.describe('lat/long location coordinates.'),
})
  .describe('Detected entity location information.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1LocationInfo' })

export type GoogleCloudVisionV1p4beta1LocationInfo =
  typeof GoogleCloudVisionV1p4beta1LocationInfoSchema.infer

export const GoogleCloudVisionV1p4beta1PropertySchema = type({
  'name?': type('string').describe('Name of the property.'),
  'uint64Value?': type('string').describe('Value of numeric properties.'),
  'value?': type('string').describe('Value of the property.'),
})
  .describe('A `Property` consists of a user-supplied name/value pair.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Property' })

export type GoogleCloudVisionV1p4beta1Property =
  typeof GoogleCloudVisionV1p4beta1PropertySchema.infer

export const GoogleCloudVisionV1p4beta1EntityAnnotationSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
    ),
  'description?': type('string').describe(
    'Entity textual description, expressed in its `locale` language.',
  ),
  'locale?': type('string').describe(
    'The language code for the locale in which the entity textual `description` is expressed.',
  ),
  'locations?': type(GoogleCloudVisionV1p4beta1LocationInfoSchema)
    .array()
    .describe(
      'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    ),
  'mid?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'properties?': type(GoogleCloudVisionV1p4beta1PropertySchema)
    .array()
    .describe(
      'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Overall score of the result. Range [0, 1].'),
  'topicality?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    ),
})
  .describe('Set of detected entity features.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1EntityAnnotation' })

export type GoogleCloudVisionV1p4beta1EntityAnnotation =
  typeof GoogleCloudVisionV1p4beta1EntityAnnotationSchema.infer

export const GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    'Image region to which this object belongs. This must be populated.',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Set of detected objects with bounding boxes.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation =
  typeof GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema.infer

export const GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema = type({
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'mid?': type('string').describe('Object ID that should align with EntityAnnotation mid.'),
  'name?': type('string').describe('Object name, expressed in its `language_code` language.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Score of the result. Range [0, 1].'),
})
  .describe('Prediction for what the object in the bounding box is.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation =
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema.infer

export const GoogleCloudVisionV1p4beta1ProductKeyValueSchema = type({
  'key?': type('string').describe(
    'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
  'value?': type('string').describe(
    'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
  ),
})
  .describe('A product label represented as a key-value pair.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ProductKeyValue' })

export type GoogleCloudVisionV1p4beta1ProductKeyValue =
  typeof GoogleCloudVisionV1p4beta1ProductKeyValueSchema.infer

export const GoogleCloudVisionV1p4beta1ProductSchema = type({
  'description?': type('string').describe(
    'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
  ),
  'displayName?': type('string').describe(
    'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
  ),
  'name?': type('string').describe(
    'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
  ),
  'productCategory?': type('string').describe(
    'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
  ),
  'productLabels?': type(GoogleCloudVisionV1p4beta1ProductKeyValueSchema)
    .array()
    .describe(
      'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    ),
})
  .describe('A Product contains ReferenceImages.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1Product' })

export type GoogleCloudVisionV1p4beta1Product = typeof GoogleCloudVisionV1p4beta1ProductSchema.infer

export const GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema = type({
  'image?': type('string').describe(
    'The resource name of the image from the product that is the closest match to the query.',
  ),
  'product?': GoogleCloudVisionV1p4beta1ProductSchema.describe('The Product.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    ),
})
  .describe('Information about a product.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsResult =
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema.infer

export const GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema = type({
  'boundingPoly?': GoogleCloudVisionV1p4beta1BoundingPolySchema.describe(
    'The bounding polygon around the product detected in the query image.',
  ),
  'objectAnnotations?': type(GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema)
    .array()
    .describe('List of generic predictions for the object in the bounding box.'),
  'results?': type(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema)
    .array()
    .describe('List of results, one for each product match.'),
})
  .describe('Information about the products similar to a single product in a query image.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult =
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema.infer

export const GoogleCloudVisionV1p4beta1ProductSearchResultsSchema = type({
  'indexTime?': type('string').describe(
    'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
  ),
  'productGroupedResults?': type(GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema)
    .array()
    .describe(
      'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    ),
  'results?': type(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema)
    .array()
    .describe('List of results, one for each product match.'),
})
  .describe('Results for a product search request.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResults' })

export type GoogleCloudVisionV1p4beta1ProductSearchResults =
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsSchema.infer

export const GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema = type({
  'adult?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
  ),
  'medical?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood that this is a medical image.'),
  'racy?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
  ),
  'spoof?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
  ),
  'violence?': type(
    "'UNKNOWN' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
  ),
})
  .describe(
    'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p4beta1SafeSearchAnnotation =
  typeof GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema.infer

export const GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema = type({
  'label?': type('string').describe('Label for extra metadata.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Label to provide extra metadata for the web detection.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebLabel =
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema.infer

export const GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema = type({
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the image.'),
  'url?': type('string').describe('The result image URL.'),
})
  .describe('Metadata for online images.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebImage =
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema.infer

export const GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema = type({
  'fullMatchingImages?': type(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
    .array()
    .describe('Fully matching images on the page. Can include resized copies of the query image.'),
  'pageTitle?': type('string').describe('Title for the web page, may contain HTML markups.'),
  'partialMatchingImages?': type(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('(Deprecated) Overall relevancy score for the web page.'),
  'url?': type('string').describe('The result web page URL.'),
})
  .describe('Metadata for web pages.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebPage =
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema.infer

export const GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema = type({
  'description?': type('string').describe('Canonical description of the entity, in English.'),
  'entityId?': type('string').describe('Opaque entity ID.'),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    ),
})
  .describe('Entity deduced from similar images on the Internet.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebEntity =
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema.infer

export const GoogleCloudVisionV1p4beta1WebDetectionSchema = type({
  'bestGuessLabels?': type(GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema)
    .array()
    .describe(
      "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    ),
  'fullMatchingImages?': type(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Fully matching images from the Internet. Can include resized copies of the query image.',
    ),
  'pagesWithMatchingImages?': type(GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema)
    .array()
    .describe('Web pages containing the matching images from the Internet.'),
  'partialMatchingImages?': type(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
    .array()
    .describe(
      'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    ),
  'visuallySimilarImages?': type(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
    .array()
    .describe('The visually similar image results.'),
  'webEntities?': type(GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema)
    .array()
    .describe('Deduced entities from similar images on the Internet.'),
})
  .describe('Relevant information for the image from the Internet.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1WebDetection' })

export type GoogleCloudVisionV1p4beta1WebDetection =
  typeof GoogleCloudVisionV1p4beta1WebDetectionSchema.infer

export const GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema = type({
  'context?': GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema.describe(
    'If present, contextual information is needed to understand where this image comes from.',
  ),
  'cropHintsAnnotation?': GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema.describe(
    'If present, crop hints have completed successfully.',
  ),
  'error?': StatusSchema.describe(
    'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
  ),
  'faceAnnotations?': type(GoogleCloudVisionV1p4beta1FaceAnnotationSchema)
    .array()
    .describe('If present, face detection has completed successfully.'),
  'fullTextAnnotation?': GoogleCloudVisionV1p4beta1TextAnnotationSchema.describe(
    'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
  ),
  'imagePropertiesAnnotation?': GoogleCloudVisionV1p4beta1ImagePropertiesSchema.describe(
    'If present, image properties were extracted successfully.',
  ),
  'labelAnnotations?': type(GoogleCloudVisionV1p4beta1EntityAnnotationSchema)
    .array()
    .describe('If present, label detection has completed successfully.'),
  'landmarkAnnotations?': type(GoogleCloudVisionV1p4beta1EntityAnnotationSchema)
    .array()
    .describe('If present, landmark detection has completed successfully.'),
  'localizedObjectAnnotations?': type(GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema)
    .array()
    .describe(
      'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    ),
  'logoAnnotations?': type(GoogleCloudVisionV1p4beta1EntityAnnotationSchema)
    .array()
    .describe('If present, logo detection has completed successfully.'),
  'productSearchResults?': GoogleCloudVisionV1p4beta1ProductSearchResultsSchema.describe(
    'If present, product search has completed successfully.',
  ),
  'safeSearchAnnotation?': GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema.describe(
    'If present, safe-search annotation has completed successfully.',
  ),
  'textAnnotations?': type(GoogleCloudVisionV1p4beta1EntityAnnotationSchema)
    .array()
    .describe('If present, text (OCR) detection has completed successfully.'),
  'webDetection?': GoogleCloudVisionV1p4beta1WebDetectionSchema.describe(
    'If present, web detection has completed successfully.',
  ),
})
  .describe('Response to an image annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p4beta1AnnotateImageResponse =
  typeof GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema.infer

export const GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema = type({
  'error?': StatusSchema.describe(
    'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
  ),
  'inputConfig?': GoogleCloudVisionV1p4beta1InputConfigSchema.describe(
    'Information about the file for which this response is generated.',
  ),
  'responses?': type(GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema)
    .array()
    .describe(
      'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    ),
  'totalPages?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This field gives the total number of pages in the file.',
  ),
})
  .describe(
    'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p4beta1AnnotateFileResponse =
  typeof GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema.infer

export const GoogleCloudVisionV1p4beta1GcsDestinationSchema = type({
  'uri?': type('string').describe(
    'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
  ),
})
  .describe('The Google Cloud Storage location where the output will be written to.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1GcsDestination' })

export type GoogleCloudVisionV1p4beta1GcsDestination =
  typeof GoogleCloudVisionV1p4beta1GcsDestinationSchema.infer

export const GoogleCloudVisionV1p4beta1OutputConfigSchema = type({
  'batchSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
  ),
  'gcsDestination?': GoogleCloudVisionV1p4beta1GcsDestinationSchema.describe(
    'The Google Cloud Storage location to write the output(s) to.',
  ),
})
  .describe('The desired output location and metadata.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1OutputConfig' })

export type GoogleCloudVisionV1p4beta1OutputConfig =
  typeof GoogleCloudVisionV1p4beta1OutputConfigSchema.infer

export const GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema = type({
  'outputConfig?': GoogleCloudVisionV1p4beta1OutputConfigSchema.describe(
    'The output location and metadata from AsyncAnnotateFileRequest.',
  ),
})
  .describe('The response for a single offline file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse =
  typeof GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema.infer

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema = type({
  'responses?': type(GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema)
    .array()
    .describe(
      'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    ),
})
  .describe('Response to an async batch file annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse =
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema.infer

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema = type({
  'outputConfig?': GoogleCloudVisionV1p4beta1OutputConfigSchema.describe(
    'The output location and metadata from AsyncBatchAnnotateImagesRequest.',
  ),
})
  .describe('Response to an async batch image annotation request.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse' })

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse =
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema.infer

export const GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema = type({
  'responses?': type(GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema)
    .array()
    .describe(
      'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
    ),
})
  .describe('A list of file annotation responses.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse =
  typeof GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema.infer

export const GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema = type({
  'endTime?': type('string').describe(
    'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PROCESSING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The current state of the batch operation.'),
  'submitTime?': type('string').describe(
    'The time when the batch request was submitted to the server.',
  ),
})
  .describe(
    'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1BatchOperationMetadata' })

export type GoogleCloudVisionV1p4beta1BatchOperationMetadata =
  typeof GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema.infer

export const GoogleCloudVisionV1p4beta1ReferenceImageSchema = type({
  'boundingPolys?': type(GoogleCloudVisionV1p4beta1BoundingPolySchema)
    .array()
    .describe(
      'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
    ),
  'name?': type('string').describe(
    'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
  ),
  'uri?': type('string').describe(
    'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
  ),
})
  .describe(
    'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ReferenceImage' })

export type GoogleCloudVisionV1p4beta1ReferenceImage =
  typeof GoogleCloudVisionV1p4beta1ReferenceImageSchema.infer

export const GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema = type({
  'referenceImages?': type(GoogleCloudVisionV1p4beta1ReferenceImageSchema)
    .array()
    .describe('The list of reference_images that are imported successfully.'),
  'statuses?': type(StatusSchema)
    .array()
    .describe(
      'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
    ),
})
  .describe(
    'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  )
  .configure({ ref: 'GoogleCloudVisionV1p4beta1ImportProductSetsResponse' })

export type GoogleCloudVisionV1p4beta1ImportProductSetsResponse =
  typeof GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema.infer

export const GoogleCloudVisionV1p4beta1OperationMetadataSchema = type({
  'createTime?': type('string').describe('The time when the batch request was received.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATED' | 'RUNNING' | 'DONE' | 'CANCELLED'").describe(
    'Current state of the batch operation.',
  ),
  'updateTime?': type('string').describe('The time when the operation result was last updated.'),
})
  .describe('Contains metadata for the BatchAnnotateImages operation.')
  .configure({ ref: 'GoogleCloudVisionV1p4beta1OperationMetadata' })

export type GoogleCloudVisionV1p4beta1OperationMetadata =
  typeof GoogleCloudVisionV1p4beta1OperationMetadataSchema.infer

export const ReferenceImageSchema = type({
  'boundingPolys?': type(BoundingPolySchema)
    .array()
    .describe(
      'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
    ),
  'name?': type('string').describe(
    'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
  ),
  'uri?': type('string').describe(
    'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
  ),
})
  .describe(
    'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  )
  .configure({ ref: 'ReferenceImage' })

export type ReferenceImage = typeof ReferenceImageSchema.infer

export const ImportProductSetsResponseSchema = type({
  'referenceImages?': type(ReferenceImageSchema)
    .array()
    .describe('The list of reference_images that are imported successfully.'),
  'statuses?': type(StatusSchema)
    .array()
    .describe(
      'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
    ),
})
  .describe(
    'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  )
  .configure({ ref: 'ImportProductSetsResponse' })

export type ImportProductSetsResponse = typeof ImportProductSetsResponseSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
})
  .describe(
    'This resource represents a long-running operation that is the result of a network API call.',
  )
  .configure({ ref: 'Operation' })

export type Operation = typeof OperationSchema.infer

export const OperationMetadataSchema = type({
  'createTime?': type('string').describe('The time when the batch request was received.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATED' | 'RUNNING' | 'DONE' | 'CANCELLED'").describe(
    'Current state of the batch operation.',
  ),
  'updateTime?': type('string').describe('The time when the operation result was last updated.'),
})
  .describe('Contains metadata for the BatchAnnotateImages operation.')
  .configure({ ref: 'OperationMetadata' })

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
