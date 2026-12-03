import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const GcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .meta({ ref: 'GcsSource' })

export type GcsSource = z.infer<typeof GcsSourceSchema>

export const InputConfigSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      })
      .exactOptional(),
    gcsSource: GcsSourceSchema.meta({
      description: 'The Google Cloud Storage location to read the input from.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired input location and metadata.' })
  .meta({ ref: 'InputConfig' })

export type InputConfig = z.infer<typeof InputConfigSchema>

export const ImageAnnotationContextSchema = z
  .object({
    pageNumber: z
      .int32()
      .meta({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'The URI of the file used to produce the image.' })
      .exactOptional(),
  })
  .meta({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .meta({ ref: 'ImageAnnotationContext' })

export type ImageAnnotationContext = z.infer<typeof ImageAnnotationContextSchema>

export const NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'NormalizedVertex' })

export type NormalizedVertex = z.infer<typeof NormalizedVertexSchema>

export const VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.int32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'Vertex' })

export type Vertex = z.infer<typeof VertexSchema>

export const BoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
    vertices: z
      .array(VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })
  .meta({ ref: 'BoundingPoly' })

export type BoundingPoly = z.infer<typeof BoundingPolySchema>

export const CropHintSchema = z
  .object({
    boundingPoly: BoundingPolySchema.meta({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of this being a salient region. Range [0, 1].' })
      .exactOptional(),
    importanceFraction: z
      .float32()
      .meta({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .meta({ ref: 'CropHint' })

export type CropHint = z.infer<typeof CropHintSchema>

export const CropHintsAnnotationSchema = z
  .object({
    cropHints: z.array(CropHintSchema).meta({ description: 'Crop hint results.' }).exactOptional(),
  })
  .meta({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .meta({ ref: 'CropHintsAnnotation' })

export type CropHintsAnnotation = z.infer<typeof CropHintsAnnotationSchema>

export const PositionSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
    z: z.float32().meta({ description: 'Z coordinate (or depth).' }).exactOptional(),
  })
  .meta({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'Position' })

export type Position = z.infer<typeof PositionSchema>

export const LandmarkSchema = z
  .object({
    position: PositionSchema.meta({ description: 'Face landmark position.' }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Face landmark type.' })
      .exactOptional(),
  })
  .meta({ description: 'A face-specific landmark (for example, a face feature).' })
  .meta({ ref: 'Landmark' })

export type Landmark = z.infer<typeof LandmarkSchema>

export const FaceAnnotationSchema = z
  .object({
    angerLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Anger likelihood.' })
      .exactOptional(),
    blurredLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Blurred likelihood.' })
      .exactOptional(),
    boundingPoly: BoundingPolySchema.meta({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }).exactOptional(),
    detectionConfidence: z
      .float32()
      .meta({ description: 'Detection confidence. Range [0, 1].' })
      .exactOptional(),
    fdBoundingPoly: BoundingPolySchema.meta({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }).exactOptional(),
    headwearLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Headwear likelihood.' })
      .exactOptional(),
    joyLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Joy likelihood.' })
      .exactOptional(),
    landmarkingConfidence: z
      .float32()
      .meta({ description: 'Face landmarking confidence. Range [0, 1].' })
      .exactOptional(),
    landmarks: z
      .array(LandmarkSchema)
      .meta({ description: 'Detected face landmarks.' })
      .exactOptional(),
    panAngle: z
      .float32()
      .meta({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      })
      .exactOptional(),
    rollAngle: z
      .float32()
      .meta({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      })
      .exactOptional(),
    sorrowLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Sorrow likelihood.' })
      .exactOptional(),
    surpriseLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Surprise likelihood.' })
      .exactOptional(),
    tiltAngle: z
      .float32()
      .meta({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      })
      .exactOptional(),
    underExposedLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Under-exposed likelihood.' })
      .exactOptional(),
  })
  .meta({ description: 'A face annotation object contains the results of face detection.' })
  .meta({ ref: 'FaceAnnotation' })

export type FaceAnnotation = z.infer<typeof FaceAnnotationSchema>

export const DetectedBreakSchema = z
  .object({
    isPrefix: z
      .boolean()
      .meta({ description: 'True if break prepends the element.' })
      .exactOptional(),
    type: z
      .enum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'])
      .meta({ description: 'Detected break type.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected start or end of a structural component.' })
  .meta({ ref: 'DetectedBreak' })

export type DetectedBreak = z.infer<typeof DetectedBreakSchema>

export const DetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence of detected language. Range [0, 1].' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected language for a structural component.' })
  .meta({ ref: 'DetectedLanguage' })

export type DetectedLanguage = z.infer<typeof DetectedLanguageSchema>

export const TextPropertySchema = z
  .object({
    detectedBreak: DetectedBreakSchema.meta({
      description: 'Detected start or end of a text segment.',
    }).exactOptional(),
    detectedLanguages: z
      .array(DetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional information detected on the structural component.' })
  .meta({ ref: 'TextProperty' })

export type TextProperty = z.infer<typeof TextPropertySchema>

export const SymbolSchema = z
  .object({
    boundingBox: BoundingPolySchema.meta({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' })
      .exactOptional(),
    property: TextPropertySchema.meta({
      description: 'Additional information detected for the symbol.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'The actual UTF-8 representation of the symbol.' })
      .exactOptional(),
  })
  .meta({ description: 'A single symbol representation.' })
  .meta({ ref: 'Symbol' })

export type Symbol = z.infer<typeof SymbolSchema>

export const WordSchema = z
  .object({
    boundingBox: BoundingPolySchema.meta({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the word. Range [0, 1].' })
      .exactOptional(),
    property: TextPropertySchema.meta({
      description: 'Additional information detected for the word.',
    }).exactOptional(),
    symbols: z
      .array(SymbolSchema)
      .meta({
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A word representation.' })
  .meta({ ref: 'Word' })

export type Word = z.infer<typeof WordSchema>

export const ParagraphSchema = z
  .object({
    boundingBox: BoundingPolySchema.meta({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' })
      .exactOptional(),
    property: TextPropertySchema.meta({
      description: 'Additional information detected for the paragraph.',
    }).exactOptional(),
    words: z
      .array(WordSchema)
      .meta({ description: 'List of all words in this paragraph.' })
      .exactOptional(),
  })
  .meta({ description: 'Structural unit of text representing a number of words in certain order.' })
  .meta({ ref: 'Paragraph' })

export type Paragraph = z.infer<typeof ParagraphSchema>

export const BlockSchema = z
  .object({
    blockType: z
      .enum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'])
      .meta({ description: 'Detected block type (text, image etc) for this block.' })
      .exactOptional(),
    boundingBox: BoundingPolySchema.meta({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the block. Range [0, 1].' })
      .exactOptional(),
    paragraphs: z
      .array(ParagraphSchema)
      .meta({ description: 'List of paragraphs in this block (if this blocks is of type text).' })
      .exactOptional(),
    property: TextPropertySchema.meta({
      description: 'Additional information detected for the block.',
    }).exactOptional(),
  })
  .meta({ description: 'Logical element on the page.' })
  .meta({ ref: 'Block' })

export type Block = z.infer<typeof BlockSchema>

export const PageSchema = z
  .object({
    blocks: z
      .array(BlockSchema)
      .meta({ description: 'List of blocks of text, images etc on this page.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the page. Range [0, 1].' })
      .exactOptional(),
    height: z
      .int32()
      .meta({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
    property: TextPropertySchema.meta({
      description: 'Additional information detected on the page.',
    }).exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected page from OCR.' })
  .meta({ ref: 'Page' })

export type Page = z.infer<typeof PageSchema>

export const TextAnnotationSchema = z
  .object({
    pages: z
      .array(PageSchema)
      .meta({ description: 'List of pages detected by OCR.' })
      .exactOptional(),
    text: z.string().meta({ description: 'UTF-8 text detected on the pages.' }).exactOptional(),
  })
  .meta({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .meta({ ref: 'TextAnnotation' })

export type TextAnnotation = z.infer<typeof TextAnnotationSchema>

export const ColorSchema = z
  .object({
    alpha: z
      .float32()
      .meta({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      })
      .exactOptional(),
    blue: z
      .float32()
      .meta({ description: 'The amount of blue in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    green: z
      .float32()
      .meta({ description: 'The amount of green in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    red: z
      .float32()
      .meta({ description: 'The amount of red in the color as a value in the interval [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  })
  .meta({ ref: 'Color' })

export type Color = z.infer<typeof ColorSchema>

export const ColorInfoSchema = z
  .object({
    color: ColorSchema.meta({ description: 'RGB components of the color.' }).exactOptional(),
    pixelFraction: z
      .float32()
      .meta({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Image-specific score for this color. Value in range [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .meta({ ref: 'ColorInfo' })

export type ColorInfo = z.infer<typeof ColorInfoSchema>

export const DominantColorsAnnotationSchema = z
  .object({
    colors: z
      .array(ColorInfoSchema)
      .meta({ description: 'RGB color values with their score and pixel fraction.' })
      .exactOptional(),
  })
  .meta({ description: 'Set of dominant colors and their corresponding scores.' })
  .meta({ ref: 'DominantColorsAnnotation' })

export type DominantColorsAnnotation = z.infer<typeof DominantColorsAnnotationSchema>

export const ImagePropertiesSchema = z
  .object({
    dominantColors: DominantColorsAnnotationSchema.meta({
      description: 'If present, dominant colors completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Stores image properties, such as dominant colors.' })
  .meta({ ref: 'ImageProperties' })

export type ImageProperties = z.infer<typeof ImagePropertiesSchema>

export const LatLngSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  })
  .meta({ ref: 'LatLng' })

export type LatLng = z.infer<typeof LatLngSchema>

export const LocationInfoSchema = z
  .object({
    latLng: LatLngSchema.meta({ description: 'lat/long location coordinates.' }).exactOptional(),
  })
  .meta({ description: 'Detected entity location information.' })
  .meta({ ref: 'LocationInfo' })

export type LocationInfo = z.infer<typeof LocationInfoSchema>

export const PropertySchema = z
  .object({
    name: z.string().meta({ description: 'Name of the property.' }).exactOptional(),
    uint64Value: z.string().meta({ description: 'Value of numeric properties.' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the property.' }).exactOptional(),
  })
  .meta({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .meta({ ref: 'Property' })

export type Property = z.infer<typeof PropertySchema>

export const EntityAnnotationSchema = z
  .object({
    boundingPoly: BoundingPolySchema.meta({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Entity textual description, expressed in its `locale` language.' })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      })
      .exactOptional(),
    locations: z
      .array(LocationInfoSchema)
      .meta({
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    properties: z
      .array(PropertySchema)
      .meta({
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Overall score of the result. Range [0, 1].' })
      .exactOptional(),
    topicality: z
      .float32()
      .meta({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of detected entity features.' })
  .meta({ ref: 'EntityAnnotation' })

export type EntityAnnotation = z.infer<typeof EntityAnnotationSchema>

export const LocalizedObjectAnnotationSchema = z
  .object({
    boundingPoly: BoundingPolySchema.meta({
      description: 'Image region to which this object belongs. This must be populated.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Set of detected objects with bounding boxes.' })
  .meta({ ref: 'LocalizedObjectAnnotation' })

export type LocalizedObjectAnnotation = z.infer<typeof LocalizedObjectAnnotationSchema>

export const ObjectAnnotationSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Prediction for what the object in the bounding box is.' })
  .meta({ ref: 'ObjectAnnotation' })

export type ObjectAnnotation = z.infer<typeof ObjectAnnotationSchema>

export const KeyValueSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A product label represented as a key-value pair.' })
  .meta({ ref: 'KeyValue' })

export type KeyValue = z.infer<typeof KeyValueSchema>

export const ProductSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      })
      .exactOptional(),
    productCategory: z
      .string()
      .meta({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      })
      .exactOptional(),
    productLabels: z
      .array(KeyValueSchema)
      .meta({
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Product contains ReferenceImages.' })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const ResultSchema = z
  .object({
    image: z
      .string()
      .meta({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      })
      .exactOptional(),
    product: ProductSchema.meta({ description: 'The Product.' }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a product.' })
  .meta({ ref: 'Result' })

export type Result = z.infer<typeof ResultSchema>

export const GroupedResultSchema = z
  .object({
    boundingPoly: BoundingPolySchema.meta({
      description: 'The bounding polygon around the product detected in the query image.',
    }).exactOptional(),
    objectAnnotations: z
      .array(ObjectAnnotationSchema)
      .meta({ description: 'List of generic predictions for the object in the bounding box.' })
      .exactOptional(),
    results: z
      .array(ResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .meta({ ref: 'GroupedResult' })

export type GroupedResult = z.infer<typeof GroupedResultSchema>

export const ProductSearchResultsSchema = z
  .object({
    indexTime: z
      .string()
      .meta({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      })
      .exactOptional(),
    productGroupedResults: z
      .array(GroupedResultSchema)
      .meta({
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      })
      .exactOptional(),
    results: z
      .array(ResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({ description: 'Results for a product search request.' })
  .meta({ ref: 'ProductSearchResults' })

export type ProductSearchResults = z.infer<typeof ProductSearchResultsSchema>

export const SafeSearchAnnotationSchema = z
  .object({
    adult: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
      })
      .exactOptional(),
    medical: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Likelihood that this is a medical image.' })
      .exactOptional(),
    racy: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
      })
      .exactOptional(),
    spoof: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
      })
      .exactOptional(),
    violence: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .meta({ ref: 'SafeSearchAnnotation' })

export type SafeSearchAnnotation = z.infer<typeof SafeSearchAnnotationSchema>

export const WebLabelSchema = z
  .object({
    label: z.string().meta({ description: 'Label for extra metadata.' }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Label to provide extra metadata for the web detection.' })
  .meta({ ref: 'WebLabel' })

export type WebLabel = z.infer<typeof WebLabelSchema>

export const WebImageSchema = z
  .object({
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the image.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result image URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for online images.' })
  .meta({ ref: 'WebImage' })

export type WebImage = z.infer<typeof WebImageSchema>

export const WebPageSchema = z
  .object({
    fullMatchingImages: z
      .array(WebImageSchema)
      .meta({
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pageTitle: z
      .string()
      .meta({ description: 'Title for the web page, may contain HTML markups.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(WebImageSchema)
      .meta({
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the web page.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result web page URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for web pages.' })
  .meta({ ref: 'WebPage' })

export type WebPage = z.infer<typeof WebPageSchema>

export const WebEntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Canonical description of the entity, in English.' })
      .exactOptional(),
    entityId: z.string().meta({ description: 'Opaque entity ID.' }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity deduced from similar images on the Internet.' })
  .meta({ ref: 'WebEntity' })

export type WebEntity = z.infer<typeof WebEntitySchema>

export const WebDetectionSchema = z
  .object({
    bestGuessLabels: z
      .array(WebLabelSchema)
      .meta({
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      })
      .exactOptional(),
    fullMatchingImages: z
      .array(WebImageSchema)
      .meta({
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pagesWithMatchingImages: z
      .array(WebPageSchema)
      .meta({ description: 'Web pages containing the matching images from the Internet.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(WebImageSchema)
      .meta({
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    visuallySimilarImages: z
      .array(WebImageSchema)
      .meta({ description: 'The visually similar image results.' })
      .exactOptional(),
    webEntities: z
      .array(WebEntitySchema)
      .meta({ description: 'Deduced entities from similar images on the Internet.' })
      .exactOptional(),
  })
  .meta({ description: 'Relevant information for the image from the Internet.' })
  .meta({ ref: 'WebDetection' })

export type WebDetection = z.infer<typeof WebDetectionSchema>

export const AnnotateImageResponseSchema = z
  .object({
    context: ImageAnnotationContextSchema.meta({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }).exactOptional(),
    cropHintsAnnotation: CropHintsAnnotationSchema.meta({
      description: 'If present, crop hints have completed successfully.',
    }).exactOptional(),
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }).exactOptional(),
    faceAnnotations: z
      .array(FaceAnnotationSchema)
      .meta({ description: 'If present, face detection has completed successfully.' })
      .exactOptional(),
    fullTextAnnotation: TextAnnotationSchema.meta({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }).exactOptional(),
    imagePropertiesAnnotation: ImagePropertiesSchema.meta({
      description: 'If present, image properties were extracted successfully.',
    }).exactOptional(),
    labelAnnotations: z
      .array(EntityAnnotationSchema)
      .meta({ description: 'If present, label detection has completed successfully.' })
      .exactOptional(),
    landmarkAnnotations: z
      .array(EntityAnnotationSchema)
      .meta({ description: 'If present, landmark detection has completed successfully.' })
      .exactOptional(),
    localizedObjectAnnotations: z
      .array(LocalizedObjectAnnotationSchema)
      .meta({
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      })
      .exactOptional(),
    logoAnnotations: z
      .array(EntityAnnotationSchema)
      .meta({ description: 'If present, logo detection has completed successfully.' })
      .exactOptional(),
    productSearchResults: ProductSearchResultsSchema.meta({
      description: 'If present, product search has completed successfully.',
    }).exactOptional(),
    safeSearchAnnotation: SafeSearchAnnotationSchema.meta({
      description: 'If present, safe-search annotation has completed successfully.',
    }).exactOptional(),
    textAnnotations: z
      .array(EntityAnnotationSchema)
      .meta({ description: 'If present, text (OCR) detection has completed successfully.' })
      .exactOptional(),
    webDetection: WebDetectionSchema.meta({
      description: 'If present, web detection has completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to an image annotation request.' })
  .meta({ ref: 'AnnotateImageResponse' })

export type AnnotateImageResponse = z.infer<typeof AnnotateImageResponseSchema>

export const AnnotateFileResponseSchema = z
  .object({
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }).exactOptional(),
    inputConfig: InputConfigSchema.meta({
      description: 'Information about the file for which this response is generated.',
    }).exactOptional(),
    responses: z
      .array(AnnotateImageResponseSchema)
      .meta({
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      })
      .exactOptional(),
    totalPages: z
      .int32()
      .meta({ description: 'This field gives the total number of pages in the file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .meta({ ref: 'AnnotateFileResponse' })

export type AnnotateFileResponse = z.infer<typeof AnnotateFileResponseSchema>

export const GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the output will be written to.' })
  .meta({ ref: 'GcsDestination' })

export type GcsDestination = z.infer<typeof GcsDestinationSchema>

export const OutputConfigSchema = z
  .object({
    batchSize: z
      .int32()
      .meta({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      })
      .exactOptional(),
    gcsDestination: GcsDestinationSchema.meta({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }).exactOptional(),
  })
  .meta({ description: 'The desired output location and metadata.' })
  .meta({ ref: 'OutputConfig' })

export type OutputConfig = z.infer<typeof OutputConfigSchema>

export const AsyncAnnotateFileResponseSchema = z
  .object({
    outputConfig: OutputConfigSchema.meta({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }).exactOptional(),
  })
  .meta({ description: 'The response for a single offline file annotation request.' })
  .meta({ ref: 'AsyncAnnotateFileResponse' })

export type AsyncAnnotateFileResponse = z.infer<typeof AsyncAnnotateFileResponseSchema>

export const AsyncBatchAnnotateFilesResponseSchema = z
  .object({
    responses: z
      .array(AsyncAnnotateFileResponseSchema)
      .meta({
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to an async batch file annotation request.' })
  .meta({ ref: 'AsyncBatchAnnotateFilesResponse' })

export type AsyncBatchAnnotateFilesResponse = z.infer<typeof AsyncBatchAnnotateFilesResponseSchema>

export const AsyncBatchAnnotateImagesResponseSchema = z
  .object({
    outputConfig: OutputConfigSchema.meta({
      description: 'The output location and metadata from AsyncBatchAnnotateImagesRequest.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to an async batch image annotation request.' })
  .meta({ ref: 'AsyncBatchAnnotateImagesResponse' })

export type AsyncBatchAnnotateImagesResponse = z.infer<
  typeof AsyncBatchAnnotateImagesResponseSchema
>

export const BatchAnnotateFilesResponseSchema = z
  .object({
    responses: z
      .array(AnnotateFileResponseSchema)
      .meta({
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of file annotation responses.' })
  .meta({ ref: 'BatchAnnotateFilesResponse' })

export type BatchAnnotateFilesResponse = z.infer<typeof BatchAnnotateFilesResponseSchema>

export const BatchOperationMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED'])
      .meta({ description: 'The current state of the batch operation.' })
      .exactOptional(),
    submitTime: z
      .string()
      .meta({ description: 'The time when the batch request was submitted to the server.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'BatchOperationMetadata' })

export type BatchOperationMetadata = z.infer<typeof BatchOperationMetadataSchema>

export const GoogleCloudVisionV1p1beta1FeatureSchema = z
  .object({
    maxResults: z
      .int32()
      .meta({
        description:
          'Maximum number of results of this type. Does not apply to `TEXT_DETECTION`, `DOCUMENT_TEXT_DETECTION`, or `CROP_HINTS`.',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Model to use for the feature. Supported values: "builtin/stable" (the default if unset) and "builtin/latest". `DOCUMENT_TEXT_DETECTION` and `TEXT_DETECTION` also support "builtin/weekly" for the bleeding edge release updated weekly.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The feature type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The type of Google Cloud Vision API detection to perform, and the maximum number of results to return for that type. Multiple `Feature` objects can be specified in the `features` list.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Feature' })

export type GoogleCloudVisionV1p1beta1Feature = z.infer<
  typeof GoogleCloudVisionV1p1beta1FeatureSchema
>

export const GoogleCloudVisionV1p1beta1CropHintsParamsSchema = z
  .object({
    aspectRatios: z
      .array(z.float32())
      .meta({
        description:
          'Aspect ratios in floats, representing the ratio of the width to the height of the image. For example, if the desired aspect ratio is 4/3, the corresponding float value should be 1.33333. If not specified, the best possible crop is returned. The number of provided aspect ratios is limited to a maximum of 16; any aspect ratios provided after the 16th are ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for crop hints annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1CropHintsParams' })

export type GoogleCloudVisionV1p1beta1CropHintsParams = z.infer<
  typeof GoogleCloudVisionV1p1beta1CropHintsParamsSchema
>

export const GoogleCloudVisionV1p1beta1LatLongRectSchema = z
  .object({
    maxLatLng: LatLngSchema.meta({ description: 'Max lat/long pair.' }).exactOptional(),
    minLatLng: LatLngSchema.meta({ description: 'Min lat/long pair.' }).exactOptional(),
  })
  .meta({ description: 'Rectangle determined by min and max `LatLng` pairs.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1LatLongRect' })

export type GoogleCloudVisionV1p1beta1LatLongRect = z.infer<
  typeof GoogleCloudVisionV1p1beta1LatLongRectSchema
>

export const GoogleCloudVisionV1p1beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1NormalizedVertex' })

export type GoogleCloudVisionV1p1beta1NormalizedVertex = z.infer<
  typeof GoogleCloudVisionV1p1beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p1beta1VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.int32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Vertex' })

export type GoogleCloudVisionV1p1beta1Vertex = z.infer<
  typeof GoogleCloudVisionV1p1beta1VertexSchema
>

export const GoogleCloudVisionV1p1beta1BoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudVisionV1p1beta1NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
    vertices: z
      .array(GoogleCloudVisionV1p1beta1VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1BoundingPoly' })

export type GoogleCloudVisionV1p1beta1BoundingPoly = z.infer<
  typeof GoogleCloudVisionV1p1beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchParamsSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        'The bounding polygon around the area of interest in the image. If it is not specified, system discretion will be applied.',
    }).exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'The filtering expression. This can be used to restrict search results based on Product labels. We currently support an AND of OR of key-value expressions, where each expression within an OR must have the same key. An \'=\' should be used to connect the key and value. For example, "(color = red OR color = blue) AND brand = Google" is acceptable, but "(color = red OR brand = Google)" is not acceptable. "color: red" is not acceptable because it uses a \':\' instead of an \'=\'.',
      })
      .exactOptional(),
    productCategories: z
      .array(z.string())
      .meta({
        description:
          'The list of product categories to search in. Currently, we only consider the first category, and either "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1", or "general-v1" should be specified. The legacy categories "homegoods", "apparel", and "toys" are still supported but will be deprecated. For new products, please use "homegoods-v2", "apparel-v2", or "toys-v2" for better product search accuracy. It is recommended to migrate existing products to these categories as well.',
      })
      .exactOptional(),
    productSet: z
      .string()
      .meta({
        description:
          'The resource name of a ProductSet to be searched for similar images. Format is: `projects/PROJECT_ID/locations/LOC_ID/productSets/PRODUCT_SET_ID`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for a product search request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchParams' })

export type GoogleCloudVisionV1p1beta1ProductSearchParams = z.infer<
  typeof GoogleCloudVisionV1p1beta1ProductSearchParamsSchema
>

export const GoogleCloudVisionV1p1beta1TextDetectionParamsSchema = z
  .object({
    advancedOcrOptions: z
      .array(z.string())
      .meta({
        description:
          'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
      })
      .exactOptional(),
    enableTextDetectionConfidenceScore: z
      .boolean()
      .meta({
        description:
          'By default, Cloud Vision API only includes confidence score for DOCUMENT_TEXT_DETECTION result. Set the flag to true to include confidence score for TEXT_DETECTION as well.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters for text detections. This is used to control TEXT_DETECTION and DOCUMENT_TEXT_DETECTION features.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1TextDetectionParams' })

export type GoogleCloudVisionV1p1beta1TextDetectionParams = z.infer<
  typeof GoogleCloudVisionV1p1beta1TextDetectionParamsSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionParamsSchema = z
  .object({
    includeGeoResults: z
      .boolean()
      .meta({ description: 'This field has no effect on results.', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for web detection request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionParams' })

export type GoogleCloudVisionV1p1beta1WebDetectionParams = z.infer<
  typeof GoogleCloudVisionV1p1beta1WebDetectionParamsSchema
>

export const GoogleCloudVisionV1p1beta1ImageContextSchema = z
  .object({
    cropHintsParams: GoogleCloudVisionV1p1beta1CropHintsParamsSchema.meta({
      description: 'Parameters for crop hints annotation request.',
    }).exactOptional(),
    languageHints: z
      .array(z.string())
      .meta({
        description:
          'List of languages to use for TEXT_DETECTION. In most cases, an empty value yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting `language_hints` is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong). Text detection returns an error if one or more of the specified languages is not one of the [supported languages](https://cloud.google.com/vision/docs/languages).',
      })
      .exactOptional(),
    latLongRect: GoogleCloudVisionV1p1beta1LatLongRectSchema.meta({
      description: 'Not used.',
    }).exactOptional(),
    productSearchParams: GoogleCloudVisionV1p1beta1ProductSearchParamsSchema.meta({
      description: 'Parameters for product search.',
    }).exactOptional(),
    textDetectionParams: GoogleCloudVisionV1p1beta1TextDetectionParamsSchema.meta({
      description: 'Parameters for text detection and document text detection.',
    }).exactOptional(),
    webDetectionParams: GoogleCloudVisionV1p1beta1WebDetectionParamsSchema.meta({
      description: 'Parameters for web detection.',
    }).exactOptional(),
  })
  .meta({ description: 'Image context and/or feature-specific parameters.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ImageContext' })

export type GoogleCloudVisionV1p1beta1ImageContext = z.infer<
  typeof GoogleCloudVisionV1p1beta1ImageContextSchema
>

export const GoogleCloudVisionV1p1beta1GcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1GcsSource' })

export type GoogleCloudVisionV1p1beta1GcsSource = z.infer<
  typeof GoogleCloudVisionV1p1beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p1beta1InputConfigSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      })
      .exactOptional(),
    gcsSource: GoogleCloudVisionV1p1beta1GcsSourceSchema.meta({
      description: 'The Google Cloud Storage location to read the input from.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired input location and metadata.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1InputConfig' })

export type GoogleCloudVisionV1p1beta1InputConfig = z.infer<
  typeof GoogleCloudVisionV1p1beta1InputConfigSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema = z
  .object({
    features: z
      .array(GoogleCloudVisionV1p1beta1FeatureSchema)
      .meta({ description: 'Required. Requested features.' })
      .exactOptional(),
    imageContext: GoogleCloudVisionV1p1beta1ImageContextSchema.meta({
      description: 'Additional context that may accompany the image(s) in the file.',
    }).exactOptional(),
    inputConfig: GoogleCloudVisionV1p1beta1InputConfigSchema.meta({
      description: 'Required. Information about the input file.',
    }).exactOptional(),
    pages: z
      .array(z.int32())
      .meta({
        description:
          'Pages of the file to perform image annotation. Pages starts from 1, we assume the first page of the file is page 1. At most 5 pages are supported per request. Pages can be negative. Page 1 means the first page. Page 2 means the second page. Page -1 means the last page. Page -2 means the second to the last page. If the file is GIF instead of PDF or TIFF, page refers to GIF frames. If this field is empty, by default the service performs image annotation for the first 5 pages of the file.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to annotate one single file, e.g. a PDF, TIFF or GIF file.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AnnotateFileRequest' })

export type GoogleCloudVisionV1p1beta1AnnotateFileRequest = z.infer<
  typeof GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema
>

export const GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema = z
  .object({
    pageNumber: z
      .int32()
      .meta({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'The URI of the file used to produce the image.' })
      .exactOptional(),
  })
  .meta({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p1beta1ImageAnnotationContext = z.infer<
  typeof GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p1beta1CropHintSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of this being a salient region. Range [0, 1].' })
      .exactOptional(),
    importanceFraction: z
      .float32()
      .meta({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1CropHint' })

export type GoogleCloudVisionV1p1beta1CropHint = z.infer<
  typeof GoogleCloudVisionV1p1beta1CropHintSchema
>

export const GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema = z
  .object({
    cropHints: z
      .array(GoogleCloudVisionV1p1beta1CropHintSchema)
      .meta({ description: 'Crop hint results.' })
      .exactOptional(),
  })
  .meta({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p1beta1CropHintsAnnotation = z.infer<
  typeof GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1PositionSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
    z: z.float32().meta({ description: 'Z coordinate (or depth).' }).exactOptional(),
  })
  .meta({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Position' })

export type GoogleCloudVisionV1p1beta1Position = z.infer<
  typeof GoogleCloudVisionV1p1beta1PositionSchema
>

export const GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema = z
  .object({
    position: GoogleCloudVisionV1p1beta1PositionSchema.meta({
      description: 'Face landmark position.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Face landmark type.' })
      .exactOptional(),
  })
  .meta({ description: 'A face-specific landmark (for example, a face feature).' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p1beta1FaceAnnotationLandmark = z.infer<
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p1beta1FaceAnnotationSchema = z
  .object({
    angerLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Anger likelihood.' })
      .exactOptional(),
    blurredLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Blurred likelihood.' })
      .exactOptional(),
    boundingPoly: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }).exactOptional(),
    detectionConfidence: z
      .float32()
      .meta({ description: 'Detection confidence. Range [0, 1].' })
      .exactOptional(),
    fdBoundingPoly: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }).exactOptional(),
    headwearLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Headwear likelihood.' })
      .exactOptional(),
    joyLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Joy likelihood.' })
      .exactOptional(),
    landmarkingConfidence: z
      .float32()
      .meta({ description: 'Face landmarking confidence. Range [0, 1].' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema)
      .meta({ description: 'Detected face landmarks.' })
      .exactOptional(),
    panAngle: z
      .float32()
      .meta({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      })
      .exactOptional(),
    rollAngle: z
      .float32()
      .meta({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      })
      .exactOptional(),
    sorrowLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Sorrow likelihood.' })
      .exactOptional(),
    surpriseLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Surprise likelihood.' })
      .exactOptional(),
    tiltAngle: z
      .float32()
      .meta({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      })
      .exactOptional(),
    underExposedLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Under-exposed likelihood.' })
      .exactOptional(),
  })
  .meta({ description: 'A face annotation object contains the results of face detection.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1FaceAnnotation' })

export type GoogleCloudVisionV1p1beta1FaceAnnotation = z.infer<
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema = z
  .object({
    isPrefix: z
      .boolean()
      .meta({ description: 'True if break prepends the element.' })
      .exactOptional(),
    type: z
      .enum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'])
      .meta({ description: 'Detected break type.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected start or end of a structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak = z.infer<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence of detected language. Range [0, 1].' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected language for a structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage = z.infer<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema = z
  .object({
    detectedBreak: GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema.meta({
      description: 'Detected start or end of a text segment.',
    }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional information detected on the structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p1beta1TextAnnotationTextProperty = z.infer<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p1beta1SymbolSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the symbol.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'The actual UTF-8 representation of the symbol.' })
      .exactOptional(),
  })
  .meta({ description: 'A single symbol representation.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Symbol' })

export type GoogleCloudVisionV1p1beta1Symbol = z.infer<
  typeof GoogleCloudVisionV1p1beta1SymbolSchema
>

export const GoogleCloudVisionV1p1beta1WordSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the word. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the word.',
    }).exactOptional(),
    symbols: z
      .array(GoogleCloudVisionV1p1beta1SymbolSchema)
      .meta({
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A word representation.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Word' })

export type GoogleCloudVisionV1p1beta1Word = z.infer<typeof GoogleCloudVisionV1p1beta1WordSchema>

export const GoogleCloudVisionV1p1beta1ParagraphSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the paragraph.',
    }).exactOptional(),
    words: z
      .array(GoogleCloudVisionV1p1beta1WordSchema)
      .meta({ description: 'List of all words in this paragraph.' })
      .exactOptional(),
  })
  .meta({ description: 'Structural unit of text representing a number of words in certain order.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Paragraph' })

export type GoogleCloudVisionV1p1beta1Paragraph = z.infer<
  typeof GoogleCloudVisionV1p1beta1ParagraphSchema
>

export const GoogleCloudVisionV1p1beta1BlockSchema = z
  .object({
    blockType: z
      .enum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'])
      .meta({ description: 'Detected block type (text, image etc) for this block.' })
      .exactOptional(),
    boundingBox: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the block. Range [0, 1].' })
      .exactOptional(),
    paragraphs: z
      .array(GoogleCloudVisionV1p1beta1ParagraphSchema)
      .meta({ description: 'List of paragraphs in this block (if this blocks is of type text).' })
      .exactOptional(),
    property: GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the block.',
    }).exactOptional(),
  })
  .meta({ description: 'Logical element on the page.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Block' })

export type GoogleCloudVisionV1p1beta1Block = z.infer<typeof GoogleCloudVisionV1p1beta1BlockSchema>

export const GoogleCloudVisionV1p1beta1PageSchema = z
  .object({
    blocks: z
      .array(GoogleCloudVisionV1p1beta1BlockSchema)
      .meta({ description: 'List of blocks of text, images etc on this page.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the page. Range [0, 1].' })
      .exactOptional(),
    height: z
      .int32()
      .meta({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
    property: GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected on the page.',
    }).exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected page from OCR.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Page' })

export type GoogleCloudVisionV1p1beta1Page = z.infer<typeof GoogleCloudVisionV1p1beta1PageSchema>

export const GoogleCloudVisionV1p1beta1TextAnnotationSchema = z
  .object({
    pages: z
      .array(GoogleCloudVisionV1p1beta1PageSchema)
      .meta({ description: 'List of pages detected by OCR.' })
      .exactOptional(),
    text: z.string().meta({ description: 'UTF-8 text detected on the pages.' }).exactOptional(),
  })
  .meta({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotation' })

export type GoogleCloudVisionV1p1beta1TextAnnotation = z.infer<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ColorInfoSchema = z
  .object({
    color: ColorSchema.meta({ description: 'RGB components of the color.' }).exactOptional(),
    pixelFraction: z
      .float32()
      .meta({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Image-specific score for this color. Value in range [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ColorInfo' })

export type GoogleCloudVisionV1p1beta1ColorInfo = z.infer<
  typeof GoogleCloudVisionV1p1beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema = z
  .object({
    colors: z
      .array(GoogleCloudVisionV1p1beta1ColorInfoSchema)
      .meta({ description: 'RGB color values with their score and pixel fraction.' })
      .exactOptional(),
  })
  .meta({ description: 'Set of dominant colors and their corresponding scores.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p1beta1DominantColorsAnnotation = z.infer<
  typeof GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ImagePropertiesSchema = z
  .object({
    dominantColors: GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema.meta({
      description: 'If present, dominant colors completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Stores image properties, such as dominant colors.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ImageProperties' })

export type GoogleCloudVisionV1p1beta1ImageProperties = z.infer<
  typeof GoogleCloudVisionV1p1beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p1beta1LocationInfoSchema = z
  .object({
    latLng: LatLngSchema.meta({ description: 'lat/long location coordinates.' }).exactOptional(),
  })
  .meta({ description: 'Detected entity location information.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1LocationInfo' })

export type GoogleCloudVisionV1p1beta1LocationInfo = z.infer<
  typeof GoogleCloudVisionV1p1beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p1beta1PropertySchema = z
  .object({
    name: z.string().meta({ description: 'Name of the property.' }).exactOptional(),
    uint64Value: z.string().meta({ description: 'Value of numeric properties.' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the property.' }).exactOptional(),
  })
  .meta({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Property' })

export type GoogleCloudVisionV1p1beta1Property = z.infer<
  typeof GoogleCloudVisionV1p1beta1PropertySchema
>

export const GoogleCloudVisionV1p1beta1EntityAnnotationSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Entity textual description, expressed in its `locale` language.' })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      })
      .exactOptional(),
    locations: z
      .array(GoogleCloudVisionV1p1beta1LocationInfoSchema)
      .meta({
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    properties: z
      .array(GoogleCloudVisionV1p1beta1PropertySchema)
      .meta({
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Overall score of the result. Range [0, 1].' })
      .exactOptional(),
    topicality: z
      .float32()
      .meta({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of detected entity features.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1EntityAnnotation' })

export type GoogleCloudVisionV1p1beta1EntityAnnotation = z.infer<
  typeof GoogleCloudVisionV1p1beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description: 'Image region to which this object belongs. This must be populated.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Set of detected objects with bounding boxes.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation = z.infer<
  typeof GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Prediction for what the object in the bounding box is.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation = z.infer<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ProductKeyValueSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A product label represented as a key-value pair.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ProductKeyValue' })

export type GoogleCloudVisionV1p1beta1ProductKeyValue = z.infer<
  typeof GoogleCloudVisionV1p1beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p1beta1ProductSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      })
      .exactOptional(),
    productCategory: z
      .string()
      .meta({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      })
      .exactOptional(),
    productLabels: z
      .array(GoogleCloudVisionV1p1beta1ProductKeyValueSchema)
      .meta({
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Product contains ReferenceImages.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Product' })

export type GoogleCloudVisionV1p1beta1Product = z.infer<
  typeof GoogleCloudVisionV1p1beta1ProductSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema = z
  .object({
    image: z
      .string()
      .meta({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      })
      .exactOptional(),
    product: GoogleCloudVisionV1p1beta1ProductSchema.meta({
      description: 'The Product.',
    }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a product.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsResult = z.infer<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p1beta1BoundingPolySchema.meta({
      description: 'The bounding polygon around the product detected in the query image.',
    }).exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema)
      .meta({ description: 'List of generic predictions for the object in the bounding box.' })
      .exactOptional(),
    results: z
      .array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult = z.infer<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsSchema = z
  .object({
    indexTime: z
      .string()
      .meta({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      })
      .exactOptional(),
    productGroupedResults: z
      .array(GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema)
      .meta({
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      })
      .exactOptional(),
    results: z
      .array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({ description: 'Results for a product search request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResults' })

export type GoogleCloudVisionV1p1beta1ProductSearchResults = z.infer<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema = z
  .object({
    adult: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
      })
      .exactOptional(),
    medical: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Likelihood that this is a medical image.' })
      .exactOptional(),
    racy: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
      })
      .exactOptional(),
    spoof: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
      })
      .exactOptional(),
    violence: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p1beta1SafeSearchAnnotation = z.infer<
  typeof GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema = z
  .object({
    label: z.string().meta({ description: 'Label for extra metadata.' }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Label to provide extra metadata for the web detection.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebLabel = z.infer<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema = z
  .object({
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the image.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result image URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for online images.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebImage = z.infer<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema = z
  .object({
    fullMatchingImages: z
      .array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pageTitle: z
      .string()
      .meta({ description: 'Title for the web page, may contain HTML markups.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the web page.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result web page URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for web pages.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebPage = z.infer<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Canonical description of the entity, in English.' })
      .exactOptional(),
    entityId: z.string().meta({ description: 'Opaque entity ID.' }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity deduced from similar images on the Internet.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebEntity = z.infer<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionSchema = z
  .object({
    bestGuessLabels: z
      .array(GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema)
      .meta({
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      })
      .exactOptional(),
    fullMatchingImages: z
      .array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pagesWithMatchingImages: z
      .array(GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema)
      .meta({ description: 'Web pages containing the matching images from the Internet.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    visuallySimilarImages: z
      .array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema)
      .meta({ description: 'The visually similar image results.' })
      .exactOptional(),
    webEntities: z
      .array(GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema)
      .meta({ description: 'Deduced entities from similar images on the Internet.' })
      .exactOptional(),
  })
  .meta({ description: 'Relevant information for the image from the Internet.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1WebDetection' })

export type GoogleCloudVisionV1p1beta1WebDetection = z.infer<
  typeof GoogleCloudVisionV1p1beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema = z
  .object({
    context: GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema.meta({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }).exactOptional(),
    cropHintsAnnotation: GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema.meta({
      description: 'If present, crop hints have completed successfully.',
    }).exactOptional(),
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVisionV1p1beta1FaceAnnotationSchema)
      .meta({ description: 'If present, face detection has completed successfully.' })
      .exactOptional(),
    fullTextAnnotation: GoogleCloudVisionV1p1beta1TextAnnotationSchema.meta({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }).exactOptional(),
    imagePropertiesAnnotation: GoogleCloudVisionV1p1beta1ImagePropertiesSchema.meta({
      description: 'If present, image properties were extracted successfully.',
    }).exactOptional(),
    labelAnnotations: z
      .array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema)
      .meta({ description: 'If present, label detection has completed successfully.' })
      .exactOptional(),
    landmarkAnnotations: z
      .array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema)
      .meta({ description: 'If present, landmark detection has completed successfully.' })
      .exactOptional(),
    localizedObjectAnnotations: z
      .array(GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema)
      .meta({
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      })
      .exactOptional(),
    logoAnnotations: z
      .array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema)
      .meta({ description: 'If present, logo detection has completed successfully.' })
      .exactOptional(),
    productSearchResults: GoogleCloudVisionV1p1beta1ProductSearchResultsSchema.meta({
      description: 'If present, product search has completed successfully.',
    }).exactOptional(),
    safeSearchAnnotation: GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema.meta({
      description: 'If present, safe-search annotation has completed successfully.',
    }).exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema)
      .meta({ description: 'If present, text (OCR) detection has completed successfully.' })
      .exactOptional(),
    webDetection: GoogleCloudVisionV1p1beta1WebDetectionSchema.meta({
      description: 'If present, web detection has completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to an image annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p1beta1AnnotateImageResponse = z.infer<
  typeof GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema = z
  .object({
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }).exactOptional(),
    inputConfig: GoogleCloudVisionV1p1beta1InputConfigSchema.meta({
      description: 'Information about the file for which this response is generated.',
    }).exactOptional(),
    responses: z
      .array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema)
      .meta({
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      })
      .exactOptional(),
    totalPages: z
      .int32()
      .meta({ description: 'This field gives the total number of pages in the file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p1beta1AnnotateFileResponse = z.infer<
  typeof GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p1beta1ImageSourceSchema = z
  .object({
    gcsImageUri: z
      .string()
      .meta({
        description:
          '**Use `image_uri` instead.** The Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      })
      .exactOptional(),
    imageUri: z
      .string()
      .meta({
        description:
          'The URI of the source image. Can be either: 1. A Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info. 2. A publicly-accessible image HTTP/HTTPS URL. When fetching images from HTTP/HTTPS URLs, Google cannot guarantee that the request will be completed. Your request may fail if the specified host denies the request (e.g. due to request throttling or DOS prevention), or if Google throttles requests to the site for abuse prevention. You should not depend on externally-hosted images for production applications. When both `gcs_image_uri` and `image_uri` are specified, `image_uri` takes precedence.',
      })
      .exactOptional(),
  })
  .meta({ description: 'External image source (Google Cloud Storage or web URL image location).' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1ImageSource' })

export type GoogleCloudVisionV1p1beta1ImageSource = z.infer<
  typeof GoogleCloudVisionV1p1beta1ImageSourceSchema
>

export const GoogleCloudVisionV1p1beta1ImageSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Image content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateImages requests. It does not work for AsyncBatchAnnotateImages requests.',
      })
      .exactOptional(),
    source: GoogleCloudVisionV1p1beta1ImageSourceSchema.meta({
      description:
        'Google Cloud Storage image location, or publicly-accessible image URL. If both `content` and `source` are provided for an image, `content` takes precedence and is used to perform the image annotation request.',
    }).exactOptional(),
  })
  .meta({ description: 'Client image to perform Google Cloud Vision API tasks over.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1Image' })

export type GoogleCloudVisionV1p1beta1Image = z.infer<typeof GoogleCloudVisionV1p1beta1ImageSchema>

export const GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema = z
  .object({
    features: z
      .array(GoogleCloudVisionV1p1beta1FeatureSchema)
      .meta({ description: 'Requested features.' })
      .exactOptional(),
    image: GoogleCloudVisionV1p1beta1ImageSchema.meta({
      description: 'The image to be processed.',
    }).exactOptional(),
    imageContext: GoogleCloudVisionV1p1beta1ImageContextSchema.meta({
      description: 'Additional context that may accompany the image.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Request for performing Google Cloud Vision API tasks over a user-provided image, with user-requested features, and with context information.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AnnotateImageRequest' })

export type GoogleCloudVisionV1p1beta1AnnotateImageRequest = z.infer<
  typeof GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema
>

export const GoogleCloudVisionV1p1beta1GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the output will be written to.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1GcsDestination' })

export type GoogleCloudVisionV1p1beta1GcsDestination = z.infer<
  typeof GoogleCloudVisionV1p1beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p1beta1OutputConfigSchema = z
  .object({
    batchSize: z
      .int32()
      .meta({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      })
      .exactOptional(),
    gcsDestination: GoogleCloudVisionV1p1beta1GcsDestinationSchema.meta({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }).exactOptional(),
  })
  .meta({ description: 'The desired output location and metadata.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1OutputConfig' })

export type GoogleCloudVisionV1p1beta1OutputConfig = z.infer<
  typeof GoogleCloudVisionV1p1beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema = z
  .object({
    features: z
      .array(GoogleCloudVisionV1p1beta1FeatureSchema)
      .meta({ description: 'Required. Requested features.' })
      .exactOptional(),
    imageContext: GoogleCloudVisionV1p1beta1ImageContextSchema.meta({
      description: 'Additional context that may accompany the image(s) in the file.',
    }).exactOptional(),
    inputConfig: GoogleCloudVisionV1p1beta1InputConfigSchema.meta({
      description: 'Required. Information about the input file.',
    }).exactOptional(),
    outputConfig: GoogleCloudVisionV1p1beta1OutputConfigSchema.meta({
      description: 'Required. The desired output location and metadata (e.g. format).',
    }).exactOptional(),
  })
  .meta({ description: 'An offline file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest' })

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest = z.infer<
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema
>

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema = z
  .object({
    outputConfig: GoogleCloudVisionV1p1beta1OutputConfigSchema.meta({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }).exactOptional(),
  })
  .meta({ description: 'The response for a single offline file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse = z.infer<
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      })
      .exactOptional(),
    requests: z
      .array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema)
      .meta({ description: 'Required. Individual async file annotation requests for this batch.' })
      .exactOptional(),
  })
  .meta({
    description: 'Multiple async file annotation requests are batched into a single service call.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest = z.infer<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema)
      .meta({
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to an async batch file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse = z.infer<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      })
      .exactOptional(),
    outputConfig: GoogleCloudVisionV1p1beta1OutputConfigSchema.meta({
      description: 'Required. The desired output location and metadata (e.g. format).',
    }).exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      })
      .exactOptional(),
    requests: z
      .array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema)
      .meta({ description: 'Required. Individual image annotation requests for this batch.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for async image annotation for a list of images.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest = z.infer<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      })
      .exactOptional(),
    requests: z
      .array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema)
      .meta({
        description:
          'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of requests to annotate files using the BatchAnnotateFiles API.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest = z.infer<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema)
      .meta({
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of file annotation responses.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse = z.infer<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
      })
      .exactOptional(),
    requests: z
      .array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema)
      .meta({ description: 'Required. Individual image annotation requests for this batch.' })
      .exactOptional(),
  })
  .meta({
    description: 'Multiple image annotation requests are batched into a single service call.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest = z.infer<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema)
      .meta({ description: 'Individual responses to image annotation requests within the batch.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a batch image annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse = z.infer<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema
>

export const GoogleCloudVisionV1p1beta1OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the batch request was received.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'])
      .meta({ description: 'Current state of the batch operation.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time when the operation result was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .meta({ ref: 'GoogleCloudVisionV1p1beta1OperationMetadata' })

export type GoogleCloudVisionV1p1beta1OperationMetadata = z.infer<
  typeof GoogleCloudVisionV1p1beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p2beta1GcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1GcsSource' })

export type GoogleCloudVisionV1p2beta1GcsSource = z.infer<
  typeof GoogleCloudVisionV1p2beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p2beta1InputConfigSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      })
      .exactOptional(),
    gcsSource: GoogleCloudVisionV1p2beta1GcsSourceSchema.meta({
      description: 'The Google Cloud Storage location to read the input from.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired input location and metadata.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1InputConfig' })

export type GoogleCloudVisionV1p2beta1InputConfig = z.infer<
  typeof GoogleCloudVisionV1p2beta1InputConfigSchema
>

export const GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema = z
  .object({
    pageNumber: z
      .int32()
      .meta({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'The URI of the file used to produce the image.' })
      .exactOptional(),
  })
  .meta({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p2beta1ImageAnnotationContext = z.infer<
  typeof GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p2beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1NormalizedVertex' })

export type GoogleCloudVisionV1p2beta1NormalizedVertex = z.infer<
  typeof GoogleCloudVisionV1p2beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p2beta1VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.int32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Vertex' })

export type GoogleCloudVisionV1p2beta1Vertex = z.infer<
  typeof GoogleCloudVisionV1p2beta1VertexSchema
>

export const GoogleCloudVisionV1p2beta1BoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudVisionV1p2beta1NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
    vertices: z
      .array(GoogleCloudVisionV1p2beta1VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1BoundingPoly' })

export type GoogleCloudVisionV1p2beta1BoundingPoly = z.infer<
  typeof GoogleCloudVisionV1p2beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p2beta1CropHintSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of this being a salient region. Range [0, 1].' })
      .exactOptional(),
    importanceFraction: z
      .float32()
      .meta({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1CropHint' })

export type GoogleCloudVisionV1p2beta1CropHint = z.infer<
  typeof GoogleCloudVisionV1p2beta1CropHintSchema
>

export const GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema = z
  .object({
    cropHints: z
      .array(GoogleCloudVisionV1p2beta1CropHintSchema)
      .meta({ description: 'Crop hint results.' })
      .exactOptional(),
  })
  .meta({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p2beta1CropHintsAnnotation = z.infer<
  typeof GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1PositionSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
    z: z.float32().meta({ description: 'Z coordinate (or depth).' }).exactOptional(),
  })
  .meta({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Position' })

export type GoogleCloudVisionV1p2beta1Position = z.infer<
  typeof GoogleCloudVisionV1p2beta1PositionSchema
>

export const GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema = z
  .object({
    position: GoogleCloudVisionV1p2beta1PositionSchema.meta({
      description: 'Face landmark position.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Face landmark type.' })
      .exactOptional(),
  })
  .meta({ description: 'A face-specific landmark (for example, a face feature).' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p2beta1FaceAnnotationLandmark = z.infer<
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p2beta1FaceAnnotationSchema = z
  .object({
    angerLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Anger likelihood.' })
      .exactOptional(),
    blurredLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Blurred likelihood.' })
      .exactOptional(),
    boundingPoly: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }).exactOptional(),
    detectionConfidence: z
      .float32()
      .meta({ description: 'Detection confidence. Range [0, 1].' })
      .exactOptional(),
    fdBoundingPoly: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }).exactOptional(),
    headwearLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Headwear likelihood.' })
      .exactOptional(),
    joyLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Joy likelihood.' })
      .exactOptional(),
    landmarkingConfidence: z
      .float32()
      .meta({ description: 'Face landmarking confidence. Range [0, 1].' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema)
      .meta({ description: 'Detected face landmarks.' })
      .exactOptional(),
    panAngle: z
      .float32()
      .meta({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      })
      .exactOptional(),
    rollAngle: z
      .float32()
      .meta({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      })
      .exactOptional(),
    sorrowLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Sorrow likelihood.' })
      .exactOptional(),
    surpriseLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Surprise likelihood.' })
      .exactOptional(),
    tiltAngle: z
      .float32()
      .meta({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      })
      .exactOptional(),
    underExposedLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Under-exposed likelihood.' })
      .exactOptional(),
  })
  .meta({ description: 'A face annotation object contains the results of face detection.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1FaceAnnotation' })

export type GoogleCloudVisionV1p2beta1FaceAnnotation = z.infer<
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema = z
  .object({
    isPrefix: z
      .boolean()
      .meta({ description: 'True if break prepends the element.' })
      .exactOptional(),
    type: z
      .enum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'])
      .meta({ description: 'Detected break type.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected start or end of a structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak = z.infer<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence of detected language. Range [0, 1].' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected language for a structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage = z.infer<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema = z
  .object({
    detectedBreak: GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema.meta({
      description: 'Detected start or end of a text segment.',
    }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional information detected on the structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p2beta1TextAnnotationTextProperty = z.infer<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p2beta1SymbolSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the symbol.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'The actual UTF-8 representation of the symbol.' })
      .exactOptional(),
  })
  .meta({ description: 'A single symbol representation.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Symbol' })

export type GoogleCloudVisionV1p2beta1Symbol = z.infer<
  typeof GoogleCloudVisionV1p2beta1SymbolSchema
>

export const GoogleCloudVisionV1p2beta1WordSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the word. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the word.',
    }).exactOptional(),
    symbols: z
      .array(GoogleCloudVisionV1p2beta1SymbolSchema)
      .meta({
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A word representation.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Word' })

export type GoogleCloudVisionV1p2beta1Word = z.infer<typeof GoogleCloudVisionV1p2beta1WordSchema>

export const GoogleCloudVisionV1p2beta1ParagraphSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the paragraph.',
    }).exactOptional(),
    words: z
      .array(GoogleCloudVisionV1p2beta1WordSchema)
      .meta({ description: 'List of all words in this paragraph.' })
      .exactOptional(),
  })
  .meta({ description: 'Structural unit of text representing a number of words in certain order.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Paragraph' })

export type GoogleCloudVisionV1p2beta1Paragraph = z.infer<
  typeof GoogleCloudVisionV1p2beta1ParagraphSchema
>

export const GoogleCloudVisionV1p2beta1BlockSchema = z
  .object({
    blockType: z
      .enum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'])
      .meta({ description: 'Detected block type (text, image etc) for this block.' })
      .exactOptional(),
    boundingBox: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the block. Range [0, 1].' })
      .exactOptional(),
    paragraphs: z
      .array(GoogleCloudVisionV1p2beta1ParagraphSchema)
      .meta({ description: 'List of paragraphs in this block (if this blocks is of type text).' })
      .exactOptional(),
    property: GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the block.',
    }).exactOptional(),
  })
  .meta({ description: 'Logical element on the page.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Block' })

export type GoogleCloudVisionV1p2beta1Block = z.infer<typeof GoogleCloudVisionV1p2beta1BlockSchema>

export const GoogleCloudVisionV1p2beta1PageSchema = z
  .object({
    blocks: z
      .array(GoogleCloudVisionV1p2beta1BlockSchema)
      .meta({ description: 'List of blocks of text, images etc on this page.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the page. Range [0, 1].' })
      .exactOptional(),
    height: z
      .int32()
      .meta({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
    property: GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected on the page.',
    }).exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected page from OCR.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Page' })

export type GoogleCloudVisionV1p2beta1Page = z.infer<typeof GoogleCloudVisionV1p2beta1PageSchema>

export const GoogleCloudVisionV1p2beta1TextAnnotationSchema = z
  .object({
    pages: z
      .array(GoogleCloudVisionV1p2beta1PageSchema)
      .meta({ description: 'List of pages detected by OCR.' })
      .exactOptional(),
    text: z.string().meta({ description: 'UTF-8 text detected on the pages.' }).exactOptional(),
  })
  .meta({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotation' })

export type GoogleCloudVisionV1p2beta1TextAnnotation = z.infer<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ColorInfoSchema = z
  .object({
    color: ColorSchema.meta({ description: 'RGB components of the color.' }).exactOptional(),
    pixelFraction: z
      .float32()
      .meta({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Image-specific score for this color. Value in range [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1ColorInfo' })

export type GoogleCloudVisionV1p2beta1ColorInfo = z.infer<
  typeof GoogleCloudVisionV1p2beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema = z
  .object({
    colors: z
      .array(GoogleCloudVisionV1p2beta1ColorInfoSchema)
      .meta({ description: 'RGB color values with their score and pixel fraction.' })
      .exactOptional(),
  })
  .meta({ description: 'Set of dominant colors and their corresponding scores.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p2beta1DominantColorsAnnotation = z.infer<
  typeof GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ImagePropertiesSchema = z
  .object({
    dominantColors: GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema.meta({
      description: 'If present, dominant colors completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Stores image properties, such as dominant colors.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1ImageProperties' })

export type GoogleCloudVisionV1p2beta1ImageProperties = z.infer<
  typeof GoogleCloudVisionV1p2beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p2beta1LocationInfoSchema = z
  .object({
    latLng: LatLngSchema.meta({ description: 'lat/long location coordinates.' }).exactOptional(),
  })
  .meta({ description: 'Detected entity location information.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1LocationInfo' })

export type GoogleCloudVisionV1p2beta1LocationInfo = z.infer<
  typeof GoogleCloudVisionV1p2beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p2beta1PropertySchema = z
  .object({
    name: z.string().meta({ description: 'Name of the property.' }).exactOptional(),
    uint64Value: z.string().meta({ description: 'Value of numeric properties.' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the property.' }).exactOptional(),
  })
  .meta({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Property' })

export type GoogleCloudVisionV1p2beta1Property = z.infer<
  typeof GoogleCloudVisionV1p2beta1PropertySchema
>

export const GoogleCloudVisionV1p2beta1EntityAnnotationSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Entity textual description, expressed in its `locale` language.' })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      })
      .exactOptional(),
    locations: z
      .array(GoogleCloudVisionV1p2beta1LocationInfoSchema)
      .meta({
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    properties: z
      .array(GoogleCloudVisionV1p2beta1PropertySchema)
      .meta({
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Overall score of the result. Range [0, 1].' })
      .exactOptional(),
    topicality: z
      .float32()
      .meta({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of detected entity features.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1EntityAnnotation' })

export type GoogleCloudVisionV1p2beta1EntityAnnotation = z.infer<
  typeof GoogleCloudVisionV1p2beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description: 'Image region to which this object belongs. This must be populated.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Set of detected objects with bounding boxes.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation = z.infer<
  typeof GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Prediction for what the object in the bounding box is.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation = z.infer<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ProductKeyValueSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A product label represented as a key-value pair.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1ProductKeyValue' })

export type GoogleCloudVisionV1p2beta1ProductKeyValue = z.infer<
  typeof GoogleCloudVisionV1p2beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p2beta1ProductSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      })
      .exactOptional(),
    productCategory: z
      .string()
      .meta({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      })
      .exactOptional(),
    productLabels: z
      .array(GoogleCloudVisionV1p2beta1ProductKeyValueSchema)
      .meta({
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Product contains ReferenceImages.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1Product' })

export type GoogleCloudVisionV1p2beta1Product = z.infer<
  typeof GoogleCloudVisionV1p2beta1ProductSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema = z
  .object({
    image: z
      .string()
      .meta({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      })
      .exactOptional(),
    product: GoogleCloudVisionV1p2beta1ProductSchema.meta({
      description: 'The Product.',
    }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a product.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsResult = z.infer<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p2beta1BoundingPolySchema.meta({
      description: 'The bounding polygon around the product detected in the query image.',
    }).exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema)
      .meta({ description: 'List of generic predictions for the object in the bounding box.' })
      .exactOptional(),
    results: z
      .array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult = z.infer<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsSchema = z
  .object({
    indexTime: z
      .string()
      .meta({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      })
      .exactOptional(),
    productGroupedResults: z
      .array(GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema)
      .meta({
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      })
      .exactOptional(),
    results: z
      .array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({ description: 'Results for a product search request.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResults' })

export type GoogleCloudVisionV1p2beta1ProductSearchResults = z.infer<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema = z
  .object({
    adult: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
      })
      .exactOptional(),
    medical: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Likelihood that this is a medical image.' })
      .exactOptional(),
    racy: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
      })
      .exactOptional(),
    spoof: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
      })
      .exactOptional(),
    violence: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p2beta1SafeSearchAnnotation = z.infer<
  typeof GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema = z
  .object({
    label: z.string().meta({ description: 'Label for extra metadata.' }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Label to provide extra metadata for the web detection.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebLabel = z.infer<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema = z
  .object({
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the image.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result image URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for online images.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebImage = z.infer<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema = z
  .object({
    fullMatchingImages: z
      .array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pageTitle: z
      .string()
      .meta({ description: 'Title for the web page, may contain HTML markups.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the web page.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result web page URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for web pages.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebPage = z.infer<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Canonical description of the entity, in English.' })
      .exactOptional(),
    entityId: z.string().meta({ description: 'Opaque entity ID.' }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity deduced from similar images on the Internet.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebEntity = z.infer<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionSchema = z
  .object({
    bestGuessLabels: z
      .array(GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema)
      .meta({
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      })
      .exactOptional(),
    fullMatchingImages: z
      .array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pagesWithMatchingImages: z
      .array(GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema)
      .meta({ description: 'Web pages containing the matching images from the Internet.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    visuallySimilarImages: z
      .array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema)
      .meta({ description: 'The visually similar image results.' })
      .exactOptional(),
    webEntities: z
      .array(GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema)
      .meta({ description: 'Deduced entities from similar images on the Internet.' })
      .exactOptional(),
  })
  .meta({ description: 'Relevant information for the image from the Internet.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1WebDetection' })

export type GoogleCloudVisionV1p2beta1WebDetection = z.infer<
  typeof GoogleCloudVisionV1p2beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema = z
  .object({
    context: GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema.meta({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }).exactOptional(),
    cropHintsAnnotation: GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema.meta({
      description: 'If present, crop hints have completed successfully.',
    }).exactOptional(),
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVisionV1p2beta1FaceAnnotationSchema)
      .meta({ description: 'If present, face detection has completed successfully.' })
      .exactOptional(),
    fullTextAnnotation: GoogleCloudVisionV1p2beta1TextAnnotationSchema.meta({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }).exactOptional(),
    imagePropertiesAnnotation: GoogleCloudVisionV1p2beta1ImagePropertiesSchema.meta({
      description: 'If present, image properties were extracted successfully.',
    }).exactOptional(),
    labelAnnotations: z
      .array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema)
      .meta({ description: 'If present, label detection has completed successfully.' })
      .exactOptional(),
    landmarkAnnotations: z
      .array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema)
      .meta({ description: 'If present, landmark detection has completed successfully.' })
      .exactOptional(),
    localizedObjectAnnotations: z
      .array(GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema)
      .meta({
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      })
      .exactOptional(),
    logoAnnotations: z
      .array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema)
      .meta({ description: 'If present, logo detection has completed successfully.' })
      .exactOptional(),
    productSearchResults: GoogleCloudVisionV1p2beta1ProductSearchResultsSchema.meta({
      description: 'If present, product search has completed successfully.',
    }).exactOptional(),
    safeSearchAnnotation: GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema.meta({
      description: 'If present, safe-search annotation has completed successfully.',
    }).exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema)
      .meta({ description: 'If present, text (OCR) detection has completed successfully.' })
      .exactOptional(),
    webDetection: GoogleCloudVisionV1p2beta1WebDetectionSchema.meta({
      description: 'If present, web detection has completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to an image annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p2beta1AnnotateImageResponse = z.infer<
  typeof GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema = z
  .object({
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }).exactOptional(),
    inputConfig: GoogleCloudVisionV1p2beta1InputConfigSchema.meta({
      description: 'Information about the file for which this response is generated.',
    }).exactOptional(),
    responses: z
      .array(GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema)
      .meta({
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      })
      .exactOptional(),
    totalPages: z
      .int32()
      .meta({ description: 'This field gives the total number of pages in the file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p2beta1AnnotateFileResponse = z.infer<
  typeof GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p2beta1GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the output will be written to.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1GcsDestination' })

export type GoogleCloudVisionV1p2beta1GcsDestination = z.infer<
  typeof GoogleCloudVisionV1p2beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p2beta1OutputConfigSchema = z
  .object({
    batchSize: z
      .int32()
      .meta({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      })
      .exactOptional(),
    gcsDestination: GoogleCloudVisionV1p2beta1GcsDestinationSchema.meta({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }).exactOptional(),
  })
  .meta({ description: 'The desired output location and metadata.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1OutputConfig' })

export type GoogleCloudVisionV1p2beta1OutputConfig = z.infer<
  typeof GoogleCloudVisionV1p2beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema = z
  .object({
    outputConfig: GoogleCloudVisionV1p2beta1OutputConfigSchema.meta({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }).exactOptional(),
  })
  .meta({ description: 'The response for a single offline file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse = z.infer<
  typeof GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema)
      .meta({
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to an async batch file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse = z.infer<
  typeof GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p2beta1OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the batch request was received.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'])
      .meta({ description: 'Current state of the batch operation.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time when the operation result was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .meta({ ref: 'GoogleCloudVisionV1p2beta1OperationMetadata' })

export type GoogleCloudVisionV1p2beta1OperationMetadata = z.infer<
  typeof GoogleCloudVisionV1p2beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p3beta1GcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1GcsSource' })

export type GoogleCloudVisionV1p3beta1GcsSource = z.infer<
  typeof GoogleCloudVisionV1p3beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p3beta1InputConfigSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      })
      .exactOptional(),
    gcsSource: GoogleCloudVisionV1p3beta1GcsSourceSchema.meta({
      description: 'The Google Cloud Storage location to read the input from.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired input location and metadata.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1InputConfig' })

export type GoogleCloudVisionV1p3beta1InputConfig = z.infer<
  typeof GoogleCloudVisionV1p3beta1InputConfigSchema
>

export const GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema = z
  .object({
    pageNumber: z
      .int32()
      .meta({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'The URI of the file used to produce the image.' })
      .exactOptional(),
  })
  .meta({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p3beta1ImageAnnotationContext = z.infer<
  typeof GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p3beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1NormalizedVertex' })

export type GoogleCloudVisionV1p3beta1NormalizedVertex = z.infer<
  typeof GoogleCloudVisionV1p3beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p3beta1VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.int32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Vertex' })

export type GoogleCloudVisionV1p3beta1Vertex = z.infer<
  typeof GoogleCloudVisionV1p3beta1VertexSchema
>

export const GoogleCloudVisionV1p3beta1BoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudVisionV1p3beta1NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
    vertices: z
      .array(GoogleCloudVisionV1p3beta1VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1BoundingPoly' })

export type GoogleCloudVisionV1p3beta1BoundingPoly = z.infer<
  typeof GoogleCloudVisionV1p3beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p3beta1CropHintSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of this being a salient region. Range [0, 1].' })
      .exactOptional(),
    importanceFraction: z
      .float32()
      .meta({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1CropHint' })

export type GoogleCloudVisionV1p3beta1CropHint = z.infer<
  typeof GoogleCloudVisionV1p3beta1CropHintSchema
>

export const GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema = z
  .object({
    cropHints: z
      .array(GoogleCloudVisionV1p3beta1CropHintSchema)
      .meta({ description: 'Crop hint results.' })
      .exactOptional(),
  })
  .meta({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p3beta1CropHintsAnnotation = z.infer<
  typeof GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1PositionSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
    z: z.float32().meta({ description: 'Z coordinate (or depth).' }).exactOptional(),
  })
  .meta({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Position' })

export type GoogleCloudVisionV1p3beta1Position = z.infer<
  typeof GoogleCloudVisionV1p3beta1PositionSchema
>

export const GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema = z
  .object({
    position: GoogleCloudVisionV1p3beta1PositionSchema.meta({
      description: 'Face landmark position.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Face landmark type.' })
      .exactOptional(),
  })
  .meta({ description: 'A face-specific landmark (for example, a face feature).' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p3beta1FaceAnnotationLandmark = z.infer<
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p3beta1FaceAnnotationSchema = z
  .object({
    angerLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Anger likelihood.' })
      .exactOptional(),
    blurredLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Blurred likelihood.' })
      .exactOptional(),
    boundingPoly: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }).exactOptional(),
    detectionConfidence: z
      .float32()
      .meta({ description: 'Detection confidence. Range [0, 1].' })
      .exactOptional(),
    fdBoundingPoly: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }).exactOptional(),
    headwearLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Headwear likelihood.' })
      .exactOptional(),
    joyLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Joy likelihood.' })
      .exactOptional(),
    landmarkingConfidence: z
      .float32()
      .meta({ description: 'Face landmarking confidence. Range [0, 1].' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema)
      .meta({ description: 'Detected face landmarks.' })
      .exactOptional(),
    panAngle: z
      .float32()
      .meta({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      })
      .exactOptional(),
    rollAngle: z
      .float32()
      .meta({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      })
      .exactOptional(),
    sorrowLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Sorrow likelihood.' })
      .exactOptional(),
    surpriseLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Surprise likelihood.' })
      .exactOptional(),
    tiltAngle: z
      .float32()
      .meta({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      })
      .exactOptional(),
    underExposedLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Under-exposed likelihood.' })
      .exactOptional(),
  })
  .meta({ description: 'A face annotation object contains the results of face detection.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1FaceAnnotation' })

export type GoogleCloudVisionV1p3beta1FaceAnnotation = z.infer<
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema = z
  .object({
    isPrefix: z
      .boolean()
      .meta({ description: 'True if break prepends the element.' })
      .exactOptional(),
    type: z
      .enum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'])
      .meta({ description: 'Detected break type.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected start or end of a structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak = z.infer<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence of detected language. Range [0, 1].' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected language for a structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage = z.infer<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema = z
  .object({
    detectedBreak: GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema.meta({
      description: 'Detected start or end of a text segment.',
    }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional information detected on the structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p3beta1TextAnnotationTextProperty = z.infer<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p3beta1SymbolSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the symbol.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'The actual UTF-8 representation of the symbol.' })
      .exactOptional(),
  })
  .meta({ description: 'A single symbol representation.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Symbol' })

export type GoogleCloudVisionV1p3beta1Symbol = z.infer<
  typeof GoogleCloudVisionV1p3beta1SymbolSchema
>

export const GoogleCloudVisionV1p3beta1WordSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the word. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the word.',
    }).exactOptional(),
    symbols: z
      .array(GoogleCloudVisionV1p3beta1SymbolSchema)
      .meta({
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A word representation.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Word' })

export type GoogleCloudVisionV1p3beta1Word = z.infer<typeof GoogleCloudVisionV1p3beta1WordSchema>

export const GoogleCloudVisionV1p3beta1ParagraphSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the paragraph.',
    }).exactOptional(),
    words: z
      .array(GoogleCloudVisionV1p3beta1WordSchema)
      .meta({ description: 'List of all words in this paragraph.' })
      .exactOptional(),
  })
  .meta({ description: 'Structural unit of text representing a number of words in certain order.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Paragraph' })

export type GoogleCloudVisionV1p3beta1Paragraph = z.infer<
  typeof GoogleCloudVisionV1p3beta1ParagraphSchema
>

export const GoogleCloudVisionV1p3beta1BlockSchema = z
  .object({
    blockType: z
      .enum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'])
      .meta({ description: 'Detected block type (text, image etc) for this block.' })
      .exactOptional(),
    boundingBox: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the block. Range [0, 1].' })
      .exactOptional(),
    paragraphs: z
      .array(GoogleCloudVisionV1p3beta1ParagraphSchema)
      .meta({ description: 'List of paragraphs in this block (if this blocks is of type text).' })
      .exactOptional(),
    property: GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the block.',
    }).exactOptional(),
  })
  .meta({ description: 'Logical element on the page.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Block' })

export type GoogleCloudVisionV1p3beta1Block = z.infer<typeof GoogleCloudVisionV1p3beta1BlockSchema>

export const GoogleCloudVisionV1p3beta1PageSchema = z
  .object({
    blocks: z
      .array(GoogleCloudVisionV1p3beta1BlockSchema)
      .meta({ description: 'List of blocks of text, images etc on this page.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the page. Range [0, 1].' })
      .exactOptional(),
    height: z
      .int32()
      .meta({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
    property: GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected on the page.',
    }).exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected page from OCR.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Page' })

export type GoogleCloudVisionV1p3beta1Page = z.infer<typeof GoogleCloudVisionV1p3beta1PageSchema>

export const GoogleCloudVisionV1p3beta1TextAnnotationSchema = z
  .object({
    pages: z
      .array(GoogleCloudVisionV1p3beta1PageSchema)
      .meta({ description: 'List of pages detected by OCR.' })
      .exactOptional(),
    text: z.string().meta({ description: 'UTF-8 text detected on the pages.' }).exactOptional(),
  })
  .meta({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotation' })

export type GoogleCloudVisionV1p3beta1TextAnnotation = z.infer<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ColorInfoSchema = z
  .object({
    color: ColorSchema.meta({ description: 'RGB components of the color.' }).exactOptional(),
    pixelFraction: z
      .float32()
      .meta({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Image-specific score for this color. Value in range [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ColorInfo' })

export type GoogleCloudVisionV1p3beta1ColorInfo = z.infer<
  typeof GoogleCloudVisionV1p3beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema = z
  .object({
    colors: z
      .array(GoogleCloudVisionV1p3beta1ColorInfoSchema)
      .meta({ description: 'RGB color values with their score and pixel fraction.' })
      .exactOptional(),
  })
  .meta({ description: 'Set of dominant colors and their corresponding scores.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p3beta1DominantColorsAnnotation = z.infer<
  typeof GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ImagePropertiesSchema = z
  .object({
    dominantColors: GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema.meta({
      description: 'If present, dominant colors completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Stores image properties, such as dominant colors.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ImageProperties' })

export type GoogleCloudVisionV1p3beta1ImageProperties = z.infer<
  typeof GoogleCloudVisionV1p3beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p3beta1LocationInfoSchema = z
  .object({
    latLng: LatLngSchema.meta({ description: 'lat/long location coordinates.' }).exactOptional(),
  })
  .meta({ description: 'Detected entity location information.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1LocationInfo' })

export type GoogleCloudVisionV1p3beta1LocationInfo = z.infer<
  typeof GoogleCloudVisionV1p3beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p3beta1PropertySchema = z
  .object({
    name: z.string().meta({ description: 'Name of the property.' }).exactOptional(),
    uint64Value: z.string().meta({ description: 'Value of numeric properties.' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the property.' }).exactOptional(),
  })
  .meta({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Property' })

export type GoogleCloudVisionV1p3beta1Property = z.infer<
  typeof GoogleCloudVisionV1p3beta1PropertySchema
>

export const GoogleCloudVisionV1p3beta1EntityAnnotationSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Entity textual description, expressed in its `locale` language.' })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      })
      .exactOptional(),
    locations: z
      .array(GoogleCloudVisionV1p3beta1LocationInfoSchema)
      .meta({
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    properties: z
      .array(GoogleCloudVisionV1p3beta1PropertySchema)
      .meta({
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Overall score of the result. Range [0, 1].' })
      .exactOptional(),
    topicality: z
      .float32()
      .meta({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of detected entity features.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1EntityAnnotation' })

export type GoogleCloudVisionV1p3beta1EntityAnnotation = z.infer<
  typeof GoogleCloudVisionV1p3beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description: 'Image region to which this object belongs. This must be populated.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Set of detected objects with bounding boxes.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation = z.infer<
  typeof GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Prediction for what the object in the bounding box is.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation = z.infer<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ProductKeyValueSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A product label represented as a key-value pair.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ProductKeyValue' })

export type GoogleCloudVisionV1p3beta1ProductKeyValue = z.infer<
  typeof GoogleCloudVisionV1p3beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p3beta1ProductSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      })
      .exactOptional(),
    productCategory: z
      .string()
      .meta({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      })
      .exactOptional(),
    productLabels: z
      .array(GoogleCloudVisionV1p3beta1ProductKeyValueSchema)
      .meta({
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Product contains ReferenceImages.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1Product' })

export type GoogleCloudVisionV1p3beta1Product = z.infer<
  typeof GoogleCloudVisionV1p3beta1ProductSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema = z
  .object({
    image: z
      .string()
      .meta({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      })
      .exactOptional(),
    product: GoogleCloudVisionV1p3beta1ProductSchema.meta({
      description: 'The Product.',
    }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a product.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsResult = z.infer<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p3beta1BoundingPolySchema.meta({
      description: 'The bounding polygon around the product detected in the query image.',
    }).exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema)
      .meta({ description: 'List of generic predictions for the object in the bounding box.' })
      .exactOptional(),
    results: z
      .array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult = z.infer<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsSchema = z
  .object({
    indexTime: z
      .string()
      .meta({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      })
      .exactOptional(),
    productGroupedResults: z
      .array(GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema)
      .meta({
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      })
      .exactOptional(),
    results: z
      .array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({ description: 'Results for a product search request.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResults' })

export type GoogleCloudVisionV1p3beta1ProductSearchResults = z.infer<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema = z
  .object({
    adult: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
      })
      .exactOptional(),
    medical: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Likelihood that this is a medical image.' })
      .exactOptional(),
    racy: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
      })
      .exactOptional(),
    spoof: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
      })
      .exactOptional(),
    violence: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p3beta1SafeSearchAnnotation = z.infer<
  typeof GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema = z
  .object({
    label: z.string().meta({ description: 'Label for extra metadata.' }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Label to provide extra metadata for the web detection.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebLabel = z.infer<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema = z
  .object({
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the image.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result image URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for online images.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebImage = z.infer<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema = z
  .object({
    fullMatchingImages: z
      .array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pageTitle: z
      .string()
      .meta({ description: 'Title for the web page, may contain HTML markups.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the web page.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result web page URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for web pages.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebPage = z.infer<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Canonical description of the entity, in English.' })
      .exactOptional(),
    entityId: z.string().meta({ description: 'Opaque entity ID.' }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity deduced from similar images on the Internet.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebEntity = z.infer<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionSchema = z
  .object({
    bestGuessLabels: z
      .array(GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema)
      .meta({
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      })
      .exactOptional(),
    fullMatchingImages: z
      .array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pagesWithMatchingImages: z
      .array(GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema)
      .meta({ description: 'Web pages containing the matching images from the Internet.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    visuallySimilarImages: z
      .array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema)
      .meta({ description: 'The visually similar image results.' })
      .exactOptional(),
    webEntities: z
      .array(GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema)
      .meta({ description: 'Deduced entities from similar images on the Internet.' })
      .exactOptional(),
  })
  .meta({ description: 'Relevant information for the image from the Internet.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1WebDetection' })

export type GoogleCloudVisionV1p3beta1WebDetection = z.infer<
  typeof GoogleCloudVisionV1p3beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema = z
  .object({
    context: GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema.meta({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }).exactOptional(),
    cropHintsAnnotation: GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema.meta({
      description: 'If present, crop hints have completed successfully.',
    }).exactOptional(),
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVisionV1p3beta1FaceAnnotationSchema)
      .meta({ description: 'If present, face detection has completed successfully.' })
      .exactOptional(),
    fullTextAnnotation: GoogleCloudVisionV1p3beta1TextAnnotationSchema.meta({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }).exactOptional(),
    imagePropertiesAnnotation: GoogleCloudVisionV1p3beta1ImagePropertiesSchema.meta({
      description: 'If present, image properties were extracted successfully.',
    }).exactOptional(),
    labelAnnotations: z
      .array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema)
      .meta({ description: 'If present, label detection has completed successfully.' })
      .exactOptional(),
    landmarkAnnotations: z
      .array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema)
      .meta({ description: 'If present, landmark detection has completed successfully.' })
      .exactOptional(),
    localizedObjectAnnotations: z
      .array(GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema)
      .meta({
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      })
      .exactOptional(),
    logoAnnotations: z
      .array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema)
      .meta({ description: 'If present, logo detection has completed successfully.' })
      .exactOptional(),
    productSearchResults: GoogleCloudVisionV1p3beta1ProductSearchResultsSchema.meta({
      description: 'If present, product search has completed successfully.',
    }).exactOptional(),
    safeSearchAnnotation: GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema.meta({
      description: 'If present, safe-search annotation has completed successfully.',
    }).exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema)
      .meta({ description: 'If present, text (OCR) detection has completed successfully.' })
      .exactOptional(),
    webDetection: GoogleCloudVisionV1p3beta1WebDetectionSchema.meta({
      description: 'If present, web detection has completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to an image annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p3beta1AnnotateImageResponse = z.infer<
  typeof GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema = z
  .object({
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }).exactOptional(),
    inputConfig: GoogleCloudVisionV1p3beta1InputConfigSchema.meta({
      description: 'Information about the file for which this response is generated.',
    }).exactOptional(),
    responses: z
      .array(GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema)
      .meta({
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      })
      .exactOptional(),
    totalPages: z
      .int32()
      .meta({ description: 'This field gives the total number of pages in the file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p3beta1AnnotateFileResponse = z.infer<
  typeof GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p3beta1GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the output will be written to.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1GcsDestination' })

export type GoogleCloudVisionV1p3beta1GcsDestination = z.infer<
  typeof GoogleCloudVisionV1p3beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p3beta1OutputConfigSchema = z
  .object({
    batchSize: z
      .int32()
      .meta({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      })
      .exactOptional(),
    gcsDestination: GoogleCloudVisionV1p3beta1GcsDestinationSchema.meta({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }).exactOptional(),
  })
  .meta({ description: 'The desired output location and metadata.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1OutputConfig' })

export type GoogleCloudVisionV1p3beta1OutputConfig = z.infer<
  typeof GoogleCloudVisionV1p3beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema = z
  .object({
    outputConfig: GoogleCloudVisionV1p3beta1OutputConfigSchema.meta({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }).exactOptional(),
  })
  .meta({ description: 'The response for a single offline file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse = z.infer<
  typeof GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema)
      .meta({
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to an async batch file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse = z.infer<
  typeof GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED'])
      .meta({ description: 'The current state of the batch operation.' })
      .exactOptional(),
    submitTime: z
      .string()
      .meta({ description: 'The time when the batch request was submitted to the server.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1BatchOperationMetadata' })

export type GoogleCloudVisionV1p3beta1BatchOperationMetadata = z.infer<
  typeof GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema
>

export const GoogleCloudVisionV1p3beta1ReferenceImageSchema = z
  .object({
    boundingPolys: z
      .array(GoogleCloudVisionV1p3beta1BoundingPolySchema)
      .meta({
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ReferenceImage' })

export type GoogleCloudVisionV1p3beta1ReferenceImage = z.infer<
  typeof GoogleCloudVisionV1p3beta1ReferenceImageSchema
>

export const GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema = z
  .object({
    referenceImages: z
      .array(GoogleCloudVisionV1p3beta1ReferenceImageSchema)
      .meta({ description: 'The list of reference_images that are imported successfully.' })
      .exactOptional(),
    statuses: z
      .array(StatusSchema)
      .meta({
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1ImportProductSetsResponse' })

export type GoogleCloudVisionV1p3beta1ImportProductSetsResponse = z.infer<
  typeof GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema
>

export const GoogleCloudVisionV1p3beta1OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the batch request was received.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'])
      .meta({ description: 'Current state of the batch operation.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time when the operation result was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .meta({ ref: 'GoogleCloudVisionV1p3beta1OperationMetadata' })

export type GoogleCloudVisionV1p3beta1OperationMetadata = z.infer<
  typeof GoogleCloudVisionV1p3beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p4beta1GcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1GcsSource' })

export type GoogleCloudVisionV1p4beta1GcsSource = z.infer<
  typeof GoogleCloudVisionV1p4beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p4beta1InputConfigSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
      })
      .exactOptional(),
    gcsSource: GoogleCloudVisionV1p4beta1GcsSourceSchema.meta({
      description: 'The Google Cloud Storage location to read the input from.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired input location and metadata.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1InputConfig' })

export type GoogleCloudVisionV1p4beta1InputConfig = z.infer<
  typeof GoogleCloudVisionV1p4beta1InputConfigSchema
>

export const GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema = z
  .object({
    pageNumber: z
      .int32()
      .meta({
        description:
          'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'The URI of the file used to produce the image.' })
      .exactOptional(),
  })
  .meta({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p4beta1ImageAnnotationContext = z.infer<
  typeof GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p4beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1NormalizedVertex' })

export type GoogleCloudVisionV1p4beta1NormalizedVertex = z.infer<
  typeof GoogleCloudVisionV1p4beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p4beta1VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.int32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Vertex' })

export type GoogleCloudVisionV1p4beta1Vertex = z.infer<
  typeof GoogleCloudVisionV1p4beta1VertexSchema
>

export const GoogleCloudVisionV1p4beta1BoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudVisionV1p4beta1NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
    vertices: z
      .array(GoogleCloudVisionV1p4beta1VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1BoundingPoly' })

export type GoogleCloudVisionV1p4beta1BoundingPoly = z.infer<
  typeof GoogleCloudVisionV1p4beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p4beta1CropHintSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of this being a salient region. Range [0, 1].' })
      .exactOptional(),
    importanceFraction: z
      .float32()
      .meta({
        description:
          'Fraction of importance of this salient region with respect to the original image.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1CropHint' })

export type GoogleCloudVisionV1p4beta1CropHint = z.infer<
  typeof GoogleCloudVisionV1p4beta1CropHintSchema
>

export const GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema = z
  .object({
    cropHints: z
      .array(GoogleCloudVisionV1p4beta1CropHintSchema)
      .meta({ description: 'Crop hint results.' })
      .exactOptional(),
  })
  .meta({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p4beta1CropHintsAnnotation = z.infer<
  typeof GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1PositionSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
    z: z.float32().meta({ description: 'Z coordinate (or depth).' }).exactOptional(),
  })
  .meta({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Position' })

export type GoogleCloudVisionV1p4beta1Position = z.infer<
  typeof GoogleCloudVisionV1p4beta1PositionSchema
>

export const GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema = z
  .object({
    position: GoogleCloudVisionV1p4beta1PositionSchema.meta({
      description: 'Face landmark position.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Face landmark type.' })
      .exactOptional(),
  })
  .meta({ description: 'A face-specific landmark (for example, a face feature).' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p4beta1FaceAnnotationLandmark = z.infer<
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p4beta1CelebritySchema = z
  .object({
    description: z.string().meta({ description: "The Celebrity's description." }).exactOptional(),
    displayName: z.string().meta({ description: "The Celebrity's display name." }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the preloaded Celebrity. Has the format `builtin/{mid}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Celebrity is a group of Faces with an identity.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Celebrity' })

export type GoogleCloudVisionV1p4beta1Celebrity = z.infer<
  typeof GoogleCloudVisionV1p4beta1CelebritySchema
>

export const GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema = z
  .object({
    celebrity: GoogleCloudVisionV1p4beta1CelebritySchema.meta({
      description: 'The Celebrity that this face was matched to.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Recognition confidence. Range [0, 1].' })
      .exactOptional(),
  })
  .meta({ description: "Information about a face's identity." })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1FaceRecognitionResult' })

export type GoogleCloudVisionV1p4beta1FaceRecognitionResult = z.infer<
  typeof GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema
>

export const GoogleCloudVisionV1p4beta1FaceAnnotationSchema = z
  .object({
    angerLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Anger likelihood.' })
      .exactOptional(),
    blurredLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Blurred likelihood.' })
      .exactOptional(),
    boundingPoly: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }).exactOptional(),
    detectionConfidence: z
      .float32()
      .meta({ description: 'Detection confidence. Range [0, 1].' })
      .exactOptional(),
    fdBoundingPoly: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }).exactOptional(),
    headwearLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Headwear likelihood.' })
      .exactOptional(),
    joyLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Joy likelihood.' })
      .exactOptional(),
    landmarkingConfidence: z
      .float32()
      .meta({ description: 'Face landmarking confidence. Range [0, 1].' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema)
      .meta({ description: 'Detected face landmarks.' })
      .exactOptional(),
    panAngle: z
      .float32()
      .meta({
        description:
          'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
      })
      .exactOptional(),
    recognitionResult: z
      .array(GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema)
      .meta({
        description:
          'Additional recognition information. Only computed if image_context.face_recognition_params is provided, **and** a match is found to a Celebrity in the input CelebritySet. This field is sorted in order of decreasing confidence values.',
      })
      .exactOptional(),
    rollAngle: z
      .float32()
      .meta({
        description:
          'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
      })
      .exactOptional(),
    sorrowLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Sorrow likelihood.' })
      .exactOptional(),
    surpriseLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Surprise likelihood.' })
      .exactOptional(),
    tiltAngle: z
      .float32()
      .meta({
        description:
          "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
      })
      .exactOptional(),
    underExposedLikelihood: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Under-exposed likelihood.' })
      .exactOptional(),
  })
  .meta({ description: 'A face annotation object contains the results of face detection.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1FaceAnnotation' })

export type GoogleCloudVisionV1p4beta1FaceAnnotation = z.infer<
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema = z
  .object({
    isPrefix: z
      .boolean()
      .meta({ description: 'True if break prepends the element.' })
      .exactOptional(),
    type: z
      .enum(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK'])
      .meta({ description: 'Detected break type.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected start or end of a structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak = z.infer<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence of detected language. Range [0, 1].' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected language for a structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage = z.infer<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema = z
  .object({
    detectedBreak: GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema.meta({
      description: 'Detected start or end of a text segment.',
    }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional information detected on the structural component.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p4beta1TextAnnotationTextProperty = z.infer<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p4beta1SymbolSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the symbol.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'The actual UTF-8 representation of the symbol.' })
      .exactOptional(),
  })
  .meta({ description: 'A single symbol representation.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Symbol' })

export type GoogleCloudVisionV1p4beta1Symbol = z.infer<
  typeof GoogleCloudVisionV1p4beta1SymbolSchema
>

export const GoogleCloudVisionV1p4beta1WordSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the word. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the word.',
    }).exactOptional(),
    symbols: z
      .array(GoogleCloudVisionV1p4beta1SymbolSchema)
      .meta({
        description:
          'List of symbols in the word. The order of the symbols follows the natural reading order.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A word representation.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Word' })

export type GoogleCloudVisionV1p4beta1Word = z.infer<typeof GoogleCloudVisionV1p4beta1WordSchema>

export const GoogleCloudVisionV1p4beta1ParagraphSchema = z
  .object({
    boundingBox: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' })
      .exactOptional(),
    property: GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the paragraph.',
    }).exactOptional(),
    words: z
      .array(GoogleCloudVisionV1p4beta1WordSchema)
      .meta({ description: 'List of all words in this paragraph.' })
      .exactOptional(),
  })
  .meta({ description: 'Structural unit of text representing a number of words in certain order.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Paragraph' })

export type GoogleCloudVisionV1p4beta1Paragraph = z.infer<
  typeof GoogleCloudVisionV1p4beta1ParagraphSchema
>

export const GoogleCloudVisionV1p4beta1BlockSchema = z
  .object({
    blockType: z
      .enum(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE'])
      .meta({ description: 'Detected block type (text, image etc) for this block.' })
      .exactOptional(),
    boundingBox: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the block. Range [0, 1].' })
      .exactOptional(),
    paragraphs: z
      .array(GoogleCloudVisionV1p4beta1ParagraphSchema)
      .meta({ description: 'List of paragraphs in this block (if this blocks is of type text).' })
      .exactOptional(),
    property: GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected for the block.',
    }).exactOptional(),
  })
  .meta({ description: 'Logical element on the page.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Block' })

export type GoogleCloudVisionV1p4beta1Block = z.infer<typeof GoogleCloudVisionV1p4beta1BlockSchema>

export const GoogleCloudVisionV1p4beta1PageSchema = z
  .object({
    blocks: z
      .array(GoogleCloudVisionV1p4beta1BlockSchema)
      .meta({ description: 'List of blocks of text, images etc on this page.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence of the OCR results on the page. Range [0, 1].' })
      .exactOptional(),
    height: z
      .int32()
      .meta({
        description:
          'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
    property: GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.meta({
      description: 'Additional information detected on the page.',
    }).exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected page from OCR.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Page' })

export type GoogleCloudVisionV1p4beta1Page = z.infer<typeof GoogleCloudVisionV1p4beta1PageSchema>

export const GoogleCloudVisionV1p4beta1TextAnnotationSchema = z
  .object({
    pages: z
      .array(GoogleCloudVisionV1p4beta1PageSchema)
      .meta({ description: 'List of pages detected by OCR.' })
      .exactOptional(),
    text: z.string().meta({ description: 'UTF-8 text detected on the pages.' }).exactOptional(),
  })
  .meta({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotation' })

export type GoogleCloudVisionV1p4beta1TextAnnotation = z.infer<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ColorInfoSchema = z
  .object({
    color: ColorSchema.meta({ description: 'RGB components of the color.' }).exactOptional(),
    pixelFraction: z
      .float32()
      .meta({
        description:
          'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Image-specific score for this color. Value in range [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ColorInfo' })

export type GoogleCloudVisionV1p4beta1ColorInfo = z.infer<
  typeof GoogleCloudVisionV1p4beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema = z
  .object({
    colors: z
      .array(GoogleCloudVisionV1p4beta1ColorInfoSchema)
      .meta({ description: 'RGB color values with their score and pixel fraction.' })
      .exactOptional(),
  })
  .meta({ description: 'Set of dominant colors and their corresponding scores.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p4beta1DominantColorsAnnotation = z.infer<
  typeof GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ImagePropertiesSchema = z
  .object({
    dominantColors: GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema.meta({
      description: 'If present, dominant colors completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Stores image properties, such as dominant colors.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ImageProperties' })

export type GoogleCloudVisionV1p4beta1ImageProperties = z.infer<
  typeof GoogleCloudVisionV1p4beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p4beta1LocationInfoSchema = z
  .object({
    latLng: LatLngSchema.meta({ description: 'lat/long location coordinates.' }).exactOptional(),
  })
  .meta({ description: 'Detected entity location information.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1LocationInfo' })

export type GoogleCloudVisionV1p4beta1LocationInfo = z.infer<
  typeof GoogleCloudVisionV1p4beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p4beta1PropertySchema = z
  .object({
    name: z.string().meta({ description: 'Name of the property.' }).exactOptional(),
    uint64Value: z.string().meta({ description: 'Value of numeric properties.' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the property.' }).exactOptional(),
  })
  .meta({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Property' })

export type GoogleCloudVisionV1p4beta1Property = z.infer<
  typeof GoogleCloudVisionV1p4beta1PropertySchema
>

export const GoogleCloudVisionV1p4beta1EntityAnnotationSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
        deprecated: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Entity textual description, expressed in its `locale` language.' })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The language code for the locale in which the entity textual `description` is expressed.',
      })
      .exactOptional(),
    locations: z
      .array(GoogleCloudVisionV1p4beta1LocationInfoSchema)
      .meta({
        description:
          'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    properties: z
      .array(GoogleCloudVisionV1p4beta1PropertySchema)
      .meta({
        description:
          'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'Overall score of the result. Range [0, 1].' })
      .exactOptional(),
    topicality: z
      .float32()
      .meta({
        description:
          'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of detected entity features.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1EntityAnnotation' })

export type GoogleCloudVisionV1p4beta1EntityAnnotation = z.infer<
  typeof GoogleCloudVisionV1p4beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description: 'Image region to which this object belongs. This must be populated.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Set of detected objects with bounding boxes.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation = z.infer<
  typeof GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    mid: z
      .string()
      .meta({ description: 'Object ID that should align with EntityAnnotation mid.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Object name, expressed in its `language_code` language.' })
      .exactOptional(),
    score: z.float32().meta({ description: 'Score of the result. Range [0, 1].' }).exactOptional(),
  })
  .meta({ description: 'Prediction for what the object in the bounding box is.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation = z.infer<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ProductKeyValueSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A product label represented as a key-value pair.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ProductKeyValue' })

export type GoogleCloudVisionV1p4beta1ProductKeyValue = z.infer<
  typeof GoogleCloudVisionV1p4beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p4beta1ProductSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
      })
      .exactOptional(),
    productCategory: z
      .string()
      .meta({
        description:
          'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
      })
      .exactOptional(),
    productLabels: z
      .array(GoogleCloudVisionV1p4beta1ProductKeyValueSchema)
      .meta({
        description:
          'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Product contains ReferenceImages.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1Product' })

export type GoogleCloudVisionV1p4beta1Product = z.infer<
  typeof GoogleCloudVisionV1p4beta1ProductSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema = z
  .object({
    image: z
      .string()
      .meta({
        description:
          'The resource name of the image from the product that is the closest match to the query.',
      })
      .exactOptional(),
    product: GoogleCloudVisionV1p4beta1ProductSchema.meta({
      description: 'The Product.',
    }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a product.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsResult = z.infer<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema = z
  .object({
    boundingPoly: GoogleCloudVisionV1p4beta1BoundingPolySchema.meta({
      description: 'The bounding polygon around the product detected in the query image.',
    }).exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema)
      .meta({ description: 'List of generic predictions for the object in the bounding box.' })
      .exactOptional(),
    results: z
      .array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult = z.infer<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsSchema = z
  .object({
    indexTime: z
      .string()
      .meta({
        description:
          'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
      })
      .exactOptional(),
    productGroupedResults: z
      .array(GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema)
      .meta({
        description:
          'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
      })
      .exactOptional(),
    results: z
      .array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema)
      .meta({ description: 'List of results, one for each product match.' })
      .exactOptional(),
  })
  .meta({ description: 'Results for a product search request.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResults' })

export type GoogleCloudVisionV1p4beta1ProductSearchResults = z.infer<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema = z
  .object({
    adult: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
      })
      .exactOptional(),
    medical: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({ description: 'Likelihood that this is a medical image.' })
      .exactOptional(),
    racy: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
      })
      .exactOptional(),
    spoof: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
      })
      .exactOptional(),
    violence: z
      .enum(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY'])
      .meta({
        description:
          'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p4beta1SafeSearchAnnotation = z.infer<
  typeof GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema = z
  .object({
    label: z.string().meta({ description: 'Label for extra metadata.' }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Label to provide extra metadata for the web detection.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebLabel = z.infer<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema = z
  .object({
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the image.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result image URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for online images.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebImage = z.infer<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema = z
  .object({
    fullMatchingImages: z
      .array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Fully matching images on the page. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pageTitle: z
      .string()
      .meta({ description: 'Title for the web page, may contain HTML markups.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: '(Deprecated) Overall relevancy score for the web page.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The result web page URL.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for web pages.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebPage = z.infer<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Canonical description of the entity, in English.' })
      .exactOptional(),
    entityId: z.string().meta({ description: 'Opaque entity ID.' }).exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity deduced from similar images on the Internet.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebEntity = z.infer<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionSchema = z
  .object({
    bestGuessLabels: z
      .array(GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema)
      .meta({
        description:
          "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
      })
      .exactOptional(),
    fullMatchingImages: z
      .array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Fully matching images from the Internet. Can include resized copies of the query image.',
      })
      .exactOptional(),
    pagesWithMatchingImages: z
      .array(GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema)
      .meta({ description: 'Web pages containing the matching images from the Internet.' })
      .exactOptional(),
    partialMatchingImages: z
      .array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
      .meta({
        description:
          'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
      })
      .exactOptional(),
    visuallySimilarImages: z
      .array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema)
      .meta({ description: 'The visually similar image results.' })
      .exactOptional(),
    webEntities: z
      .array(GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema)
      .meta({ description: 'Deduced entities from similar images on the Internet.' })
      .exactOptional(),
  })
  .meta({ description: 'Relevant information for the image from the Internet.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1WebDetection' })

export type GoogleCloudVisionV1p4beta1WebDetection = z.infer<
  typeof GoogleCloudVisionV1p4beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema = z
  .object({
    context: GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema.meta({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }).exactOptional(),
    cropHintsAnnotation: GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema.meta({
      description: 'If present, crop hints have completed successfully.',
    }).exactOptional(),
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVisionV1p4beta1FaceAnnotationSchema)
      .meta({ description: 'If present, face detection has completed successfully.' })
      .exactOptional(),
    fullTextAnnotation: GoogleCloudVisionV1p4beta1TextAnnotationSchema.meta({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }).exactOptional(),
    imagePropertiesAnnotation: GoogleCloudVisionV1p4beta1ImagePropertiesSchema.meta({
      description: 'If present, image properties were extracted successfully.',
    }).exactOptional(),
    labelAnnotations: z
      .array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema)
      .meta({ description: 'If present, label detection has completed successfully.' })
      .exactOptional(),
    landmarkAnnotations: z
      .array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema)
      .meta({ description: 'If present, landmark detection has completed successfully.' })
      .exactOptional(),
    localizedObjectAnnotations: z
      .array(GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema)
      .meta({
        description:
          'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
      })
      .exactOptional(),
    logoAnnotations: z
      .array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema)
      .meta({ description: 'If present, logo detection has completed successfully.' })
      .exactOptional(),
    productSearchResults: GoogleCloudVisionV1p4beta1ProductSearchResultsSchema.meta({
      description: 'If present, product search has completed successfully.',
    }).exactOptional(),
    safeSearchAnnotation: GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema.meta({
      description: 'If present, safe-search annotation has completed successfully.',
    }).exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema)
      .meta({ description: 'If present, text (OCR) detection has completed successfully.' })
      .exactOptional(),
    webDetection: GoogleCloudVisionV1p4beta1WebDetectionSchema.meta({
      description: 'If present, web detection has completed successfully.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to an image annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p4beta1AnnotateImageResponse = z.infer<
  typeof GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema = z
  .object({
    error: StatusSchema.meta({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }).exactOptional(),
    inputConfig: GoogleCloudVisionV1p4beta1InputConfigSchema.meta({
      description: 'Information about the file for which this response is generated.',
    }).exactOptional(),
    responses: z
      .array(GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema)
      .meta({
        description:
          'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
      })
      .exactOptional(),
    totalPages: z
      .int32()
      .meta({ description: 'This field gives the total number of pages in the file.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p4beta1AnnotateFileResponse = z.infer<
  typeof GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p4beta1GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location where the output will be written to.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1GcsDestination' })

export type GoogleCloudVisionV1p4beta1GcsDestination = z.infer<
  typeof GoogleCloudVisionV1p4beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p4beta1OutputConfigSchema = z
  .object({
    batchSize: z
      .int32()
      .meta({
        description:
          'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
      })
      .exactOptional(),
    gcsDestination: GoogleCloudVisionV1p4beta1GcsDestinationSchema.meta({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }).exactOptional(),
  })
  .meta({ description: 'The desired output location and metadata.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1OutputConfig' })

export type GoogleCloudVisionV1p4beta1OutputConfig = z.infer<
  typeof GoogleCloudVisionV1p4beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema = z
  .object({
    outputConfig: GoogleCloudVisionV1p4beta1OutputConfigSchema.meta({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }).exactOptional(),
  })
  .meta({ description: 'The response for a single offline file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse = z.infer<
  typeof GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema)
      .meta({
        description:
          'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to an async batch file annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse = z.infer<
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema = z
  .object({
    outputConfig: GoogleCloudVisionV1p4beta1OutputConfigSchema.meta({
      description: 'The output location and metadata from AsyncBatchAnnotateImagesRequest.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to an async batch image annotation request.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse' })

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse = z.infer<
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema
>

export const GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema)
      .meta({
        description:
          'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of file annotation responses.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse = z.infer<
  typeof GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED'])
      .meta({ description: 'The current state of the batch operation.' })
      .exactOptional(),
    submitTime: z
      .string()
      .meta({ description: 'The time when the batch request was submitted to the server.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1BatchOperationMetadata' })

export type GoogleCloudVisionV1p4beta1BatchOperationMetadata = z.infer<
  typeof GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema
>

export const GoogleCloudVisionV1p4beta1ReferenceImageSchema = z
  .object({
    boundingPolys: z
      .array(GoogleCloudVisionV1p4beta1BoundingPolySchema)
      .meta({
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ReferenceImage' })

export type GoogleCloudVisionV1p4beta1ReferenceImage = z.infer<
  typeof GoogleCloudVisionV1p4beta1ReferenceImageSchema
>

export const GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema = z
  .object({
    referenceImages: z
      .array(GoogleCloudVisionV1p4beta1ReferenceImageSchema)
      .meta({ description: 'The list of reference_images that are imported successfully.' })
      .exactOptional(),
    statuses: z
      .array(StatusSchema)
      .meta({
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1ImportProductSetsResponse' })

export type GoogleCloudVisionV1p4beta1ImportProductSetsResponse = z.infer<
  typeof GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema
>

export const GoogleCloudVisionV1p4beta1OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the batch request was received.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'])
      .meta({ description: 'Current state of the batch operation.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time when the operation result was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .meta({ ref: 'GoogleCloudVisionV1p4beta1OperationMetadata' })

export type GoogleCloudVisionV1p4beta1OperationMetadata = z.infer<
  typeof GoogleCloudVisionV1p4beta1OperationMetadataSchema
>

export const ReferenceImageSchema = z
  .object({
    boundingPolys: z
      .array(BoundingPolySchema)
      .meta({
        description:
          'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  })
  .meta({ ref: 'ReferenceImage' })

export type ReferenceImage = z.infer<typeof ReferenceImageSchema>

export const ImportProductSetsResponseSchema = z
  .object({
    referenceImages: z
      .array(ReferenceImageSchema)
      .meta({ description: 'The list of reference_images that are imported successfully.' })
      .exactOptional(),
    statuses: z
      .array(StatusSchema)
      .meta({
        description:
          'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  })
  .meta({ ref: 'ImportProductSetsResponse' })

export type ImportProductSetsResponse = z.infer<typeof ImportProductSetsResponseSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .meta({ ref: 'Operation' })

export type Operation = z.infer<typeof OperationSchema>

export const OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the batch request was received.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED'])
      .meta({ description: 'Current state of the batch operation.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time when the operation result was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .meta({ ref: 'OperationMetadata' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
