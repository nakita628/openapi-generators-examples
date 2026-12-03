import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
    }),
  ),
})
  .annotate({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .annotate({ identifier: 'GcsSource' })

export type GcsSource = Schema.Schema.Type<typeof GcsSourceSchema>

export const InputConfigSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description: 'The Google Cloud Storage location to read the input from.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
    }),
  ),
})
  .annotate({ description: 'The desired input location and metadata.' })
  .annotate({ identifier: 'InputConfig' })

export type InputConfig = Schema.Schema.Type<typeof InputConfigSchema>

export const ImageAnnotationContextSchema = Schema.Struct({
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the file used to produce the image.' }),
  ),
})
  .annotate({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .annotate({ identifier: 'ImageAnnotationContext' })

export type ImageAnnotationContext = Schema.Schema.Type<typeof ImageAnnotationContextSchema>

export const NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'NormalizedVertex' })

export type NormalizedVertex = Schema.Schema.Type<typeof NormalizedVertexSchema>

export const VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'Vertex' })

export type Vertex = Schema.Schema.Type<typeof VertexSchema>

export const BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(VertexSchema).annotate({ description: 'The bounding polygon vertices.' }),
  ),
})
  .annotate({ description: 'A bounding polygon for the detected image annotation.' })
  .annotate({ identifier: 'BoundingPoly' })

export type BoundingPoly = Schema.Schema.Type<typeof BoundingPolySchema>

export const CropHintSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
  ),
  importanceFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Fraction of importance of this salient region with respect to the original image.',
    }),
  ),
})
  .annotate({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .annotate({ identifier: 'CropHint' })

export type CropHint = Schema.Schema.Type<typeof CropHintSchema>

export const CropHintsAnnotationSchema = Schema.Struct({
  cropHints: Schema.optionalKey(
    Schema.Array(CropHintSchema).annotate({ description: 'Crop hint results.' }),
  ),
})
  .annotate({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .annotate({ identifier: 'CropHintsAnnotation' })

export type CropHintsAnnotation = Schema.Schema.Type<typeof CropHintsAnnotationSchema>

export const PositionSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
  z: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Z coordinate (or depth).' }),
  ),
})
  .annotate({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'Position' })

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const LandmarkSchema = Schema.Struct({
  position: Schema.optionalKey(PositionSchema.annotate({ description: 'Face landmark position.' })),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Face landmark type.' }),
  ),
})
  .annotate({ description: 'A face-specific landmark (for example, a face feature).' })
  .annotate({ identifier: 'Landmark' })

export type Landmark = Schema.Schema.Type<typeof LandmarkSchema>

export const FaceAnnotationSchema = Schema.Struct({
  angerLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Anger likelihood.' }),
  ),
  blurredLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Blurred likelihood.' }),
  ),
  boundingPoly: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }),
  ),
  detectionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detection confidence. Range [0, 1].' }),
  ),
  fdBoundingPoly: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }),
  ),
  headwearLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Headwear likelihood.' }),
  ),
  joyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Joy likelihood.' }),
  ),
  landmarkingConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Face landmarking confidence. Range [0, 1].' }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(LandmarkSchema).annotate({ description: 'Detected face landmarks.' }),
  ),
  panAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    }),
  ),
  rollAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    }),
  ),
  sorrowLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Sorrow likelihood.' }),
  ),
  surpriseLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Surprise likelihood.' }),
  ),
  tiltAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    }),
  ),
  underExposedLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Under-exposed likelihood.' }),
  ),
})
  .annotate({ description: 'A face annotation object contains the results of face detection.' })
  .annotate({ identifier: 'FaceAnnotation' })

export type FaceAnnotation = Schema.Schema.Type<typeof FaceAnnotationSchema>

export const DetectedBreakSchema = Schema.Struct({
  isPrefix: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if break prepends the element.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'SPACE',
      'SURE_SPACE',
      'EOL_SURE_SPACE',
      'HYPHEN',
      'LINE_BREAK',
    ]).annotate({ description: 'Detected break type.' }),
  ),
})
  .annotate({ description: 'Detected start or end of a structural component.' })
  .annotate({ identifier: 'DetectedBreak' })

export type DetectedBreak = Schema.Schema.Type<typeof DetectedBreakSchema>

export const DetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of detected language. Range [0, 1].' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Detected language for a structural component.' })
  .annotate({ identifier: 'DetectedLanguage' })

export type DetectedLanguage = Schema.Schema.Type<typeof DetectedLanguageSchema>

export const TextPropertySchema = Schema.Struct({
  detectedBreak: Schema.optionalKey(
    DetectedBreakSchema.annotate({ description: 'Detected start or end of a text segment.' }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(DetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
})
  .annotate({ description: 'Additional information detected on the structural component.' })
  .annotate({ identifier: 'TextProperty' })

export type TextProperty = Schema.Schema.Type<typeof TextPropertySchema>

export const SymbolSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    TextPropertySchema.annotate({ description: 'Additional information detected for the symbol.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The actual UTF-8 representation of the symbol.' }),
  ),
})
  .annotate({ description: 'A single symbol representation.' })
  .annotate({ identifier: 'Symbol' })

export type Symbol = Schema.Schema.Type<typeof SymbolSchema>

export const WordSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    TextPropertySchema.annotate({ description: 'Additional information detected for the word.' }),
  ),
  symbols: Schema.optionalKey(
    Schema.Array(SymbolSchema).annotate({
      description:
        'List of symbols in the word. The order of the symbols follows the natural reading order.',
    }),
  ),
})
  .annotate({ description: 'A word representation.' })
  .annotate({ identifier: 'Word' })

export type Word = Schema.Schema.Type<typeof WordSchema>

export const ParagraphSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    TextPropertySchema.annotate({
      description: 'Additional information detected for the paragraph.',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(WordSchema).annotate({ description: 'List of all words in this paragraph.' }),
  ),
})
  .annotate({
    description: 'Structural unit of text representing a number of words in certain order.',
  })
  .annotate({ identifier: 'Paragraph' })

export type Paragraph = Schema.Schema.Type<typeof ParagraphSchema>

export const BlockSchema = Schema.Struct({
  blockType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']).annotate({
      description: 'Detected block type (text, image etc) for this block.',
    }),
  ),
  boundingBox: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
  ),
  paragraphs: Schema.optionalKey(
    Schema.Array(ParagraphSchema).annotate({
      description: 'List of paragraphs in this block (if this blocks is of type text).',
    }),
  ),
  property: Schema.optionalKey(
    TextPropertySchema.annotate({ description: 'Additional information detected for the block.' }),
  ),
})
  .annotate({ description: 'Logical element on the page.' })
  .annotate({ identifier: 'Block' })

export type Block = Schema.Schema.Type<typeof BlockSchema>

export const PageSchema = Schema.Struct({
  blocks: Schema.optionalKey(
    Schema.Array(BlockSchema).annotate({
      description: 'List of blocks of text, images etc on this page.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
  property: Schema.optionalKey(
    TextPropertySchema.annotate({ description: 'Additional information detected on the page.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
})
  .annotate({ description: 'Detected page from OCR.' })
  .annotate({ identifier: 'Page' })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const TextAnnotationSchema = Schema.Struct({
  pages: Schema.optionalKey(
    Schema.Array(PageSchema).annotate({ description: 'List of pages detected by OCR.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'UTF-8 text detected on the pages.' }),
  ),
})
  .annotate({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .annotate({ identifier: 'TextAnnotation' })

export type TextAnnotation = Schema.Schema.Type<typeof TextAnnotationSchema>

export const ColorSchema = Schema.Struct({
  alpha: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    }),
  ),
  blue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of blue in the color as a value in the interval [0, 1].',
    }),
  ),
  green: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of green in the color as a value in the interval [0, 1].',
    }),
  ),
  red: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of red in the color as a value in the interval [0, 1].',
    }),
  ),
})
  .annotate({
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  })
  .annotate({ identifier: 'Color' })

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const ColorInfoSchema = Schema.Struct({
  color: Schema.optionalKey(ColorSchema.annotate({ description: 'RGB components of the color.' })),
  pixelFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
  ),
})
  .annotate({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .annotate({ identifier: 'ColorInfo' })

export type ColorInfo = Schema.Schema.Type<typeof ColorInfoSchema>

export const DominantColorsAnnotationSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Array(ColorInfoSchema).annotate({
      description: 'RGB color values with their score and pixel fraction.',
    }),
  ),
})
  .annotate({ description: 'Set of dominant colors and their corresponding scores.' })
  .annotate({ identifier: 'DominantColorsAnnotation' })

export type DominantColorsAnnotation = Schema.Schema.Type<typeof DominantColorsAnnotationSchema>

export const ImagePropertiesSchema = Schema.Struct({
  dominantColors: Schema.optionalKey(
    DominantColorsAnnotationSchema.annotate({
      description: 'If present, dominant colors completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Stores image properties, such as dominant colors.' })
  .annotate({ identifier: 'ImageProperties' })

export type ImageProperties = Schema.Schema.Type<typeof ImagePropertiesSchema>

export const LatLngSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
    }),
  ),
})
  .annotate({
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  })
  .annotate({ identifier: 'LatLng' })

export type LatLng = Schema.Schema.Type<typeof LatLngSchema>

export const LocationInfoSchema = Schema.Struct({
  latLng: Schema.optionalKey(
    LatLngSchema.annotate({ description: 'lat/long location coordinates.' }),
  ),
})
  .annotate({ description: 'Detected entity location information.' })
  .annotate({ identifier: 'LocationInfo' })

export type LocationInfo = Schema.Schema.Type<typeof LocationInfoSchema>

export const PropertySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the property.' })),
  uint64Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of numeric properties.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the property.' })),
})
  .annotate({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .annotate({ identifier: 'Property' })

export type Property = Schema.Schema.Type<typeof PropertySchema>

export const EntityAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity textual description, expressed in its `locale` language.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language code for the locale in which the entity textual `description` is expressed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LocationInfoSchema).annotate({
      description:
        'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(PropertySchema).annotate({
      description:
        'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Overall score of the result. Range [0, 1].' }),
  ),
  topicality: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    }),
  ),
})
  .annotate({ description: 'Set of detected entity features.' })
  .annotate({ identifier: 'EntityAnnotation' })

export type EntityAnnotation = Schema.Schema.Type<typeof EntityAnnotationSchema>

export const LocalizedObjectAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description: 'Image region to which this object belongs. This must be populated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Set of detected objects with bounding boxes.' })
  .annotate({ identifier: 'LocalizedObjectAnnotation' })

export type LocalizedObjectAnnotation = Schema.Schema.Type<typeof LocalizedObjectAnnotationSchema>

export const ObjectAnnotationSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Prediction for what the object in the bounding box is.' })
  .annotate({ identifier: 'ObjectAnnotation' })

export type ObjectAnnotation = Schema.Schema.Type<typeof ObjectAnnotationSchema>

export const KeyValueSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
})
  .annotate({ description: 'A product label represented as a key-value pair.' })
  .annotate({ identifier: 'KeyValue' })

export type KeyValue = Schema.Schema.Type<typeof KeyValueSchema>

export const ProductSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
    }),
  ),
  productCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
    }),
  ),
  productLabels: Schema.optionalKey(
    Schema.Array(KeyValueSchema).annotate({
      description:
        'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    }),
  ),
})
  .annotate({ description: 'A Product contains ReferenceImages.' })
  .annotate({ identifier: 'Product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ResultSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the image from the product that is the closest match to the query.',
    }),
  ),
  product: Schema.optionalKey(ProductSchema.annotate({ description: 'The Product.' })),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    }),
  ),
})
  .annotate({ description: 'Information about a product.' })
  .annotate({ identifier: 'Result' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const GroupedResultSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description: 'The bounding polygon around the product detected in the query image.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(ObjectAnnotationSchema).annotate({
      description: 'List of generic predictions for the object in the bounding box.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(ResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .annotate({ identifier: 'GroupedResult' })

export type GroupedResult = Schema.Schema.Type<typeof GroupedResultSchema>

export const ProductSearchResultsSchema = Schema.Struct({
  indexTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
    }),
  ),
  productGroupedResults: Schema.optionalKey(
    Schema.Array(GroupedResultSchema).annotate({
      description:
        'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(ResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({ description: 'Results for a product search request.' })
  .annotate({ identifier: 'ProductSearchResults' })

export type ProductSearchResults = Schema.Schema.Type<typeof ProductSearchResultsSchema>

export const SafeSearchAnnotationSchema = Schema.Struct({
  adult: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
    }),
  ),
  medical: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood that this is a medical image.' }),
  ),
  racy: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
    }),
  ),
  spoof: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
    }),
  ),
  violence: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
    }),
  ),
})
  .annotate({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .annotate({ identifier: 'SafeSearchAnnotation' })

export type SafeSearchAnnotation = Schema.Schema.Type<typeof SafeSearchAnnotationSchema>

export const WebLabelSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Label for extra metadata.' })),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Label to provide extra metadata for the web detection.' })
  .annotate({ identifier: 'WebLabel' })

export type WebLabel = Schema.Schema.Type<typeof WebLabelSchema>

export const WebImageSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the image.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result image URL.' })),
})
  .annotate({ description: 'Metadata for online images.' })
  .annotate({ identifier: 'WebImage' })

export type WebImage = Schema.Schema.Type<typeof WebImageSchema>

export const WebPageSchema = Schema.Struct({
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(WebImageSchema).annotate({
      description:
        'Fully matching images on the page. Can include resized copies of the query image.',
    }),
  ),
  pageTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for the web page, may contain HTML markups.' }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(WebImageSchema).annotate({
      description:
        'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the web page.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result web page URL.' })),
})
  .annotate({ description: 'Metadata for web pages.' })
  .annotate({ identifier: 'WebPage' })

export type WebPage = Schema.Schema.Type<typeof WebPageSchema>

export const WebEntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Canonical description of the entity, in English.' }),
  ),
  entityId: Schema.optionalKey(Schema.String.annotate({ description: 'Opaque entity ID.' })),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    }),
  ),
})
  .annotate({ description: 'Entity deduced from similar images on the Internet.' })
  .annotate({ identifier: 'WebEntity' })

export type WebEntity = Schema.Schema.Type<typeof WebEntitySchema>

export const WebDetectionSchema = Schema.Struct({
  bestGuessLabels: Schema.optionalKey(
    Schema.Array(WebLabelSchema).annotate({
      description:
        "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    }),
  ),
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(WebImageSchema).annotate({
      description:
        'Fully matching images from the Internet. Can include resized copies of the query image.',
    }),
  ),
  pagesWithMatchingImages: Schema.optionalKey(
    Schema.Array(WebPageSchema).annotate({
      description: 'Web pages containing the matching images from the Internet.',
    }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(WebImageSchema).annotate({
      description:
        'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  visuallySimilarImages: Schema.optionalKey(
    Schema.Array(WebImageSchema).annotate({ description: 'The visually similar image results.' }),
  ),
  webEntities: Schema.optionalKey(
    Schema.Array(WebEntitySchema).annotate({
      description: 'Deduced entities from similar images on the Internet.',
    }),
  ),
})
  .annotate({ description: 'Relevant information for the image from the Internet.' })
  .annotate({ identifier: 'WebDetection' })

export type WebDetection = Schema.Schema.Type<typeof WebDetectionSchema>

export const AnnotateImageResponseSchema = Schema.Struct({
  context: Schema.optionalKey(
    ImageAnnotationContextSchema.annotate({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }),
  ),
  cropHintsAnnotation: Schema.optionalKey(
    CropHintsAnnotationSchema.annotate({
      description: 'If present, crop hints have completed successfully.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(FaceAnnotationSchema).annotate({
      description: 'If present, face detection has completed successfully.',
    }),
  ),
  fullTextAnnotation: Schema.optionalKey(
    TextAnnotationSchema.annotate({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }),
  ),
  imagePropertiesAnnotation: Schema.optionalKey(
    ImagePropertiesSchema.annotate({
      description: 'If present, image properties were extracted successfully.',
    }),
  ),
  labelAnnotations: Schema.optionalKey(
    Schema.Array(EntityAnnotationSchema).annotate({
      description: 'If present, label detection has completed successfully.',
    }),
  ),
  landmarkAnnotations: Schema.optionalKey(
    Schema.Array(EntityAnnotationSchema).annotate({
      description: 'If present, landmark detection has completed successfully.',
    }),
  ),
  localizedObjectAnnotations: Schema.optionalKey(
    Schema.Array(LocalizedObjectAnnotationSchema).annotate({
      description:
        'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    }),
  ),
  logoAnnotations: Schema.optionalKey(
    Schema.Array(EntityAnnotationSchema).annotate({
      description: 'If present, logo detection has completed successfully.',
    }),
  ),
  productSearchResults: Schema.optionalKey(
    ProductSearchResultsSchema.annotate({
      description: 'If present, product search has completed successfully.',
    }),
  ),
  safeSearchAnnotation: Schema.optionalKey(
    SafeSearchAnnotationSchema.annotate({
      description: 'If present, safe-search annotation has completed successfully.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(EntityAnnotationSchema).annotate({
      description: 'If present, text (OCR) detection has completed successfully.',
    }),
  ),
  webDetection: Schema.optionalKey(
    WebDetectionSchema.annotate({
      description: 'If present, web detection has completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Response to an image annotation request.' })
  .annotate({ identifier: 'AnnotateImageResponse' })

export type AnnotateImageResponse = Schema.Schema.Type<typeof AnnotateImageResponseSchema>

export const AnnotateFileResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    InputConfigSchema.annotate({
      description: 'Information about the file for which this response is generated.',
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(AnnotateImageResponseSchema).annotate({
      description:
        'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'This field gives the total number of pages in the file.',
    }),
  ),
})
  .annotate({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .annotate({ identifier: 'AnnotateFileResponse' })

export type AnnotateFileResponse = Schema.Schema.Type<typeof AnnotateFileResponseSchema>

export const GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
    }),
  ),
})
  .annotate({
    description: 'The Google Cloud Storage location where the output will be written to.',
  })
  .annotate({ identifier: 'GcsDestination' })

export type GcsDestination = Schema.Schema.Type<typeof GcsDestinationSchema>

export const OutputConfigSchema = Schema.Struct({
  batchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }),
  ),
})
  .annotate({ description: 'The desired output location and metadata.' })
  .annotate({ identifier: 'OutputConfig' })

export type OutputConfig = Schema.Schema.Type<typeof OutputConfigSchema>

export const AsyncAnnotateFileResponseSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    OutputConfigSchema.annotate({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }),
  ),
})
  .annotate({ description: 'The response for a single offline file annotation request.' })
  .annotate({ identifier: 'AsyncAnnotateFileResponse' })

export type AsyncAnnotateFileResponse = Schema.Schema.Type<typeof AsyncAnnotateFileResponseSchema>

export const AsyncBatchAnnotateFilesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(AsyncAnnotateFileResponseSchema).annotate({
      description:
        'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({ description: 'Response to an async batch file annotation request.' })
  .annotate({ identifier: 'AsyncBatchAnnotateFilesResponse' })

export type AsyncBatchAnnotateFilesResponse = Schema.Schema.Type<
  typeof AsyncBatchAnnotateFilesResponseSchema
>

export const AsyncBatchAnnotateImagesResponseSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    OutputConfigSchema.annotate({
      description: 'The output location and metadata from AsyncBatchAnnotateImagesRequest.',
    }),
  ),
})
  .annotate({ description: 'Response to an async batch image annotation request.' })
  .annotate({ identifier: 'AsyncBatchAnnotateImagesResponse' })

export type AsyncBatchAnnotateImagesResponse = Schema.Schema.Type<
  typeof AsyncBatchAnnotateImagesResponseSchema
>

export const BatchAnnotateFilesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(AnnotateFileResponseSchema).annotate({
      description:
        'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({ description: 'A list of file annotation responses.' })
  .annotate({ identifier: 'BatchAnnotateFilesResponse' })

export type BatchAnnotateFilesResponse = Schema.Schema.Type<typeof BatchAnnotateFilesResponseSchema>

export const BatchOperationMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PROCESSING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The current state of the batch operation.' }),
  ),
  submitTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time when the batch request was submitted to the server.',
    }),
  ),
})
  .annotate({
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'BatchOperationMetadata' })

export type BatchOperationMetadata = Schema.Schema.Type<typeof BatchOperationMetadataSchema>

export const GoogleCloudVisionV1p1beta1FeatureSchema = Schema.Struct({
  maxResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of results of this type. Does not apply to `TEXT_DETECTION`, `DOCUMENT_TEXT_DETECTION`, or `CROP_HINTS`.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Model to use for the feature. Supported values: "builtin/stable" (the default if unset) and "builtin/latest". `DOCUMENT_TEXT_DETECTION` and `TEXT_DETECTION` also support "builtin/weekly" for the bleeding edge release updated weekly.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The feature type.' }),
  ),
})
  .annotate({
    description:
      'The type of Google Cloud Vision API detection to perform, and the maximum number of results to return for that type. Multiple `Feature` objects can be specified in the `features` list.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Feature' })

export type GoogleCloudVisionV1p1beta1Feature = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1FeatureSchema
>

export const GoogleCloudVisionV1p1beta1CropHintsParamsSchema = Schema.Struct({
  aspectRatios: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Aspect ratios in floats, representing the ratio of the width to the height of the image. For example, if the desired aspect ratio is 4/3, the corresponding float value should be 1.33333. If not specified, the best possible crop is returned. The number of provided aspect ratios is limited to a maximum of 16; any aspect ratios provided after the 16th are ignored.',
    }),
  ),
})
  .annotate({ description: 'Parameters for crop hints annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1CropHintsParams' })

export type GoogleCloudVisionV1p1beta1CropHintsParams = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1CropHintsParamsSchema
>

export const GoogleCloudVisionV1p1beta1LatLongRectSchema = Schema.Struct({
  maxLatLng: Schema.optionalKey(LatLngSchema.annotate({ description: 'Max lat/long pair.' })),
  minLatLng: Schema.optionalKey(LatLngSchema.annotate({ description: 'Min lat/long pair.' })),
})
  .annotate({ description: 'Rectangle determined by min and max `LatLng` pairs.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1LatLongRect' })

export type GoogleCloudVisionV1p1beta1LatLongRect = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1LatLongRectSchema
>

export const GoogleCloudVisionV1p1beta1NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1NormalizedVertex' })

export type GoogleCloudVisionV1p1beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p1beta1VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Vertex' })

export type GoogleCloudVisionV1p1beta1Vertex = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1VertexSchema
>

export const GoogleCloudVisionV1p1beta1BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1VertexSchema).annotate({
      description: 'The bounding polygon vertices.',
    }),
  ),
})
  .annotate({ description: 'A bounding polygon for the detected image annotation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1BoundingPoly' })

export type GoogleCloudVisionV1p1beta1BoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchParamsSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        'The bounding polygon around the area of interest in the image. If it is not specified, system discretion will be applied.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filtering expression. This can be used to restrict search results based on Product labels. We currently support an AND of OR of key-value expressions, where each expression within an OR must have the same key. An \'=\' should be used to connect the key and value. For example, "(color = red OR color = blue) AND brand = Google" is acceptable, but "(color = red OR brand = Google)" is not acceptable. "color: red" is not acceptable because it uses a \':\' instead of an \'=\'.',
    }),
  ),
  productCategories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of product categories to search in. Currently, we only consider the first category, and either "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1", or "general-v1" should be specified. The legacy categories "homegoods", "apparel", and "toys" are still supported but will be deprecated. For new products, please use "homegoods-v2", "apparel-v2", or "toys-v2" for better product search accuracy. It is recommended to migrate existing products to these categories as well.',
    }),
  ),
  productSet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of a ProductSet to be searched for similar images. Format is: `projects/PROJECT_ID/locations/LOC_ID/productSets/PRODUCT_SET_ID`.',
    }),
  ),
})
  .annotate({ description: 'Parameters for a product search request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ProductSearchParams' })

export type GoogleCloudVisionV1p1beta1ProductSearchParams = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ProductSearchParamsSchema
>

export const GoogleCloudVisionV1p1beta1TextDetectionParamsSchema = Schema.Struct({
  advancedOcrOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
    }),
  ),
  enableTextDetectionConfidenceScore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'By default, Cloud Vision API only includes confidence score for DOCUMENT_TEXT_DETECTION result. Set the flag to true to include confidence score for TEXT_DETECTION as well.',
    }),
  ),
})
  .annotate({
    description:
      'Parameters for text detections. This is used to control TEXT_DETECTION and DOCUMENT_TEXT_DETECTION features.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1TextDetectionParams' })

export type GoogleCloudVisionV1p1beta1TextDetectionParams = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1TextDetectionParamsSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionParamsSchema = Schema.Struct({
  includeGeoResults: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This field has no effect on results.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'Parameters for web detection request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1WebDetectionParams' })

export type GoogleCloudVisionV1p1beta1WebDetectionParams = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1WebDetectionParamsSchema
>

export const GoogleCloudVisionV1p1beta1ImageContextSchema = Schema.Struct({
  cropHintsParams: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1CropHintsParamsSchema.annotate({
      description: 'Parameters for crop hints annotation request.',
    }),
  ),
  languageHints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of languages to use for TEXT_DETECTION. In most cases, an empty value yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting `language_hints` is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong). Text detection returns an error if one or more of the specified languages is not one of the [supported languages](https://cloud.google.com/vision/docs/languages).',
    }),
  ),
  latLongRect: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1LatLongRectSchema.annotate({ description: 'Not used.' }),
  ),
  productSearchParams: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ProductSearchParamsSchema.annotate({
      description: 'Parameters for product search.',
    }),
  ),
  textDetectionParams: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1TextDetectionParamsSchema.annotate({
      description: 'Parameters for text detection and document text detection.',
    }),
  ),
  webDetectionParams: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1WebDetectionParamsSchema.annotate({
      description: 'Parameters for web detection.',
    }),
  ),
})
  .annotate({ description: 'Image context and/or feature-specific parameters.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ImageContext' })

export type GoogleCloudVisionV1p1beta1ImageContext = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ImageContextSchema
>

export const GoogleCloudVisionV1p1beta1GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
    }),
  ),
})
  .annotate({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1GcsSource' })

export type GoogleCloudVisionV1p1beta1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p1beta1InputConfigSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1GcsSourceSchema.annotate({
      description: 'The Google Cloud Storage location to read the input from.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
    }),
  ),
})
  .annotate({ description: 'The desired input location and metadata.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1InputConfig' })

export type GoogleCloudVisionV1p1beta1InputConfig = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1InputConfigSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema = Schema.Struct({
  features: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1FeatureSchema).annotate({
      description: 'Required. Requested features.',
    }),
  ),
  imageContext: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ImageContextSchema.annotate({
      description: 'Additional context that may accompany the image(s) in the file.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1InputConfigSchema.annotate({
      description: 'Required. Information about the input file.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Pages of the file to perform image annotation. Pages starts from 1, we assume the first page of the file is page 1. At most 5 pages are supported per request. Pages can be negative. Page 1 means the first page. Page 2 means the second page. Page -1 means the last page. Page -2 means the second to the last page. If the file is GIF instead of PDF or TIFF, page refers to GIF frames. If this field is empty, by default the service performs image annotation for the first 5 pages of the file.',
    }),
  ),
})
  .annotate({ description: 'A request to annotate one single file, e.g. a PDF, TIFF or GIF file.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AnnotateFileRequest' })

export type GoogleCloudVisionV1p1beta1AnnotateFileRequest = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema
>

export const GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema = Schema.Struct({
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the file used to produce the image.' }),
  ),
})
  .annotate({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p1beta1ImageAnnotationContext = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p1beta1CropHintSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
  ),
  importanceFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Fraction of importance of this salient region with respect to the original image.',
    }),
  ),
})
  .annotate({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1CropHint' })

export type GoogleCloudVisionV1p1beta1CropHint = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1CropHintSchema
>

export const GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema = Schema.Struct({
  cropHints: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1CropHintSchema).annotate({
      description: 'Crop hint results.',
    }),
  ),
})
  .annotate({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p1beta1CropHintsAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1PositionSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
  z: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Z coordinate (or depth).' }),
  ),
})
  .annotate({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Position' })

export type GoogleCloudVisionV1p1beta1Position = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1PositionSchema
>

export const GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema = Schema.Struct({
  position: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1PositionSchema.annotate({ description: 'Face landmark position.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Face landmark type.' }),
  ),
})
  .annotate({ description: 'A face-specific landmark (for example, a face feature).' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p1beta1FaceAnnotationLandmark = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p1beta1FaceAnnotationSchema = Schema.Struct({
  angerLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Anger likelihood.' }),
  ),
  blurredLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Blurred likelihood.' }),
  ),
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }),
  ),
  detectionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detection confidence. Range [0, 1].' }),
  ),
  fdBoundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }),
  ),
  headwearLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Headwear likelihood.' }),
  ),
  joyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Joy likelihood.' }),
  ),
  landmarkingConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Face landmarking confidence. Range [0, 1].' }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema).annotate({
      description: 'Detected face landmarks.',
    }),
  ),
  panAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    }),
  ),
  rollAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    }),
  ),
  sorrowLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Sorrow likelihood.' }),
  ),
  surpriseLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Surprise likelihood.' }),
  ),
  tiltAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    }),
  ),
  underExposedLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Under-exposed likelihood.' }),
  ),
})
  .annotate({ description: 'A face annotation object contains the results of face detection.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1FaceAnnotation' })

export type GoogleCloudVisionV1p1beta1FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema = Schema.Struct({
  isPrefix: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if break prepends the element.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'SPACE',
      'SURE_SPACE',
      'EOL_SURE_SPACE',
      'HYPHEN',
      'LINE_BREAK',
    ]).annotate({ description: 'Detected break type.' }),
  ),
})
  .annotate({ description: 'Detected start or end of a structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of detected language. Range [0, 1].' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Detected language for a structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema = Schema.Struct({
  detectedBreak: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema.annotate({
      description: 'Detected start or end of a text segment.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
})
  .annotate({ description: 'Additional information detected on the structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p1beta1TextAnnotationTextProperty = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p1beta1SymbolSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the symbol.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The actual UTF-8 representation of the symbol.' }),
  ),
})
  .annotate({ description: 'A single symbol representation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Symbol' })

export type GoogleCloudVisionV1p1beta1Symbol = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1SymbolSchema
>

export const GoogleCloudVisionV1p1beta1WordSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the word.',
    }),
  ),
  symbols: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1SymbolSchema).annotate({
      description:
        'List of symbols in the word. The order of the symbols follows the natural reading order.',
    }),
  ),
})
  .annotate({ description: 'A word representation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Word' })

export type GoogleCloudVisionV1p1beta1Word = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1WordSchema
>

export const GoogleCloudVisionV1p1beta1ParagraphSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the paragraph.',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WordSchema).annotate({
      description: 'List of all words in this paragraph.',
    }),
  ),
})
  .annotate({
    description: 'Structural unit of text representing a number of words in certain order.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Paragraph' })

export type GoogleCloudVisionV1p1beta1Paragraph = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ParagraphSchema
>

export const GoogleCloudVisionV1p1beta1BlockSchema = Schema.Struct({
  blockType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']).annotate({
      description: 'Detected block type (text, image etc) for this block.',
    }),
  ),
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
  ),
  paragraphs: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1ParagraphSchema).annotate({
      description: 'List of paragraphs in this block (if this blocks is of type text).',
    }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the block.',
    }),
  ),
})
  .annotate({ description: 'Logical element on the page.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Block' })

export type GoogleCloudVisionV1p1beta1Block = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1BlockSchema
>

export const GoogleCloudVisionV1p1beta1PageSchema = Schema.Struct({
  blocks: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1BlockSchema).annotate({
      description: 'List of blocks of text, images etc on this page.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected on the page.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
})
  .annotate({ description: 'Detected page from OCR.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Page' })

export type GoogleCloudVisionV1p1beta1Page = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1PageSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationSchema = Schema.Struct({
  pages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1PageSchema).annotate({
      description: 'List of pages detected by OCR.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'UTF-8 text detected on the pages.' }),
  ),
})
  .annotate({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1TextAnnotation' })

export type GoogleCloudVisionV1p1beta1TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ColorInfoSchema = Schema.Struct({
  color: Schema.optionalKey(ColorSchema.annotate({ description: 'RGB components of the color.' })),
  pixelFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
  ),
})
  .annotate({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ColorInfo' })

export type GoogleCloudVisionV1p1beta1ColorInfo = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1ColorInfoSchema).annotate({
      description: 'RGB color values with their score and pixel fraction.',
    }),
  ),
})
  .annotate({ description: 'Set of dominant colors and their corresponding scores.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p1beta1DominantColorsAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ImagePropertiesSchema = Schema.Struct({
  dominantColors: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema.annotate({
      description: 'If present, dominant colors completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Stores image properties, such as dominant colors.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ImageProperties' })

export type GoogleCloudVisionV1p1beta1ImageProperties = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p1beta1LocationInfoSchema = Schema.Struct({
  latLng: Schema.optionalKey(
    LatLngSchema.annotate({ description: 'lat/long location coordinates.' }),
  ),
})
  .annotate({ description: 'Detected entity location information.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1LocationInfo' })

export type GoogleCloudVisionV1p1beta1LocationInfo = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p1beta1PropertySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the property.' })),
  uint64Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of numeric properties.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the property.' })),
})
  .annotate({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Property' })

export type GoogleCloudVisionV1p1beta1Property = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1PropertySchema
>

export const GoogleCloudVisionV1p1beta1EntityAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity textual description, expressed in its `locale` language.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language code for the locale in which the entity textual `description` is expressed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1LocationInfoSchema).annotate({
      description:
        'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1PropertySchema).annotate({
      description:
        'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Overall score of the result. Range [0, 1].' }),
  ),
  topicality: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    }),
  ),
})
  .annotate({ description: 'Set of detected entity features.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1EntityAnnotation' })

export type GoogleCloudVisionV1p1beta1EntityAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description: 'Image region to which this object belongs. This must be populated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Set of detected objects with bounding boxes.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Prediction for what the object in the bounding box is.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ProductKeyValueSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
})
  .annotate({ description: 'A product label represented as a key-value pair.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ProductKeyValue' })

export type GoogleCloudVisionV1p1beta1ProductKeyValue = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p1beta1ProductSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
    }),
  ),
  productCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
    }),
  ),
  productLabels: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1ProductKeyValueSchema).annotate({
      description:
        'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    }),
  ),
})
  .annotate({ description: 'A Product contains ReferenceImages.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Product' })

export type GoogleCloudVisionV1p1beta1Product = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ProductSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the image from the product that is the closest match to the query.',
    }),
  ),
  product: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ProductSchema.annotate({ description: 'The Product.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    }),
  ),
})
  .annotate({ description: 'Information about a product.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1BoundingPolySchema.annotate({
      description: 'The bounding polygon around the product detected in the query image.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema).annotate({
      description: 'List of generic predictions for the object in the bounding box.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsSchema = Schema.Struct({
  indexTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
    }),
  ),
  productGroupedResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema).annotate({
      description:
        'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({ description: 'Results for a product search request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ProductSearchResults' })

export type GoogleCloudVisionV1p1beta1ProductSearchResults = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema = Schema.Struct({
  adult: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
    }),
  ),
  medical: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood that this is a medical image.' }),
  ),
  racy: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
    }),
  ),
  spoof: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
    }),
  ),
  violence: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
    }),
  ),
})
  .annotate({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p1beta1SafeSearchAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Label for extra metadata.' })),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Label to provide extra metadata for the web detection.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebLabel = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the image.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result image URL.' })),
})
  .annotate({ description: 'Metadata for online images.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebImage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema = Schema.Struct({
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema).annotate({
      description:
        'Fully matching images on the page. Can include resized copies of the query image.',
    }),
  ),
  pageTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for the web page, may contain HTML markups.' }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema).annotate({
      description:
        'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the web page.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result web page URL.' })),
})
  .annotate({ description: 'Metadata for web pages.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebPage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Canonical description of the entity, in English.' }),
  ),
  entityId: Schema.optionalKey(Schema.String.annotate({ description: 'Opaque entity ID.' })),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    }),
  ),
})
  .annotate({ description: 'Entity deduced from similar images on the Internet.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p1beta1WebDetectionWebEntity = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionSchema = Schema.Struct({
  bestGuessLabels: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema).annotate({
      description:
        "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    }),
  ),
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema).annotate({
      description:
        'Fully matching images from the Internet. Can include resized copies of the query image.',
    }),
  ),
  pagesWithMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema).annotate({
      description: 'Web pages containing the matching images from the Internet.',
    }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema).annotate({
      description:
        'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  visuallySimilarImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema).annotate({
      description: 'The visually similar image results.',
    }),
  ),
  webEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema).annotate({
      description: 'Deduced entities from similar images on the Internet.',
    }),
  ),
})
  .annotate({ description: 'Relevant information for the image from the Internet.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1WebDetection' })

export type GoogleCloudVisionV1p1beta1WebDetection = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema = Schema.Struct({
  context: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema.annotate({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }),
  ),
  cropHintsAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema.annotate({
      description: 'If present, crop hints have completed successfully.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1FaceAnnotationSchema).annotate({
      description: 'If present, face detection has completed successfully.',
    }),
  ),
  fullTextAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1TextAnnotationSchema.annotate({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }),
  ),
  imagePropertiesAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ImagePropertiesSchema.annotate({
      description: 'If present, image properties were extracted successfully.',
    }),
  ),
  labelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema).annotate({
      description: 'If present, label detection has completed successfully.',
    }),
  ),
  landmarkAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema).annotate({
      description: 'If present, landmark detection has completed successfully.',
    }),
  ),
  localizedObjectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema).annotate({
      description:
        'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    }),
  ),
  logoAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema).annotate({
      description: 'If present, logo detection has completed successfully.',
    }),
  ),
  productSearchResults: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ProductSearchResultsSchema.annotate({
      description: 'If present, product search has completed successfully.',
    }),
  ),
  safeSearchAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema.annotate({
      description: 'If present, safe-search annotation has completed successfully.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema).annotate({
      description: 'If present, text (OCR) detection has completed successfully.',
    }),
  ),
  webDetection: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1WebDetectionSchema.annotate({
      description: 'If present, web detection has completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Response to an image annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p1beta1AnnotateImageResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1InputConfigSchema.annotate({
      description: 'Information about the file for which this response is generated.',
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema).annotate({
      description:
        'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'This field gives the total number of pages in the file.',
    }),
  ),
})
  .annotate({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p1beta1AnnotateFileResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p1beta1ImageSourceSchema = Schema.Struct({
  gcsImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Use `image_uri` instead.** The Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
    }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI of the source image. Can be either: 1. A Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info. 2. A publicly-accessible image HTTP/HTTPS URL. When fetching images from HTTP/HTTPS URLs, Google cannot guarantee that the request will be completed. Your request may fail if the specified host denies the request (e.g. due to request throttling or DOS prevention), or if Google throttles requests to the site for abuse prevention. You should not depend on externally-hosted images for production applications. When both `gcs_image_uri` and `image_uri` are specified, `image_uri` takes precedence.',
    }),
  ),
})
  .annotate({
    description: 'External image source (Google Cloud Storage or web URL image location).',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1ImageSource' })

export type GoogleCloudVisionV1p1beta1ImageSource = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ImageSourceSchema
>

export const GoogleCloudVisionV1p1beta1ImageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Image content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateImages requests. It does not work for AsyncBatchAnnotateImages requests.',
    }),
  ),
  source: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ImageSourceSchema.annotate({
      description:
        'Google Cloud Storage image location, or publicly-accessible image URL. If both `content` and `source` are provided for an image, `content` takes precedence and is used to perform the image annotation request.',
    }),
  ),
})
  .annotate({ description: 'Client image to perform Google Cloud Vision API tasks over.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1Image' })

export type GoogleCloudVisionV1p1beta1Image = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1ImageSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema = Schema.Struct({
  features: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1FeatureSchema).annotate({
      description: 'Requested features.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ImageSchema.annotate({ description: 'The image to be processed.' }),
  ),
  imageContext: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ImageContextSchema.annotate({
      description: 'Additional context that may accompany the image.',
    }),
  ),
})
  .annotate({
    description:
      'Request for performing Google Cloud Vision API tasks over a user-provided image, with user-requested features, and with context information.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AnnotateImageRequest' })

export type GoogleCloudVisionV1p1beta1AnnotateImageRequest = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema
>

export const GoogleCloudVisionV1p1beta1GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
    }),
  ),
})
  .annotate({
    description: 'The Google Cloud Storage location where the output will be written to.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1GcsDestination' })

export type GoogleCloudVisionV1p1beta1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p1beta1OutputConfigSchema = Schema.Struct({
  batchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1GcsDestinationSchema.annotate({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }),
  ),
})
  .annotate({ description: 'The desired output location and metadata.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1OutputConfig' })

export type GoogleCloudVisionV1p1beta1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema = Schema.Struct({
  features: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1FeatureSchema).annotate({
      description: 'Required. Requested features.',
    }),
  ),
  imageContext: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1ImageContextSchema.annotate({
      description: 'Additional context that may accompany the image(s) in the file.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1InputConfigSchema.annotate({
      description: 'Required. Information about the input file.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1OutputConfigSchema.annotate({
      description: 'Required. The desired output location and metadata (e.g. format).',
    }),
  ),
})
  .annotate({ description: 'An offline file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest' })

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema
>

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1OutputConfigSchema.annotate({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }),
  ),
})
  .annotate({ description: 'The response for a single offline file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema).annotate({
      description: 'Required. Individual async file annotation requests for this batch.',
    }),
  ),
})
  .annotate({
    description: 'Multiple async file annotation requests are batched into a single service call.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema).annotate({
      description:
        'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({ description: 'Response to an async batch file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p1beta1OutputConfigSchema.annotate({
      description: 'Required. The desired output location and metadata (e.g. format).',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema).annotate({
      description: 'Required. Individual image annotation requests for this batch.',
    }),
  ),
})
  .annotate({ description: 'Request for async image annotation for a list of images.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest' })

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema).annotate({
      description:
        'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({
    description: 'A list of requests to annotate files using the BatchAnnotateFiles API.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema).annotate({
      description:
        'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({ description: 'A list of file annotation responses.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema).annotate({
      description: 'Required. Individual image annotation requests for this batch.',
    }),
  ),
})
  .annotate({
    description: 'Multiple image annotation requests are batched into a single service call.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema).annotate({
      description: 'Individual responses to image annotation requests within the batch.',
    }),
  ),
})
  .annotate({ description: 'Response to a batch image annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse' })

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema
>

export const GoogleCloudVisionV1p1beta1OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the batch request was received.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']).annotate({
      description: 'Current state of the batch operation.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation result was last updated.' }),
  ),
})
  .annotate({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p1beta1OperationMetadata' })

export type GoogleCloudVisionV1p1beta1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p1beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p2beta1GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
    }),
  ),
})
  .annotate({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1GcsSource' })

export type GoogleCloudVisionV1p2beta1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p2beta1InputConfigSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1GcsSourceSchema.annotate({
      description: 'The Google Cloud Storage location to read the input from.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
    }),
  ),
})
  .annotate({ description: 'The desired input location and metadata.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1InputConfig' })

export type GoogleCloudVisionV1p2beta1InputConfig = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1InputConfigSchema
>

export const GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema = Schema.Struct({
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the file used to produce the image.' }),
  ),
})
  .annotate({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p2beta1ImageAnnotationContext = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p2beta1NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1NormalizedVertex' })

export type GoogleCloudVisionV1p2beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p2beta1VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Vertex' })

export type GoogleCloudVisionV1p2beta1Vertex = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1VertexSchema
>

export const GoogleCloudVisionV1p2beta1BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1VertexSchema).annotate({
      description: 'The bounding polygon vertices.',
    }),
  ),
})
  .annotate({ description: 'A bounding polygon for the detected image annotation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1BoundingPoly' })

export type GoogleCloudVisionV1p2beta1BoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p2beta1CropHintSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
  ),
  importanceFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Fraction of importance of this salient region with respect to the original image.',
    }),
  ),
})
  .annotate({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1CropHint' })

export type GoogleCloudVisionV1p2beta1CropHint = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1CropHintSchema
>

export const GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema = Schema.Struct({
  cropHints: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1CropHintSchema).annotate({
      description: 'Crop hint results.',
    }),
  ),
})
  .annotate({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p2beta1CropHintsAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1PositionSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
  z: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Z coordinate (or depth).' }),
  ),
})
  .annotate({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Position' })

export type GoogleCloudVisionV1p2beta1Position = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1PositionSchema
>

export const GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema = Schema.Struct({
  position: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1PositionSchema.annotate({ description: 'Face landmark position.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Face landmark type.' }),
  ),
})
  .annotate({ description: 'A face-specific landmark (for example, a face feature).' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p2beta1FaceAnnotationLandmark = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p2beta1FaceAnnotationSchema = Schema.Struct({
  angerLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Anger likelihood.' }),
  ),
  blurredLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Blurred likelihood.' }),
  ),
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }),
  ),
  detectionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detection confidence. Range [0, 1].' }),
  ),
  fdBoundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }),
  ),
  headwearLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Headwear likelihood.' }),
  ),
  joyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Joy likelihood.' }),
  ),
  landmarkingConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Face landmarking confidence. Range [0, 1].' }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema).annotate({
      description: 'Detected face landmarks.',
    }),
  ),
  panAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    }),
  ),
  rollAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    }),
  ),
  sorrowLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Sorrow likelihood.' }),
  ),
  surpriseLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Surprise likelihood.' }),
  ),
  tiltAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    }),
  ),
  underExposedLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Under-exposed likelihood.' }),
  ),
})
  .annotate({ description: 'A face annotation object contains the results of face detection.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1FaceAnnotation' })

export type GoogleCloudVisionV1p2beta1FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema = Schema.Struct({
  isPrefix: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if break prepends the element.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'SPACE',
      'SURE_SPACE',
      'EOL_SURE_SPACE',
      'HYPHEN',
      'LINE_BREAK',
    ]).annotate({ description: 'Detected break type.' }),
  ),
})
  .annotate({ description: 'Detected start or end of a structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of detected language. Range [0, 1].' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Detected language for a structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema = Schema.Struct({
  detectedBreak: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema.annotate({
      description: 'Detected start or end of a text segment.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
})
  .annotate({ description: 'Additional information detected on the structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p2beta1TextAnnotationTextProperty = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p2beta1SymbolSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the symbol.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The actual UTF-8 representation of the symbol.' }),
  ),
})
  .annotate({ description: 'A single symbol representation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Symbol' })

export type GoogleCloudVisionV1p2beta1Symbol = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1SymbolSchema
>

export const GoogleCloudVisionV1p2beta1WordSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the word.',
    }),
  ),
  symbols: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1SymbolSchema).annotate({
      description:
        'List of symbols in the word. The order of the symbols follows the natural reading order.',
    }),
  ),
})
  .annotate({ description: 'A word representation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Word' })

export type GoogleCloudVisionV1p2beta1Word = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1WordSchema
>

export const GoogleCloudVisionV1p2beta1ParagraphSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the paragraph.',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WordSchema).annotate({
      description: 'List of all words in this paragraph.',
    }),
  ),
})
  .annotate({
    description: 'Structural unit of text representing a number of words in certain order.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Paragraph' })

export type GoogleCloudVisionV1p2beta1Paragraph = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ParagraphSchema
>

export const GoogleCloudVisionV1p2beta1BlockSchema = Schema.Struct({
  blockType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']).annotate({
      description: 'Detected block type (text, image etc) for this block.',
    }),
  ),
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
  ),
  paragraphs: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1ParagraphSchema).annotate({
      description: 'List of paragraphs in this block (if this blocks is of type text).',
    }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the block.',
    }),
  ),
})
  .annotate({ description: 'Logical element on the page.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Block' })

export type GoogleCloudVisionV1p2beta1Block = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1BlockSchema
>

export const GoogleCloudVisionV1p2beta1PageSchema = Schema.Struct({
  blocks: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1BlockSchema).annotate({
      description: 'List of blocks of text, images etc on this page.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected on the page.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
})
  .annotate({ description: 'Detected page from OCR.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Page' })

export type GoogleCloudVisionV1p2beta1Page = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1PageSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationSchema = Schema.Struct({
  pages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1PageSchema).annotate({
      description: 'List of pages detected by OCR.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'UTF-8 text detected on the pages.' }),
  ),
})
  .annotate({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1TextAnnotation' })

export type GoogleCloudVisionV1p2beta1TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ColorInfoSchema = Schema.Struct({
  color: Schema.optionalKey(ColorSchema.annotate({ description: 'RGB components of the color.' })),
  pixelFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
  ),
})
  .annotate({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1ColorInfo' })

export type GoogleCloudVisionV1p2beta1ColorInfo = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1ColorInfoSchema).annotate({
      description: 'RGB color values with their score and pixel fraction.',
    }),
  ),
})
  .annotate({ description: 'Set of dominant colors and their corresponding scores.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p2beta1DominantColorsAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ImagePropertiesSchema = Schema.Struct({
  dominantColors: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema.annotate({
      description: 'If present, dominant colors completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Stores image properties, such as dominant colors.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1ImageProperties' })

export type GoogleCloudVisionV1p2beta1ImageProperties = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p2beta1LocationInfoSchema = Schema.Struct({
  latLng: Schema.optionalKey(
    LatLngSchema.annotate({ description: 'lat/long location coordinates.' }),
  ),
})
  .annotate({ description: 'Detected entity location information.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1LocationInfo' })

export type GoogleCloudVisionV1p2beta1LocationInfo = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p2beta1PropertySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the property.' })),
  uint64Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of numeric properties.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the property.' })),
})
  .annotate({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Property' })

export type GoogleCloudVisionV1p2beta1Property = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1PropertySchema
>

export const GoogleCloudVisionV1p2beta1EntityAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity textual description, expressed in its `locale` language.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language code for the locale in which the entity textual `description` is expressed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1LocationInfoSchema).annotate({
      description:
        'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1PropertySchema).annotate({
      description:
        'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Overall score of the result. Range [0, 1].' }),
  ),
  topicality: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    }),
  ),
})
  .annotate({ description: 'Set of detected entity features.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1EntityAnnotation' })

export type GoogleCloudVisionV1p2beta1EntityAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description: 'Image region to which this object belongs. This must be populated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Set of detected objects with bounding boxes.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Prediction for what the object in the bounding box is.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ProductKeyValueSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
})
  .annotate({ description: 'A product label represented as a key-value pair.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1ProductKeyValue' })

export type GoogleCloudVisionV1p2beta1ProductKeyValue = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p2beta1ProductSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
    }),
  ),
  productCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
    }),
  ),
  productLabels: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1ProductKeyValueSchema).annotate({
      description:
        'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    }),
  ),
})
  .annotate({ description: 'A Product contains ReferenceImages.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1Product' })

export type GoogleCloudVisionV1p2beta1Product = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ProductSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the image from the product that is the closest match to the query.',
    }),
  ),
  product: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1ProductSchema.annotate({ description: 'The Product.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    }),
  ),
})
  .annotate({ description: 'Information about a product.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1BoundingPolySchema.annotate({
      description: 'The bounding polygon around the product detected in the query image.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema).annotate({
      description: 'List of generic predictions for the object in the bounding box.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsSchema = Schema.Struct({
  indexTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
    }),
  ),
  productGroupedResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema).annotate({
      description:
        'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({ description: 'Results for a product search request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1ProductSearchResults' })

export type GoogleCloudVisionV1p2beta1ProductSearchResults = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema = Schema.Struct({
  adult: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
    }),
  ),
  medical: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood that this is a medical image.' }),
  ),
  racy: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
    }),
  ),
  spoof: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
    }),
  ),
  violence: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
    }),
  ),
})
  .annotate({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p2beta1SafeSearchAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Label for extra metadata.' })),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Label to provide extra metadata for the web detection.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebLabel = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the image.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result image URL.' })),
})
  .annotate({ description: 'Metadata for online images.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebImage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema = Schema.Struct({
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema).annotate({
      description:
        'Fully matching images on the page. Can include resized copies of the query image.',
    }),
  ),
  pageTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for the web page, may contain HTML markups.' }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema).annotate({
      description:
        'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the web page.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result web page URL.' })),
})
  .annotate({ description: 'Metadata for web pages.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebPage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Canonical description of the entity, in English.' }),
  ),
  entityId: Schema.optionalKey(Schema.String.annotate({ description: 'Opaque entity ID.' })),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    }),
  ),
})
  .annotate({ description: 'Entity deduced from similar images on the Internet.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p2beta1WebDetectionWebEntity = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionSchema = Schema.Struct({
  bestGuessLabels: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema).annotate({
      description:
        "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    }),
  ),
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema).annotate({
      description:
        'Fully matching images from the Internet. Can include resized copies of the query image.',
    }),
  ),
  pagesWithMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema).annotate({
      description: 'Web pages containing the matching images from the Internet.',
    }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema).annotate({
      description:
        'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  visuallySimilarImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema).annotate({
      description: 'The visually similar image results.',
    }),
  ),
  webEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema).annotate({
      description: 'Deduced entities from similar images on the Internet.',
    }),
  ),
})
  .annotate({ description: 'Relevant information for the image from the Internet.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1WebDetection' })

export type GoogleCloudVisionV1p2beta1WebDetection = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema = Schema.Struct({
  context: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema.annotate({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }),
  ),
  cropHintsAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema.annotate({
      description: 'If present, crop hints have completed successfully.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1FaceAnnotationSchema).annotate({
      description: 'If present, face detection has completed successfully.',
    }),
  ),
  fullTextAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1TextAnnotationSchema.annotate({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }),
  ),
  imagePropertiesAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1ImagePropertiesSchema.annotate({
      description: 'If present, image properties were extracted successfully.',
    }),
  ),
  labelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema).annotate({
      description: 'If present, label detection has completed successfully.',
    }),
  ),
  landmarkAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema).annotate({
      description: 'If present, landmark detection has completed successfully.',
    }),
  ),
  localizedObjectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema).annotate({
      description:
        'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    }),
  ),
  logoAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema).annotate({
      description: 'If present, logo detection has completed successfully.',
    }),
  ),
  productSearchResults: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1ProductSearchResultsSchema.annotate({
      description: 'If present, product search has completed successfully.',
    }),
  ),
  safeSearchAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema.annotate({
      description: 'If present, safe-search annotation has completed successfully.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema).annotate({
      description: 'If present, text (OCR) detection has completed successfully.',
    }),
  ),
  webDetection: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1WebDetectionSchema.annotate({
      description: 'If present, web detection has completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Response to an image annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p2beta1AnnotateImageResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1InputConfigSchema.annotate({
      description: 'Information about the file for which this response is generated.',
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema).annotate({
      description:
        'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'This field gives the total number of pages in the file.',
    }),
  ),
})
  .annotate({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p2beta1AnnotateFileResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p2beta1GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
    }),
  ),
})
  .annotate({
    description: 'The Google Cloud Storage location where the output will be written to.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1GcsDestination' })

export type GoogleCloudVisionV1p2beta1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p2beta1OutputConfigSchema = Schema.Struct({
  batchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1GcsDestinationSchema.annotate({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }),
  ),
})
  .annotate({ description: 'The desired output location and metadata.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1OutputConfig' })

export type GoogleCloudVisionV1p2beta1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p2beta1OutputConfigSchema.annotate({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }),
  ),
})
  .annotate({ description: 'The response for a single offline file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema).annotate({
      description:
        'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({ description: 'Response to an async batch file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p2beta1OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the batch request was received.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']).annotate({
      description: 'Current state of the batch operation.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation result was last updated.' }),
  ),
})
  .annotate({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p2beta1OperationMetadata' })

export type GoogleCloudVisionV1p2beta1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p2beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p3beta1GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
    }),
  ),
})
  .annotate({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1GcsSource' })

export type GoogleCloudVisionV1p3beta1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p3beta1InputConfigSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1GcsSourceSchema.annotate({
      description: 'The Google Cloud Storage location to read the input from.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
    }),
  ),
})
  .annotate({ description: 'The desired input location and metadata.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1InputConfig' })

export type GoogleCloudVisionV1p3beta1InputConfig = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1InputConfigSchema
>

export const GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema = Schema.Struct({
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the file used to produce the image.' }),
  ),
})
  .annotate({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p3beta1ImageAnnotationContext = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p3beta1NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1NormalizedVertex' })

export type GoogleCloudVisionV1p3beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p3beta1VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Vertex' })

export type GoogleCloudVisionV1p3beta1Vertex = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1VertexSchema
>

export const GoogleCloudVisionV1p3beta1BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1VertexSchema).annotate({
      description: 'The bounding polygon vertices.',
    }),
  ),
})
  .annotate({ description: 'A bounding polygon for the detected image annotation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1BoundingPoly' })

export type GoogleCloudVisionV1p3beta1BoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p3beta1CropHintSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
  ),
  importanceFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Fraction of importance of this salient region with respect to the original image.',
    }),
  ),
})
  .annotate({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1CropHint' })

export type GoogleCloudVisionV1p3beta1CropHint = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1CropHintSchema
>

export const GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema = Schema.Struct({
  cropHints: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1CropHintSchema).annotate({
      description: 'Crop hint results.',
    }),
  ),
})
  .annotate({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p3beta1CropHintsAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1PositionSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
  z: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Z coordinate (or depth).' }),
  ),
})
  .annotate({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Position' })

export type GoogleCloudVisionV1p3beta1Position = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1PositionSchema
>

export const GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema = Schema.Struct({
  position: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1PositionSchema.annotate({ description: 'Face landmark position.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Face landmark type.' }),
  ),
})
  .annotate({ description: 'A face-specific landmark (for example, a face feature).' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p3beta1FaceAnnotationLandmark = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p3beta1FaceAnnotationSchema = Schema.Struct({
  angerLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Anger likelihood.' }),
  ),
  blurredLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Blurred likelihood.' }),
  ),
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }),
  ),
  detectionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detection confidence. Range [0, 1].' }),
  ),
  fdBoundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }),
  ),
  headwearLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Headwear likelihood.' }),
  ),
  joyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Joy likelihood.' }),
  ),
  landmarkingConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Face landmarking confidence. Range [0, 1].' }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema).annotate({
      description: 'Detected face landmarks.',
    }),
  ),
  panAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    }),
  ),
  rollAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    }),
  ),
  sorrowLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Sorrow likelihood.' }),
  ),
  surpriseLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Surprise likelihood.' }),
  ),
  tiltAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    }),
  ),
  underExposedLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Under-exposed likelihood.' }),
  ),
})
  .annotate({ description: 'A face annotation object contains the results of face detection.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1FaceAnnotation' })

export type GoogleCloudVisionV1p3beta1FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema = Schema.Struct({
  isPrefix: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if break prepends the element.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'SPACE',
      'SURE_SPACE',
      'EOL_SURE_SPACE',
      'HYPHEN',
      'LINE_BREAK',
    ]).annotate({ description: 'Detected break type.' }),
  ),
})
  .annotate({ description: 'Detected start or end of a structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of detected language. Range [0, 1].' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Detected language for a structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema = Schema.Struct({
  detectedBreak: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema.annotate({
      description: 'Detected start or end of a text segment.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
})
  .annotate({ description: 'Additional information detected on the structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p3beta1TextAnnotationTextProperty = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p3beta1SymbolSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the symbol.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The actual UTF-8 representation of the symbol.' }),
  ),
})
  .annotate({ description: 'A single symbol representation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Symbol' })

export type GoogleCloudVisionV1p3beta1Symbol = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1SymbolSchema
>

export const GoogleCloudVisionV1p3beta1WordSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the word.',
    }),
  ),
  symbols: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1SymbolSchema).annotate({
      description:
        'List of symbols in the word. The order of the symbols follows the natural reading order.',
    }),
  ),
})
  .annotate({ description: 'A word representation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Word' })

export type GoogleCloudVisionV1p3beta1Word = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1WordSchema
>

export const GoogleCloudVisionV1p3beta1ParagraphSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the paragraph.',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WordSchema).annotate({
      description: 'List of all words in this paragraph.',
    }),
  ),
})
  .annotate({
    description: 'Structural unit of text representing a number of words in certain order.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Paragraph' })

export type GoogleCloudVisionV1p3beta1Paragraph = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ParagraphSchema
>

export const GoogleCloudVisionV1p3beta1BlockSchema = Schema.Struct({
  blockType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']).annotate({
      description: 'Detected block type (text, image etc) for this block.',
    }),
  ),
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
  ),
  paragraphs: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1ParagraphSchema).annotate({
      description: 'List of paragraphs in this block (if this blocks is of type text).',
    }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the block.',
    }),
  ),
})
  .annotate({ description: 'Logical element on the page.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Block' })

export type GoogleCloudVisionV1p3beta1Block = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1BlockSchema
>

export const GoogleCloudVisionV1p3beta1PageSchema = Schema.Struct({
  blocks: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1BlockSchema).annotate({
      description: 'List of blocks of text, images etc on this page.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected on the page.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
})
  .annotate({ description: 'Detected page from OCR.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Page' })

export type GoogleCloudVisionV1p3beta1Page = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1PageSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationSchema = Schema.Struct({
  pages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1PageSchema).annotate({
      description: 'List of pages detected by OCR.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'UTF-8 text detected on the pages.' }),
  ),
})
  .annotate({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1TextAnnotation' })

export type GoogleCloudVisionV1p3beta1TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ColorInfoSchema = Schema.Struct({
  color: Schema.optionalKey(ColorSchema.annotate({ description: 'RGB components of the color.' })),
  pixelFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
  ),
})
  .annotate({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ColorInfo' })

export type GoogleCloudVisionV1p3beta1ColorInfo = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1ColorInfoSchema).annotate({
      description: 'RGB color values with their score and pixel fraction.',
    }),
  ),
})
  .annotate({ description: 'Set of dominant colors and their corresponding scores.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p3beta1DominantColorsAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ImagePropertiesSchema = Schema.Struct({
  dominantColors: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema.annotate({
      description: 'If present, dominant colors completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Stores image properties, such as dominant colors.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ImageProperties' })

export type GoogleCloudVisionV1p3beta1ImageProperties = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p3beta1LocationInfoSchema = Schema.Struct({
  latLng: Schema.optionalKey(
    LatLngSchema.annotate({ description: 'lat/long location coordinates.' }),
  ),
})
  .annotate({ description: 'Detected entity location information.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1LocationInfo' })

export type GoogleCloudVisionV1p3beta1LocationInfo = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p3beta1PropertySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the property.' })),
  uint64Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of numeric properties.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the property.' })),
})
  .annotate({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Property' })

export type GoogleCloudVisionV1p3beta1Property = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1PropertySchema
>

export const GoogleCloudVisionV1p3beta1EntityAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity textual description, expressed in its `locale` language.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language code for the locale in which the entity textual `description` is expressed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1LocationInfoSchema).annotate({
      description:
        'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1PropertySchema).annotate({
      description:
        'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Overall score of the result. Range [0, 1].' }),
  ),
  topicality: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    }),
  ),
})
  .annotate({ description: 'Set of detected entity features.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1EntityAnnotation' })

export type GoogleCloudVisionV1p3beta1EntityAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description: 'Image region to which this object belongs. This must be populated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Set of detected objects with bounding boxes.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Prediction for what the object in the bounding box is.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ProductKeyValueSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
})
  .annotate({ description: 'A product label represented as a key-value pair.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ProductKeyValue' })

export type GoogleCloudVisionV1p3beta1ProductKeyValue = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p3beta1ProductSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
    }),
  ),
  productCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
    }),
  ),
  productLabels: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1ProductKeyValueSchema).annotate({
      description:
        'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    }),
  ),
})
  .annotate({ description: 'A Product contains ReferenceImages.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1Product' })

export type GoogleCloudVisionV1p3beta1Product = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ProductSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the image from the product that is the closest match to the query.',
    }),
  ),
  product: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1ProductSchema.annotate({ description: 'The Product.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    }),
  ),
})
  .annotate({ description: 'Information about a product.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1BoundingPolySchema.annotate({
      description: 'The bounding polygon around the product detected in the query image.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema).annotate({
      description: 'List of generic predictions for the object in the bounding box.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsSchema = Schema.Struct({
  indexTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
    }),
  ),
  productGroupedResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema).annotate({
      description:
        'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({ description: 'Results for a product search request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ProductSearchResults' })

export type GoogleCloudVisionV1p3beta1ProductSearchResults = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema = Schema.Struct({
  adult: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
    }),
  ),
  medical: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood that this is a medical image.' }),
  ),
  racy: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
    }),
  ),
  spoof: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
    }),
  ),
  violence: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
    }),
  ),
})
  .annotate({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p3beta1SafeSearchAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Label for extra metadata.' })),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Label to provide extra metadata for the web detection.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebLabel = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the image.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result image URL.' })),
})
  .annotate({ description: 'Metadata for online images.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebImage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema = Schema.Struct({
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema).annotate({
      description:
        'Fully matching images on the page. Can include resized copies of the query image.',
    }),
  ),
  pageTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for the web page, may contain HTML markups.' }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema).annotate({
      description:
        'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the web page.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result web page URL.' })),
})
  .annotate({ description: 'Metadata for web pages.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebPage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Canonical description of the entity, in English.' }),
  ),
  entityId: Schema.optionalKey(Schema.String.annotate({ description: 'Opaque entity ID.' })),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    }),
  ),
})
  .annotate({ description: 'Entity deduced from similar images on the Internet.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p3beta1WebDetectionWebEntity = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionSchema = Schema.Struct({
  bestGuessLabels: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema).annotate({
      description:
        "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    }),
  ),
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema).annotate({
      description:
        'Fully matching images from the Internet. Can include resized copies of the query image.',
    }),
  ),
  pagesWithMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema).annotate({
      description: 'Web pages containing the matching images from the Internet.',
    }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema).annotate({
      description:
        'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  visuallySimilarImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema).annotate({
      description: 'The visually similar image results.',
    }),
  ),
  webEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema).annotate({
      description: 'Deduced entities from similar images on the Internet.',
    }),
  ),
})
  .annotate({ description: 'Relevant information for the image from the Internet.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1WebDetection' })

export type GoogleCloudVisionV1p3beta1WebDetection = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema = Schema.Struct({
  context: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema.annotate({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }),
  ),
  cropHintsAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema.annotate({
      description: 'If present, crop hints have completed successfully.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1FaceAnnotationSchema).annotate({
      description: 'If present, face detection has completed successfully.',
    }),
  ),
  fullTextAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1TextAnnotationSchema.annotate({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }),
  ),
  imagePropertiesAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1ImagePropertiesSchema.annotate({
      description: 'If present, image properties were extracted successfully.',
    }),
  ),
  labelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema).annotate({
      description: 'If present, label detection has completed successfully.',
    }),
  ),
  landmarkAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema).annotate({
      description: 'If present, landmark detection has completed successfully.',
    }),
  ),
  localizedObjectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema).annotate({
      description:
        'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    }),
  ),
  logoAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema).annotate({
      description: 'If present, logo detection has completed successfully.',
    }),
  ),
  productSearchResults: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1ProductSearchResultsSchema.annotate({
      description: 'If present, product search has completed successfully.',
    }),
  ),
  safeSearchAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema.annotate({
      description: 'If present, safe-search annotation has completed successfully.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema).annotate({
      description: 'If present, text (OCR) detection has completed successfully.',
    }),
  ),
  webDetection: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1WebDetectionSchema.annotate({
      description: 'If present, web detection has completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Response to an image annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p3beta1AnnotateImageResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1InputConfigSchema.annotate({
      description: 'Information about the file for which this response is generated.',
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema).annotate({
      description:
        'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'This field gives the total number of pages in the file.',
    }),
  ),
})
  .annotate({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p3beta1AnnotateFileResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p3beta1GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
    }),
  ),
})
  .annotate({
    description: 'The Google Cloud Storage location where the output will be written to.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1GcsDestination' })

export type GoogleCloudVisionV1p3beta1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p3beta1OutputConfigSchema = Schema.Struct({
  batchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1GcsDestinationSchema.annotate({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }),
  ),
})
  .annotate({ description: 'The desired output location and metadata.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1OutputConfig' })

export type GoogleCloudVisionV1p3beta1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p3beta1OutputConfigSchema.annotate({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }),
  ),
})
  .annotate({ description: 'The response for a single offline file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema).annotate({
      description:
        'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({ description: 'Response to an async batch file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PROCESSING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The current state of the batch operation.' }),
  ),
  submitTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time when the batch request was submitted to the server.',
    }),
  ),
})
  .annotate({
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1BatchOperationMetadata' })

export type GoogleCloudVisionV1p3beta1BatchOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema
>

export const GoogleCloudVisionV1p3beta1ReferenceImageSchema = Schema.Struct({
  boundingPolys: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1BoundingPolySchema).annotate({
      description:
        'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
    }),
  ),
})
  .annotate({
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ReferenceImage' })

export type GoogleCloudVisionV1p3beta1ReferenceImage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ReferenceImageSchema
>

export const GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema = Schema.Struct({
  referenceImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p3beta1ReferenceImageSchema).annotate({
      description: 'The list of reference_images that are imported successfully.',
    }),
  ),
  statuses: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description:
        'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
    }),
  ),
})
  .annotate({
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1ImportProductSetsResponse' })

export type GoogleCloudVisionV1p3beta1ImportProductSetsResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema
>

export const GoogleCloudVisionV1p3beta1OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the batch request was received.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']).annotate({
      description: 'Current state of the batch operation.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation result was last updated.' }),
  ),
})
  .annotate({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p3beta1OperationMetadata' })

export type GoogleCloudVisionV1p3beta1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p3beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p4beta1GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
    }),
  ),
})
  .annotate({ description: 'The Google Cloud Storage location where the input will be read from.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1GcsSource' })

export type GoogleCloudVisionV1p4beta1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p4beta1InputConfigSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1GcsSourceSchema.annotate({
      description: 'The Google Cloud Storage location to read the input from.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
    }),
  ),
})
  .annotate({ description: 'The desired input location and metadata.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1InputConfig' })

export type GoogleCloudVisionV1p4beta1InputConfig = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1InputConfigSchema
>

export const GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema = Schema.Struct({
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the file used to produce the image.' }),
  ),
})
  .annotate({
    description:
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ImageAnnotationContext' })

export type GoogleCloudVisionV1p4beta1ImageAnnotationContext = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p4beta1NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1NormalizedVertex' })

export type GoogleCloudVisionV1p4beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p4beta1VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Vertex' })

export type GoogleCloudVisionV1p4beta1Vertex = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1VertexSchema
>

export const GoogleCloudVisionV1p4beta1BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1VertexSchema).annotate({
      description: 'The bounding polygon vertices.',
    }),
  ),
})
  .annotate({ description: 'A bounding polygon for the detected image annotation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1BoundingPoly' })

export type GoogleCloudVisionV1p4beta1BoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p4beta1CropHintSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description:
        "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of this being a salient region. Range [0, 1].' }),
  ),
  importanceFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Fraction of importance of this salient region with respect to the original image.',
    }),
  ),
})
  .annotate({
    description: 'Single crop hint that is used to generate a new crop when serving an image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1CropHint' })

export type GoogleCloudVisionV1p4beta1CropHint = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1CropHintSchema
>

export const GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema = Schema.Struct({
  cropHints: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1CropHintSchema).annotate({
      description: 'Crop hint results.',
    }),
  ),
})
  .annotate({
    description: 'Set of crop hints that are used to generate new crops when serving images.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1CropHintsAnnotation' })

export type GoogleCloudVisionV1p4beta1CropHintsAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1PositionSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
  z: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Z coordinate (or depth).' }),
  ),
})
  .annotate({
    description:
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Position' })

export type GoogleCloudVisionV1p4beta1Position = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1PositionSchema
>

export const GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema = Schema.Struct({
  position: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1PositionSchema.annotate({ description: 'Face landmark position.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Face landmark type.' }),
  ),
})
  .annotate({ description: 'A face-specific landmark (for example, a face feature).' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1FaceAnnotationLandmark' })

export type GoogleCloudVisionV1p4beta1FaceAnnotationLandmark = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p4beta1CelebritySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The Celebrity's description." }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The Celebrity's display name." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name of the preloaded Celebrity. Has the format `builtin/{mid}`.',
    }),
  ),
})
  .annotate({ description: 'A Celebrity is a group of Faces with an identity.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Celebrity' })

export type GoogleCloudVisionV1p4beta1Celebrity = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1CelebritySchema
>

export const GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema = Schema.Struct({
  celebrity: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1CelebritySchema.annotate({
      description: 'The Celebrity that this face was matched to.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Recognition confidence. Range [0, 1].' }),
  ),
})
  .annotate({ description: "Information about a face's identity." })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1FaceRecognitionResult' })

export type GoogleCloudVisionV1p4beta1FaceRecognitionResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema
>

export const GoogleCloudVisionV1p4beta1FaceAnnotationSchema = Schema.Struct({
  angerLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Anger likelihood.' }),
  ),
  blurredLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Blurred likelihood.' }),
  ),
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description:
        'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
    }),
  ),
  detectionConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detection confidence. Range [0, 1].' }),
  ),
  fdBoundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description:
        'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
    }),
  ),
  headwearLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Headwear likelihood.' }),
  ),
  joyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Joy likelihood.' }),
  ),
  landmarkingConfidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Face landmarking confidence. Range [0, 1].' }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema).annotate({
      description: 'Detected face landmarks.',
    }),
  ),
  panAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
    }),
  ),
  recognitionResult: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema).annotate({
      description:
        'Additional recognition information. Only computed if image_context.face_recognition_params is provided, **and** a match is found to a Celebrity in the input CelebritySet. This field is sorted in order of decreasing confidence values.',
    }),
  ),
  rollAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
    }),
  ),
  sorrowLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Sorrow likelihood.' }),
  ),
  surpriseLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Surprise likelihood.' }),
  ),
  tiltAngle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
    }),
  ),
  underExposedLikelihood: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Under-exposed likelihood.' }),
  ),
})
  .annotate({ description: 'A face annotation object contains the results of face detection.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1FaceAnnotation' })

export type GoogleCloudVisionV1p4beta1FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema = Schema.Struct({
  isPrefix: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if break prepends the element.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'SPACE',
      'SURE_SPACE',
      'EOL_SURE_SPACE',
      'HYPHEN',
      'LINE_BREAK',
    ]).annotate({ description: 'Detected break type.' }),
  ),
})
  .annotate({ description: 'Detected start or end of a structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak' })

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of detected language. Range [0, 1].' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Detected language for a structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage' })

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema = Schema.Struct({
  detectedBreak: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema.annotate({
      description: 'Detected start or end of a text segment.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
})
  .annotate({ description: 'Additional information detected on the structural component.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1TextAnnotationTextProperty' })

export type GoogleCloudVisionV1p4beta1TextAnnotationTextProperty = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p4beta1SymbolSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the symbol. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the symbol.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The actual UTF-8 representation of the symbol.' }),
  ),
})
  .annotate({ description: 'A single symbol representation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Symbol' })

export type GoogleCloudVisionV1p4beta1Symbol = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1SymbolSchema
>

export const GoogleCloudVisionV1p4beta1WordSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the word. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the word.',
    }),
  ),
  symbols: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1SymbolSchema).annotate({
      description:
        'List of symbols in the word. The order of the symbols follows the natural reading order.',
    }),
  ),
})
  .annotate({ description: 'A word representation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Word' })

export type GoogleCloudVisionV1p4beta1Word = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1WordSchema
>

export const GoogleCloudVisionV1p4beta1ParagraphSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results for the paragraph. Range [0, 1].' }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the paragraph.',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WordSchema).annotate({
      description: 'List of all words in this paragraph.',
    }),
  ),
})
  .annotate({
    description: 'Structural unit of text representing a number of words in certain order.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Paragraph' })

export type GoogleCloudVisionV1p4beta1Paragraph = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ParagraphSchema
>

export const GoogleCloudVisionV1p4beta1BlockSchema = Schema.Struct({
  blockType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']).annotate({
      description: 'Detected block type (text, image etc) for this block.',
    }),
  ),
  boundingBox: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description:
        "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the block. Range [0, 1].' }),
  ),
  paragraphs: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1ParagraphSchema).annotate({
      description: 'List of paragraphs in this block (if this blocks is of type text).',
    }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected for the block.',
    }),
  ),
})
  .annotate({ description: 'Logical element on the page.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Block' })

export type GoogleCloudVisionV1p4beta1Block = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1BlockSchema
>

export const GoogleCloudVisionV1p4beta1PageSchema = Schema.Struct({
  blocks: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1BlockSchema).annotate({
      description: 'List of blocks of text, images etc on this page.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of the OCR results on the page. Range [0, 1].' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
  property: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema.annotate({
      description: 'Additional information detected on the page.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
    }),
  ),
})
  .annotate({ description: 'Detected page from OCR.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Page' })

export type GoogleCloudVisionV1p4beta1Page = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1PageSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationSchema = Schema.Struct({
  pages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1PageSchema).annotate({
      description: 'List of pages detected by OCR.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'UTF-8 text detected on the pages.' }),
  ),
})
  .annotate({
    description:
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1TextAnnotation' })

export type GoogleCloudVisionV1p4beta1TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ColorInfoSchema = Schema.Struct({
  color: Schema.optionalKey(ColorSchema.annotate({ description: 'RGB components of the color.' })),
  pixelFraction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Image-specific score for this color. Value in range [0, 1].' }),
  ),
})
  .annotate({
    description:
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ColorInfo' })

export type GoogleCloudVisionV1p4beta1ColorInfo = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1ColorInfoSchema).annotate({
      description: 'RGB color values with their score and pixel fraction.',
    }),
  ),
})
  .annotate({ description: 'Set of dominant colors and their corresponding scores.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1DominantColorsAnnotation' })

export type GoogleCloudVisionV1p4beta1DominantColorsAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ImagePropertiesSchema = Schema.Struct({
  dominantColors: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema.annotate({
      description: 'If present, dominant colors completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Stores image properties, such as dominant colors.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ImageProperties' })

export type GoogleCloudVisionV1p4beta1ImageProperties = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p4beta1LocationInfoSchema = Schema.Struct({
  latLng: Schema.optionalKey(
    LatLngSchema.annotate({ description: 'lat/long location coordinates.' }),
  ),
})
  .annotate({ description: 'Detected entity location information.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1LocationInfo' })

export type GoogleCloudVisionV1p4beta1LocationInfo = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p4beta1PropertySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the property.' })),
  uint64Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of numeric properties.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the property.' })),
})
  .annotate({ description: 'A `Property` consists of a user-supplied name/value pair.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Property' })

export type GoogleCloudVisionV1p4beta1Property = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1PropertySchema
>

export const GoogleCloudVisionV1p4beta1EntityAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description:
        'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Entity textual description, expressed in its `locale` language.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language code for the locale in which the entity textual `description` is expressed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1LocationInfoSchema).annotate({
      description:
        'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1PropertySchema).annotate({
      description:
        'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Overall score of the result. Range [0, 1].' }),
  ),
  topicality: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
    }),
  ),
})
  .annotate({ description: 'Set of detected entity features.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1EntityAnnotation' })

export type GoogleCloudVisionV1p4beta1EntityAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description: 'Image region to which this object belongs. This must be populated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Set of detected objects with bounding boxes.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation' })

export type GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  mid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object ID that should align with EntityAnnotation mid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object name, expressed in its `language_code` language.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Score of the result. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'Prediction for what the object in the bounding box is.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ProductKeyValueSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
    }),
  ),
})
  .annotate({ description: 'A product label represented as a key-value pair.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ProductKeyValue' })

export type GoogleCloudVisionV1p4beta1ProductKeyValue = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p4beta1ProductSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
    }),
  ),
  productCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
    }),
  ),
  productLabels: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1ProductKeyValueSchema).annotate({
      description:
        'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
    }),
  ),
})
  .annotate({ description: 'A Product contains ReferenceImages.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1Product' })

export type GoogleCloudVisionV1p4beta1Product = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ProductSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the image from the product that is the closest match to the query.',
    }),
  ),
  product: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1ProductSchema.annotate({ description: 'The Product.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
    }),
  ),
})
  .annotate({ description: 'Information about a product.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ProductSearchResultsResult' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1BoundingPolySchema.annotate({
      description: 'The bounding polygon around the product detected in the query image.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema).annotate({
      description: 'List of generic predictions for the object in the bounding box.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({
    description: 'Information about the products similar to a single product in a query image.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult' })

export type GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsSchema = Schema.Struct({
  indexTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
    }),
  ),
  productGroupedResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema).annotate({
      description:
        'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema).annotate({
      description: 'List of results, one for each product match.',
    }),
  ),
})
  .annotate({ description: 'Results for a product search request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ProductSearchResults' })

export type GoogleCloudVisionV1p4beta1ProductSearchResults = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema = Schema.Struct({
  adult: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
    }),
  ),
  medical: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood that this is a medical image.' }),
  ),
  racy: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
    }),
  ),
  spoof: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
    }),
  ),
  violence: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
    }),
  ),
})
  .annotate({
    description:
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1SafeSearchAnnotation' })

export type GoogleCloudVisionV1p4beta1SafeSearchAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Label for extra metadata.' })),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
})
  .annotate({ description: 'Label to provide extra metadata for the web detection.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1WebDetectionWebLabel' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebLabel = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the image.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result image URL.' })),
})
  .annotate({ description: 'Metadata for online images.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1WebDetectionWebImage' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebImage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema = Schema.Struct({
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema).annotate({
      description:
        'Fully matching images on the page. Can include resized copies of the query image.',
    }),
  ),
  pageTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title for the web page, may contain HTML markups.' }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema).annotate({
      description:
        'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '(Deprecated) Overall relevancy score for the web page.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The result web page URL.' })),
})
  .annotate({ description: 'Metadata for web pages.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1WebDetectionWebPage' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebPage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Canonical description of the entity, in English.' }),
  ),
  entityId: Schema.optionalKey(Schema.String.annotate({ description: 'Opaque entity ID.' })),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
    }),
  ),
})
  .annotate({ description: 'Entity deduced from similar images on the Internet.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1WebDetectionWebEntity' })

export type GoogleCloudVisionV1p4beta1WebDetectionWebEntity = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionSchema = Schema.Struct({
  bestGuessLabels: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema).annotate({
      description:
        "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
    }),
  ),
  fullMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema).annotate({
      description:
        'Fully matching images from the Internet. Can include resized copies of the query image.',
    }),
  ),
  pagesWithMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema).annotate({
      description: 'Web pages containing the matching images from the Internet.',
    }),
  ),
  partialMatchingImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema).annotate({
      description:
        'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
    }),
  ),
  visuallySimilarImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema).annotate({
      description: 'The visually similar image results.',
    }),
  ),
  webEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema).annotate({
      description: 'Deduced entities from similar images on the Internet.',
    }),
  ),
})
  .annotate({ description: 'Relevant information for the image from the Internet.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1WebDetection' })

export type GoogleCloudVisionV1p4beta1WebDetection = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema = Schema.Struct({
  context: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema.annotate({
      description:
        'If present, contextual information is needed to understand where this image comes from.',
    }),
  ),
  cropHintsAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema.annotate({
      description: 'If present, crop hints have completed successfully.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1FaceAnnotationSchema).annotate({
      description: 'If present, face detection has completed successfully.',
    }),
  ),
  fullTextAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1TextAnnotationSchema.annotate({
      description:
        'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
    }),
  ),
  imagePropertiesAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1ImagePropertiesSchema.annotate({
      description: 'If present, image properties were extracted successfully.',
    }),
  ),
  labelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema).annotate({
      description: 'If present, label detection has completed successfully.',
    }),
  ),
  landmarkAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema).annotate({
      description: 'If present, landmark detection has completed successfully.',
    }),
  ),
  localizedObjectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema).annotate({
      description:
        'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
    }),
  ),
  logoAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema).annotate({
      description: 'If present, logo detection has completed successfully.',
    }),
  ),
  productSearchResults: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1ProductSearchResultsSchema.annotate({
      description: 'If present, product search has completed successfully.',
    }),
  ),
  safeSearchAnnotation: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema.annotate({
      description: 'If present, safe-search annotation has completed successfully.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema).annotate({
      description: 'If present, text (OCR) detection has completed successfully.',
    }),
  ),
  webDetection: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1WebDetectionSchema.annotate({
      description: 'If present, web detection has completed successfully.',
    }),
  ),
})
  .annotate({ description: 'Response to an image annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1AnnotateImageResponse' })

export type GoogleCloudVisionV1p4beta1AnnotateImageResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1InputConfigSchema.annotate({
      description: 'Information about the file for which this response is generated.',
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema).annotate({
      description:
        'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
    }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'This field gives the total number of pages in the file.',
    }),
  ),
})
  .annotate({
    description:
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1AnnotateFileResponse' })

export type GoogleCloudVisionV1p4beta1AnnotateFileResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p4beta1GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
    }),
  ),
})
  .annotate({
    description: 'The Google Cloud Storage location where the output will be written to.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1GcsDestination' })

export type GoogleCloudVisionV1p4beta1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p4beta1OutputConfigSchema = Schema.Struct({
  batchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1GcsDestinationSchema.annotate({
      description: 'The Google Cloud Storage location to write the output(s) to.',
    }),
  ),
})
  .annotate({ description: 'The desired output location and metadata.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1OutputConfig' })

export type GoogleCloudVisionV1p4beta1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1OutputConfigSchema.annotate({
      description: 'The output location and metadata from AsyncAnnotateFileRequest.',
    }),
  ),
})
  .annotate({ description: 'The response for a single offline file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse' })

export type GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema).annotate({
      description:
        'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({ description: 'Response to an async batch file annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    GoogleCloudVisionV1p4beta1OutputConfigSchema.annotate({
      description: 'The output location and metadata from AsyncBatchAnnotateImagesRequest.',
    }),
  ),
})
  .annotate({ description: 'Response to an async batch image annotation request.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse' })

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema
>

export const GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema).annotate({
      description:
        'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
    }),
  ),
})
  .annotate({ description: 'A list of file annotation responses.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse' })

export type GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PROCESSING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The current state of the batch operation.' }),
  ),
  submitTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time when the batch request was submitted to the server.',
    }),
  ),
})
  .annotate({
    description:
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1BatchOperationMetadata' })

export type GoogleCloudVisionV1p4beta1BatchOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema
>

export const GoogleCloudVisionV1p4beta1ReferenceImageSchema = Schema.Struct({
  boundingPolys: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1BoundingPolySchema).annotate({
      description:
        'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
    }),
  ),
})
  .annotate({
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ReferenceImage' })

export type GoogleCloudVisionV1p4beta1ReferenceImage = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ReferenceImageSchema
>

export const GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema = Schema.Struct({
  referenceImages: Schema.optionalKey(
    Schema.Array(GoogleCloudVisionV1p4beta1ReferenceImageSchema).annotate({
      description: 'The list of reference_images that are imported successfully.',
    }),
  ),
  statuses: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description:
        'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
    }),
  ),
})
  .annotate({
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1ImportProductSetsResponse' })

export type GoogleCloudVisionV1p4beta1ImportProductSetsResponse = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema
>

export const GoogleCloudVisionV1p4beta1OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the batch request was received.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']).annotate({
      description: 'Current state of the batch operation.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation result was last updated.' }),
  ),
})
  .annotate({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .annotate({ identifier: 'GoogleCloudVisionV1p4beta1OperationMetadata' })

export type GoogleCloudVisionV1p4beta1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudVisionV1p4beta1OperationMetadataSchema
>

export const ReferenceImageSchema = Schema.Struct({
  boundingPolys: Schema.optionalKey(
    Schema.Array(BoundingPolySchema).annotate({
      description:
        'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
    }),
  ),
})
  .annotate({
    description:
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
  })
  .annotate({ identifier: 'ReferenceImage' })

export type ReferenceImage = Schema.Schema.Type<typeof ReferenceImageSchema>

export const ImportProductSetsResponseSchema = Schema.Struct({
  referenceImages: Schema.optionalKey(
    Schema.Array(ReferenceImageSchema).annotate({
      description: 'The list of reference_images that are imported successfully.',
    }),
  ),
  statuses: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description:
        'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
    }),
  ),
})
  .annotate({
    description:
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
  })
  .annotate({ identifier: 'ImportProductSetsResponse' })

export type ImportProductSetsResponse = Schema.Schema.Type<typeof ImportProductSetsResponseSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
})
  .annotate({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .annotate({ identifier: 'Operation' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the batch request was received.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']).annotate({
      description: 'Current state of the batch operation.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation result was last updated.' }),
  ),
})
  .annotate({ description: 'Contains metadata for the BatchAnnotateImages operation.' })
  .annotate({ identifier: 'OperationMetadata' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
