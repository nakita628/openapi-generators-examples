import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the input will be read from.'),
  ),
  v.metadata({ ref: 'GcsSource' }),
)

export type GcsSource = v.InferOutput<typeof GcsSourceSchema>

export const InputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
          ),
        ),
        gcsSource: v.pipe(
          GcsSourceSchema,
          v.description('The Google Cloud Storage location to read the input from.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
          ),
        ),
      }),
    ),
    v.description('The desired input location and metadata.'),
  ),
  v.metadata({ ref: 'InputConfig' }),
)

export type InputConfig = v.InferOutput<typeof InputConfigSchema>

export const ImageAnnotationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
          ),
        ),
        uri: v.pipe(v.string(), v.description('The URI of the file used to produce the image.')),
      }),
    ),
    v.description(
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
    ),
  ),
  v.metadata({ ref: 'ImageAnnotationContext' }),
)

export type ImageAnnotationContext = v.InferOutput<typeof ImageAnnotationContextSchema>

export const NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'NormalizedVertex' }),
)

export type NormalizedVertex = v.InferOutput<typeof NormalizedVertexSchema>

export const VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'Vertex' }),
)

export type Vertex = v.InferOutput<typeof VertexSchema>

export const BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
        vertices: v.pipe(v.array(VertexSchema), v.description('The bounding polygon vertices.')),
      }),
    ),
    v.description('A bounding polygon for the detected image annotation.'),
  ),
  v.metadata({ ref: 'BoundingPoly' }),
)

export type BoundingPoly = v.InferOutput<typeof BoundingPolySchema>

export const CropHintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          BoundingPolySchema,
          v.description(
            "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of this being a salient region. Range [0, 1].'),
        ),
        importanceFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Fraction of importance of this salient region with respect to the original image.',
          ),
        ),
      }),
    ),
    v.description('Single crop hint that is used to generate a new crop when serving an image.'),
  ),
  v.metadata({ ref: 'CropHint' }),
)

export type CropHint = v.InferOutput<typeof CropHintSchema>

export const CropHintsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ cropHints: v.pipe(v.array(CropHintSchema), v.description('Crop hint results.')) }),
    ),
    v.description('Set of crop hints that are used to generate new crops when serving images.'),
  ),
  v.metadata({ ref: 'CropHintsAnnotation' }),
)

export type CropHintsAnnotation = v.InferOutput<typeof CropHintsAnnotationSchema>

export const PositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
        z: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Z coordinate (or depth).'),
        ),
      }),
    ),
    v.description(
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'Position' }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const LandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        position: v.pipe(PositionSchema, v.description('Face landmark position.')),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Face landmark type.'),
        ),
      }),
    ),
    v.description('A face-specific landmark (for example, a face feature).'),
  ),
  v.metadata({ ref: 'Landmark' }),
)

export type Landmark = v.InferOutput<typeof LandmarkSchema>

export const FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angerLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Anger likelihood.'),
        ),
        blurredLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Blurred likelihood.'),
        ),
        boundingPoly: v.pipe(
          BoundingPolySchema,
          v.description(
            'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
          ),
        ),
        detectionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detection confidence. Range [0, 1].'),
        ),
        fdBoundingPoly: v.pipe(
          BoundingPolySchema,
          v.description(
            'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
          ),
        ),
        headwearLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Headwear likelihood.'),
        ),
        joyLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Joy likelihood.'),
        ),
        landmarkingConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Face landmarking confidence. Range [0, 1].'),
        ),
        landmarks: v.pipe(v.array(LandmarkSchema), v.description('Detected face landmarks.')),
        panAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
          ),
        ),
        rollAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
          ),
        ),
        sorrowLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Sorrow likelihood.'),
        ),
        surpriseLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Surprise likelihood.'),
        ),
        tiltAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
          ),
        ),
        underExposedLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Under-exposed likelihood.'),
        ),
      }),
    ),
    v.description('A face annotation object contains the results of face detection.'),
  ),
  v.metadata({ ref: 'FaceAnnotation' }),
)

export type FaceAnnotation = v.InferOutput<typeof FaceAnnotationSchema>

export const DetectedBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isPrefix: v.pipe(v.boolean(), v.description('True if break prepends the element.')),
        type: v.pipe(
          v.picklist(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK']),
          v.description('Detected break type.'),
        ),
      }),
    ),
    v.description('Detected start or end of a structural component.'),
  ),
  v.metadata({ ref: 'DetectedBreak' }),
)

export type DetectedBreak = v.InferOutput<typeof DetectedBreakSchema>

export const DetectedLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of detected language. Range [0, 1].'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Detected language for a structural component.'),
  ),
  v.metadata({ ref: 'DetectedLanguage' }),
)

export type DetectedLanguage = v.InferOutput<typeof DetectedLanguageSchema>

export const TextPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedBreak: v.pipe(
          DetectedBreakSchema,
          v.description('Detected start or end of a text segment.'),
        ),
        detectedLanguages: v.pipe(
          v.array(DetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
      }),
    ),
    v.description('Additional information detected on the structural component.'),
  ),
  v.metadata({ ref: 'TextProperty' }),
)

export type TextProperty = v.InferOutput<typeof TextPropertySchema>

export const SymbolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          BoundingPolySchema,
          v.description(
            "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the symbol. Range [0, 1].'),
        ),
        property: v.pipe(
          TextPropertySchema,
          v.description('Additional information detected for the symbol.'),
        ),
        text: v.pipe(v.string(), v.description('The actual UTF-8 representation of the symbol.')),
      }),
    ),
    v.description('A single symbol representation.'),
  ),
  v.metadata({ ref: 'Symbol' }),
)

export type Symbol = v.InferOutput<typeof SymbolSchema>

export const WordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          BoundingPolySchema,
          v.description(
            "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the word. Range [0, 1].'),
        ),
        property: v.pipe(
          TextPropertySchema,
          v.description('Additional information detected for the word.'),
        ),
        symbols: v.pipe(
          v.array(SymbolSchema),
          v.description(
            'List of symbols in the word. The order of the symbols follows the natural reading order.',
          ),
        ),
      }),
    ),
    v.description('A word representation.'),
  ),
  v.metadata({ ref: 'Word' }),
)

export type Word = v.InferOutput<typeof WordSchema>

export const ParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          BoundingPolySchema,
          v.description(
            "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the paragraph. Range [0, 1].'),
        ),
        property: v.pipe(
          TextPropertySchema,
          v.description('Additional information detected for the paragraph.'),
        ),
        words: v.pipe(v.array(WordSchema), v.description('List of all words in this paragraph.')),
      }),
    ),
    v.description('Structural unit of text representing a number of words in certain order.'),
  ),
  v.metadata({ ref: 'Paragraph' }),
)

export type Paragraph = v.InferOutput<typeof ParagraphSchema>

export const BlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockType: v.pipe(
          v.picklist(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']),
          v.description('Detected block type (text, image etc) for this block.'),
        ),
        boundingBox: v.pipe(
          BoundingPolySchema,
          v.description(
            "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the block. Range [0, 1].'),
        ),
        paragraphs: v.pipe(
          v.array(ParagraphSchema),
          v.description('List of paragraphs in this block (if this blocks is of type text).'),
        ),
        property: v.pipe(
          TextPropertySchema,
          v.description('Additional information detected for the block.'),
        ),
      }),
    ),
    v.description('Logical element on the page.'),
  ),
  v.metadata({ ref: 'Block' }),
)

export type Block = v.InferOutput<typeof BlockSchema>

export const PageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocks: v.pipe(
          v.array(BlockSchema),
          v.description('List of blocks of text, images etc on this page.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the page. Range [0, 1].'),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
        property: v.pipe(
          TextPropertySchema,
          v.description('Additional information detected on the page.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
      }),
    ),
    v.description('Detected page from OCR.'),
  ),
  v.metadata({ ref: 'Page' }),
)

export type Page = v.InferOutput<typeof PageSchema>

export const TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pages: v.pipe(v.array(PageSchema), v.description('List of pages detected by OCR.')),
        text: v.pipe(v.string(), v.description('UTF-8 text detected on the pages.')),
      }),
    ),
    v.description(
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
    ),
  ),
  v.metadata({ ref: 'TextAnnotation' }),
)

export type TextAnnotation = v.InferOutput<typeof TextAnnotationSchema>

export const ColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
          ),
        ),
        blue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of blue in the color as a value in the interval [0, 1].'),
        ),
        green: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of green in the color as a value in the interval [0, 1].'),
        ),
        red: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of red in the color as a value in the interval [0, 1].'),
        ),
      }),
    ),
    v.description(
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
    ),
  ),
  v.metadata({ ref: 'Color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const ColorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(ColorSchema, v.description('RGB components of the color.')),
        pixelFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Image-specific score for this color. Value in range [0, 1].'),
        ),
      }),
    ),
    v.description(
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
    ),
  ),
  v.metadata({ ref: 'ColorInfo' }),
)

export type ColorInfo = v.InferOutput<typeof ColorInfoSchema>

export const DominantColorsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colors: v.pipe(
          v.array(ColorInfoSchema),
          v.description('RGB color values with their score and pixel fraction.'),
        ),
      }),
    ),
    v.description('Set of dominant colors and their corresponding scores.'),
  ),
  v.metadata({ ref: 'DominantColorsAnnotation' }),
)

export type DominantColorsAnnotation = v.InferOutput<typeof DominantColorsAnnotationSchema>

export const ImagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dominantColors: v.pipe(
          DominantColorsAnnotationSchema,
          v.description('If present, dominant colors completed successfully.'),
        ),
      }),
    ),
    v.description('Stores image properties, such as dominant colors.'),
  ),
  v.metadata({ ref: 'ImageProperties' }),
)

export type ImageProperties = v.InferOutput<typeof ImagePropertiesSchema>

export const LatLngSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latitude: v.pipe(
          v.number(),
          v.description('The latitude in degrees. It must be in the range [-90.0, +90.0].'),
        ),
        longitude: v.pipe(
          v.number(),
          v.description('The longitude in degrees. It must be in the range [-180.0, +180.0].'),
        ),
      }),
    ),
    v.description(
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
    ),
  ),
  v.metadata({ ref: 'LatLng' }),
)

export type LatLng = v.InferOutput<typeof LatLngSchema>

export const LocationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ latLng: v.pipe(LatLngSchema, v.description('lat/long location coordinates.')) }),
    ),
    v.description('Detected entity location information.'),
  ),
  v.metadata({ ref: 'LocationInfo' }),
)

export type LocationInfo = v.InferOutput<typeof LocationInfoSchema>

export const PropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the property.')),
        uint64Value: v.pipe(v.string(), v.description('Value of numeric properties.')),
        value: v.pipe(v.string(), v.description('Value of the property.')),
      }),
    ),
    v.description('A `Property` consists of a user-supplied name/value pair.'),
  ),
  v.metadata({ ref: 'Property' }),
)

export type Property = v.InferOutput<typeof PropertySchema>

export const EntityAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          BoundingPolySchema,
          v.description(
            'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
          ),
          v.metadata({ deprecated: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Entity textual description, expressed in its `locale` language.'),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The language code for the locale in which the entity textual `description` is expressed.',
          ),
        ),
        locations: v.pipe(
          v.array(LocationInfoSchema),
          v.description(
            'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        properties: v.pipe(
          v.array(PropertySchema),
          v.description(
            'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Overall score of the result. Range [0, 1].'),
        ),
        topicality: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
          ),
        ),
      }),
    ),
    v.description('Set of detected entity features.'),
  ),
  v.metadata({ ref: 'EntityAnnotation' }),
)

export type EntityAnnotation = v.InferOutput<typeof EntityAnnotationSchema>

export const LocalizedObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          BoundingPolySchema,
          v.description('Image region to which this object belongs. This must be populated.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Set of detected objects with bounding boxes.'),
  ),
  v.metadata({ ref: 'LocalizedObjectAnnotation' }),
)

export type LocalizedObjectAnnotation = v.InferOutput<typeof LocalizedObjectAnnotationSchema>

export const ObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Prediction for what the object in the bounding box is.'),
  ),
  v.metadata({ ref: 'ObjectAnnotation' }),
)

export type ObjectAnnotation = v.InferOutput<typeof ObjectAnnotationSchema>

export const KeyValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
      }),
    ),
    v.description('A product label represented as a key-value pair.'),
  ),
  v.metadata({ ref: 'KeyValue' }),
)

export type KeyValue = v.InferOutput<typeof KeyValueSchema>

export const ProductSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
          ),
        ),
        productCategory: v.pipe(
          v.string(),
          v.description(
            'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
          ),
        ),
        productLabels: v.pipe(
          v.array(KeyValueSchema),
          v.description(
            'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
          ),
        ),
      }),
    ),
    v.description('A Product contains ReferenceImages.'),
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        image: v.pipe(
          v.string(),
          v.description(
            'The resource name of the image from the product that is the closest match to the query.',
          ),
        ),
        product: v.pipe(ProductSchema, v.description('The Product.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
          ),
        ),
      }),
    ),
    v.description('Information about a product.'),
  ),
  v.metadata({ ref: 'Result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const GroupedResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          BoundingPolySchema,
          v.description('The bounding polygon around the product detected in the query image.'),
        ),
        objectAnnotations: v.pipe(
          v.array(ObjectAnnotationSchema),
          v.description('List of generic predictions for the object in the bounding box.'),
        ),
        results: v.pipe(
          v.array(ResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Information about the products similar to a single product in a query image.'),
  ),
  v.metadata({ ref: 'GroupedResult' }),
)

export type GroupedResult = v.InferOutput<typeof GroupedResultSchema>

export const ProductSearchResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        indexTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
          ),
        ),
        productGroupedResults: v.pipe(
          v.array(GroupedResultSchema),
          v.description(
            'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
          ),
        ),
        results: v.pipe(
          v.array(ResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Results for a product search request.'),
  ),
  v.metadata({ ref: 'ProductSearchResults' }),
)

export type ProductSearchResults = v.InferOutput<typeof ProductSearchResultsSchema>

export const SafeSearchAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adult: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
          ),
        ),
        medical: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Likelihood that this is a medical image.'),
        ),
        racy: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
          ),
        ),
        spoof: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
          ),
        ),
        violence: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
          ),
        ),
      }),
    ),
    v.description(
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
    ),
  ),
  v.metadata({ ref: 'SafeSearchAnnotation' }),
)

export type SafeSearchAnnotation = v.InferOutput<typeof SafeSearchAnnotationSchema>

export const WebLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('Label for extra metadata.')),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Label to provide extra metadata for the web detection.'),
  ),
  v.metadata({ ref: 'WebLabel' }),
)

export type WebLabel = v.InferOutput<typeof WebLabelSchema>

export const WebImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the image.'),
        ),
        url: v.pipe(v.string(), v.description('The result image URL.')),
      }),
    ),
    v.description('Metadata for online images.'),
  ),
  v.metadata({ ref: 'WebImage' }),
)

export type WebImage = v.InferOutput<typeof WebImageSchema>

export const WebPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullMatchingImages: v.pipe(
          v.array(WebImageSchema),
          v.description(
            'Fully matching images on the page. Can include resized copies of the query image.',
          ),
        ),
        pageTitle: v.pipe(
          v.string(),
          v.description('Title for the web page, may contain HTML markups.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(WebImageSchema),
          v.description(
            'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the web page.'),
        ),
        url: v.pipe(v.string(), v.description('The result web page URL.')),
      }),
    ),
    v.description('Metadata for web pages.'),
  ),
  v.metadata({ ref: 'WebPage' }),
)

export type WebPage = v.InferOutput<typeof WebPageSchema>

export const WebEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Canonical description of the entity, in English.'),
        ),
        entityId: v.pipe(v.string(), v.description('Opaque entity ID.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
          ),
        ),
      }),
    ),
    v.description('Entity deduced from similar images on the Internet.'),
  ),
  v.metadata({ ref: 'WebEntity' }),
)

export type WebEntity = v.InferOutput<typeof WebEntitySchema>

export const WebDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bestGuessLabels: v.pipe(
          v.array(WebLabelSchema),
          v.description(
            "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
          ),
        ),
        fullMatchingImages: v.pipe(
          v.array(WebImageSchema),
          v.description(
            'Fully matching images from the Internet. Can include resized copies of the query image.',
          ),
        ),
        pagesWithMatchingImages: v.pipe(
          v.array(WebPageSchema),
          v.description('Web pages containing the matching images from the Internet.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(WebImageSchema),
          v.description(
            'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        visuallySimilarImages: v.pipe(
          v.array(WebImageSchema),
          v.description('The visually similar image results.'),
        ),
        webEntities: v.pipe(
          v.array(WebEntitySchema),
          v.description('Deduced entities from similar images on the Internet.'),
        ),
      }),
    ),
    v.description('Relevant information for the image from the Internet.'),
  ),
  v.metadata({ ref: 'WebDetection' }),
)

export type WebDetection = v.InferOutput<typeof WebDetectionSchema>

export const AnnotateImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.pipe(
          ImageAnnotationContextSchema,
          v.description(
            'If present, contextual information is needed to understand where this image comes from.',
          ),
        ),
        cropHintsAnnotation: v.pipe(
          CropHintsAnnotationSchema,
          v.description('If present, crop hints have completed successfully.'),
        ),
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
          ),
        ),
        faceAnnotations: v.pipe(
          v.array(FaceAnnotationSchema),
          v.description('If present, face detection has completed successfully.'),
        ),
        fullTextAnnotation: v.pipe(
          TextAnnotationSchema,
          v.description(
            'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
          ),
        ),
        imagePropertiesAnnotation: v.pipe(
          ImagePropertiesSchema,
          v.description('If present, image properties were extracted successfully.'),
        ),
        labelAnnotations: v.pipe(
          v.array(EntityAnnotationSchema),
          v.description('If present, label detection has completed successfully.'),
        ),
        landmarkAnnotations: v.pipe(
          v.array(EntityAnnotationSchema),
          v.description('If present, landmark detection has completed successfully.'),
        ),
        localizedObjectAnnotations: v.pipe(
          v.array(LocalizedObjectAnnotationSchema),
          v.description(
            'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
          ),
        ),
        logoAnnotations: v.pipe(
          v.array(EntityAnnotationSchema),
          v.description('If present, logo detection has completed successfully.'),
        ),
        productSearchResults: v.pipe(
          ProductSearchResultsSchema,
          v.description('If present, product search has completed successfully.'),
        ),
        safeSearchAnnotation: v.pipe(
          SafeSearchAnnotationSchema,
          v.description('If present, safe-search annotation has completed successfully.'),
        ),
        textAnnotations: v.pipe(
          v.array(EntityAnnotationSchema),
          v.description('If present, text (OCR) detection has completed successfully.'),
        ),
        webDetection: v.pipe(
          WebDetectionSchema,
          v.description('If present, web detection has completed successfully.'),
        ),
      }),
    ),
    v.description('Response to an image annotation request.'),
  ),
  v.metadata({ ref: 'AnnotateImageResponse' }),
)

export type AnnotateImageResponse = v.InferOutput<typeof AnnotateImageResponseSchema>

export const AnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
          ),
        ),
        inputConfig: v.pipe(
          InputConfigSchema,
          v.description('Information about the file for which this response is generated.'),
        ),
        responses: v.pipe(
          v.array(AnnotateImageResponseSchema),
          v.description(
            'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
          ),
        ),
        totalPages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('This field gives the total number of pages in the file.'),
        ),
      }),
    ),
    v.description(
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
    ),
  ),
  v.metadata({ ref: 'AnnotateFileResponse' }),
)

export type AnnotateFileResponse = v.InferOutput<typeof AnnotateFileResponseSchema>

export const GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the output will be written to.'),
  ),
  v.metadata({ ref: 'GcsDestination' }),
)

export type GcsDestination = v.InferOutput<typeof GcsDestinationSchema>

export const OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batchSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
          ),
        ),
        gcsDestination: v.pipe(
          GcsDestinationSchema,
          v.description('The Google Cloud Storage location to write the output(s) to.'),
        ),
      }),
    ),
    v.description('The desired output location and metadata.'),
  ),
  v.metadata({ ref: 'OutputConfig' }),
)

export type OutputConfig = v.InferOutput<typeof OutputConfigSchema>

export const AsyncAnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputConfig: v.pipe(
          OutputConfigSchema,
          v.description('The output location and metadata from AsyncAnnotateFileRequest.'),
        ),
      }),
    ),
    v.description('The response for a single offline file annotation request.'),
  ),
  v.metadata({ ref: 'AsyncAnnotateFileResponse' }),
)

export type AsyncAnnotateFileResponse = v.InferOutput<typeof AsyncAnnotateFileResponseSchema>

export const AsyncBatchAnnotateFilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(AsyncAnnotateFileResponseSchema),
          v.description(
            'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('Response to an async batch file annotation request.'),
  ),
  v.metadata({ ref: 'AsyncBatchAnnotateFilesResponse' }),
)

export type AsyncBatchAnnotateFilesResponse = v.InferOutput<
  typeof AsyncBatchAnnotateFilesResponseSchema
>

export const AsyncBatchAnnotateImagesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputConfig: v.pipe(
          OutputConfigSchema,
          v.description('The output location and metadata from AsyncBatchAnnotateImagesRequest.'),
        ),
      }),
    ),
    v.description('Response to an async batch image annotation request.'),
  ),
  v.metadata({ ref: 'AsyncBatchAnnotateImagesResponse' }),
)

export type AsyncBatchAnnotateImagesResponse = v.InferOutput<
  typeof AsyncBatchAnnotateImagesResponseSchema
>

export const BatchAnnotateFilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(AnnotateFileResponseSchema),
          v.description(
            'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('A list of file annotation responses.'),
  ),
  v.metadata({ ref: 'BatchAnnotateFilesResponse' }),
)

export type BatchAnnotateFilesResponse = v.InferOutput<typeof BatchAnnotateFilesResponseSchema>

export const BatchOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.description(
            'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED']),
          v.description('The current state of the batch operation.'),
        ),
        submitTime: v.pipe(
          v.string(),
          v.description('The time when the batch request was submitted to the server.'),
        ),
      }),
    ),
    v.description(
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'BatchOperationMetadata' }),
)

export type BatchOperationMetadata = v.InferOutput<typeof BatchOperationMetadataSchema>

export const GoogleCloudVisionV1p1beta1FeatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum number of results of this type. Does not apply to `TEXT_DETECTION`, `DOCUMENT_TEXT_DETECTION`, or `CROP_HINTS`.',
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'Model to use for the feature. Supported values: "builtin/stable" (the default if unset) and "builtin/latest". `DOCUMENT_TEXT_DETECTION` and `TEXT_DETECTION` also support "builtin/weekly" for the bleeding edge release updated weekly.',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The feature type.'),
        ),
      }),
    ),
    v.description(
      'The type of Google Cloud Vision API detection to perform, and the maximum number of results to return for that type. Multiple `Feature` objects can be specified in the `features` list.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Feature' }),
)

export type GoogleCloudVisionV1p1beta1Feature = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1FeatureSchema
>

export const GoogleCloudVisionV1p1beta1CropHintsParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aspectRatios: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'Aspect ratios in floats, representing the ratio of the width to the height of the image. For example, if the desired aspect ratio is 4/3, the corresponding float value should be 1.33333. If not specified, the best possible crop is returned. The number of provided aspect ratios is limited to a maximum of 16; any aspect ratios provided after the 16th are ignored.',
          ),
        ),
      }),
    ),
    v.description('Parameters for crop hints annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1CropHintsParams' }),
)

export type GoogleCloudVisionV1p1beta1CropHintsParams = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1CropHintsParamsSchema
>

export const GoogleCloudVisionV1p1beta1LatLongRectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxLatLng: v.pipe(LatLngSchema, v.description('Max lat/long pair.')),
        minLatLng: v.pipe(LatLngSchema, v.description('Min lat/long pair.')),
      }),
    ),
    v.description('Rectangle determined by min and max `LatLng` pairs.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1LatLongRect' }),
)

export type GoogleCloudVisionV1p1beta1LatLongRect = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1LatLongRectSchema
>

export const GoogleCloudVisionV1p1beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1NormalizedVertex' }),
)

export type GoogleCloudVisionV1p1beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p1beta1VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Vertex' }),
)

export type GoogleCloudVisionV1p1beta1Vertex = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1VertexSchema
>

export const GoogleCloudVisionV1p1beta1BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
        vertices: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1VertexSchema),
          v.description('The bounding polygon vertices.'),
        ),
      }),
    ),
    v.description('A bounding polygon for the detected image annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1BoundingPoly' }),
)

export type GoogleCloudVisionV1p1beta1BoundingPoly = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            'The bounding polygon around the area of interest in the image. If it is not specified, system discretion will be applied.',
          ),
        ),
        filter: v.pipe(
          v.string(),
          v.description(
            'The filtering expression. This can be used to restrict search results based on Product labels. We currently support an AND of OR of key-value expressions, where each expression within an OR must have the same key. An \'=\' should be used to connect the key and value. For example, "(color = red OR color = blue) AND brand = Google" is acceptable, but "(color = red OR brand = Google)" is not acceptable. "color: red" is not acceptable because it uses a \':\' instead of an \'=\'.',
          ),
        ),
        productCategories: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of product categories to search in. Currently, we only consider the first category, and either "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1", or "general-v1" should be specified. The legacy categories "homegoods", "apparel", and "toys" are still supported but will be deprecated. For new products, please use "homegoods-v2", "apparel-v2", or "toys-v2" for better product search accuracy. It is recommended to migrate existing products to these categories as well.',
          ),
        ),
        productSet: v.pipe(
          v.string(),
          v.description(
            'The resource name of a ProductSet to be searched for similar images. Format is: `projects/PROJECT_ID/locations/LOC_ID/productSets/PRODUCT_SET_ID`.',
          ),
        ),
      }),
    ),
    v.description('Parameters for a product search request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchParams' }),
)

export type GoogleCloudVisionV1p1beta1ProductSearchParams = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ProductSearchParamsSchema
>

export const GoogleCloudVisionV1p1beta1TextDetectionParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        advancedOcrOptions: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
          ),
        ),
        enableTextDetectionConfidenceScore: v.pipe(
          v.boolean(),
          v.description(
            'By default, Cloud Vision API only includes confidence score for DOCUMENT_TEXT_DETECTION result. Set the flag to true to include confidence score for TEXT_DETECTION as well.',
          ),
        ),
      }),
    ),
    v.description(
      'Parameters for text detections. This is used to control TEXT_DETECTION and DOCUMENT_TEXT_DETECTION features.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1TextDetectionParams' }),
)

export type GoogleCloudVisionV1p1beta1TextDetectionParams = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1TextDetectionParamsSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        includeGeoResults: v.pipe(
          v.boolean(),
          v.description('This field has no effect on results.'),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    v.description('Parameters for web detection request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionParams' }),
)

export type GoogleCloudVisionV1p1beta1WebDetectionParams = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1WebDetectionParamsSchema
>

export const GoogleCloudVisionV1p1beta1ImageContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cropHintsParams: v.pipe(
          GoogleCloudVisionV1p1beta1CropHintsParamsSchema,
          v.description('Parameters for crop hints annotation request.'),
        ),
        languageHints: v.pipe(
          v.array(v.string()),
          v.description(
            'List of languages to use for TEXT_DETECTION. In most cases, an empty value yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting `language_hints` is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong). Text detection returns an error if one or more of the specified languages is not one of the [supported languages](https://cloud.google.com/vision/docs/languages).',
          ),
        ),
        latLongRect: v.pipe(
          GoogleCloudVisionV1p1beta1LatLongRectSchema,
          v.description('Not used.'),
        ),
        productSearchParams: v.pipe(
          GoogleCloudVisionV1p1beta1ProductSearchParamsSchema,
          v.description('Parameters for product search.'),
        ),
        textDetectionParams: v.pipe(
          GoogleCloudVisionV1p1beta1TextDetectionParamsSchema,
          v.description('Parameters for text detection and document text detection.'),
        ),
        webDetectionParams: v.pipe(
          GoogleCloudVisionV1p1beta1WebDetectionParamsSchema,
          v.description('Parameters for web detection.'),
        ),
      }),
    ),
    v.description('Image context and/or feature-specific parameters.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ImageContext' }),
)

export type GoogleCloudVisionV1p1beta1ImageContext = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ImageContextSchema
>

export const GoogleCloudVisionV1p1beta1GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the input will be read from.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1GcsSource' }),
)

export type GoogleCloudVisionV1p1beta1GcsSource = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p1beta1InputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
          ),
        ),
        gcsSource: v.pipe(
          GoogleCloudVisionV1p1beta1GcsSourceSchema,
          v.description('The Google Cloud Storage location to read the input from.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
          ),
        ),
      }),
    ),
    v.description('The desired input location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1InputConfig' }),
)

export type GoogleCloudVisionV1p1beta1InputConfig = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1InputConfigSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        features: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1FeatureSchema),
          v.description('Required. Requested features.'),
        ),
        imageContext: v.pipe(
          GoogleCloudVisionV1p1beta1ImageContextSchema,
          v.description('Additional context that may accompany the image(s) in the file.'),
        ),
        inputConfig: v.pipe(
          GoogleCloudVisionV1p1beta1InputConfigSchema,
          v.description('Required. Information about the input file.'),
        ),
        pages: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Pages of the file to perform image annotation. Pages starts from 1, we assume the first page of the file is page 1. At most 5 pages are supported per request. Pages can be negative. Page 1 means the first page. Page 2 means the second page. Page -1 means the last page. Page -2 means the second to the last page. If the file is GIF instead of PDF or TIFF, page refers to GIF frames. If this field is empty, by default the service performs image annotation for the first 5 pages of the file.',
          ),
        ),
      }),
    ),
    v.description('A request to annotate one single file, e.g. a PDF, TIFF or GIF file.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AnnotateFileRequest' }),
)

export type GoogleCloudVisionV1p1beta1AnnotateFileRequest = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema
>

export const GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
          ),
        ),
        uri: v.pipe(v.string(), v.description('The URI of the file used to produce the image.')),
      }),
    ),
    v.description(
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ImageAnnotationContext' }),
)

export type GoogleCloudVisionV1p1beta1ImageAnnotationContext = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p1beta1CropHintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of this being a salient region. Range [0, 1].'),
        ),
        importanceFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Fraction of importance of this salient region with respect to the original image.',
          ),
        ),
      }),
    ),
    v.description('Single crop hint that is used to generate a new crop when serving an image.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1CropHint' }),
)

export type GoogleCloudVisionV1p1beta1CropHint = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1CropHintSchema
>

export const GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cropHints: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1CropHintSchema),
          v.description('Crop hint results.'),
        ),
      }),
    ),
    v.description('Set of crop hints that are used to generate new crops when serving images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1CropHintsAnnotation' }),
)

export type GoogleCloudVisionV1p1beta1CropHintsAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1PositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
        z: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Z coordinate (or depth).'),
        ),
      }),
    ),
    v.description(
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Position' }),
)

export type GoogleCloudVisionV1p1beta1Position = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1PositionSchema
>

export const GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        position: v.pipe(
          GoogleCloudVisionV1p1beta1PositionSchema,
          v.description('Face landmark position.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Face landmark type.'),
        ),
      }),
    ),
    v.description('A face-specific landmark (for example, a face feature).'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1FaceAnnotationLandmark' }),
)

export type GoogleCloudVisionV1p1beta1FaceAnnotationLandmark = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p1beta1FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angerLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Anger likelihood.'),
        ),
        blurredLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Blurred likelihood.'),
        ),
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
          ),
        ),
        detectionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detection confidence. Range [0, 1].'),
        ),
        fdBoundingPoly: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
          ),
        ),
        headwearLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Headwear likelihood.'),
        ),
        joyLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Joy likelihood.'),
        ),
        landmarkingConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Face landmarking confidence. Range [0, 1].'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema),
          v.description('Detected face landmarks.'),
        ),
        panAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
          ),
        ),
        rollAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
          ),
        ),
        sorrowLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Sorrow likelihood.'),
        ),
        surpriseLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Surprise likelihood.'),
        ),
        tiltAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
          ),
        ),
        underExposedLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Under-exposed likelihood.'),
        ),
      }),
    ),
    v.description('A face annotation object contains the results of face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1FaceAnnotation' }),
)

export type GoogleCloudVisionV1p1beta1FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isPrefix: v.pipe(v.boolean(), v.description('True if break prepends the element.')),
        type: v.pipe(
          v.picklist(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK']),
          v.description('Detected break type.'),
        ),
      }),
    ),
    v.description('Detected start or end of a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak' }),
)

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of detected language. Range [0, 1].'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Detected language for a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage' }),
)

export type GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedBreak: v.pipe(
          GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema,
          v.description('Detected start or end of a text segment.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
      }),
    ),
    v.description('Additional information detected on the structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotationTextProperty' }),
)

export type GoogleCloudVisionV1p1beta1TextAnnotationTextProperty = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p1beta1SymbolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the symbol. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the symbol.'),
        ),
        text: v.pipe(v.string(), v.description('The actual UTF-8 representation of the symbol.')),
      }),
    ),
    v.description('A single symbol representation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Symbol' }),
)

export type GoogleCloudVisionV1p1beta1Symbol = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1SymbolSchema
>

export const GoogleCloudVisionV1p1beta1WordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the word. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the word.'),
        ),
        symbols: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1SymbolSchema),
          v.description(
            'List of symbols in the word. The order of the symbols follows the natural reading order.',
          ),
        ),
      }),
    ),
    v.description('A word representation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Word' }),
)

export type GoogleCloudVisionV1p1beta1Word = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1WordSchema
>

export const GoogleCloudVisionV1p1beta1ParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the paragraph. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the paragraph.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WordSchema),
          v.description('List of all words in this paragraph.'),
        ),
      }),
    ),
    v.description('Structural unit of text representing a number of words in certain order.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Paragraph' }),
)

export type GoogleCloudVisionV1p1beta1Paragraph = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ParagraphSchema
>

export const GoogleCloudVisionV1p1beta1BlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockType: v.pipe(
          v.picklist(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']),
          v.description('Detected block type (text, image etc) for this block.'),
        ),
        boundingBox: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the block. Range [0, 1].'),
        ),
        paragraphs: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1ParagraphSchema),
          v.description('List of paragraphs in this block (if this blocks is of type text).'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the block.'),
        ),
      }),
    ),
    v.description('Logical element on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Block' }),
)

export type GoogleCloudVisionV1p1beta1Block = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1BlockSchema
>

export const GoogleCloudVisionV1p1beta1PageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocks: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1BlockSchema),
          v.description('List of blocks of text, images etc on this page.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the page. Range [0, 1].'),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected on the page.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
      }),
    ),
    v.description('Detected page from OCR.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Page' }),
)

export type GoogleCloudVisionV1p1beta1Page = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1PageSchema
>

export const GoogleCloudVisionV1p1beta1TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pages: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1PageSchema),
          v.description('List of pages detected by OCR.'),
        ),
        text: v.pipe(v.string(), v.description('UTF-8 text detected on the pages.')),
      }),
    ),
    v.description(
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1TextAnnotation' }),
)

export type GoogleCloudVisionV1p1beta1TextAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ColorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(ColorSchema, v.description('RGB components of the color.')),
        pixelFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Image-specific score for this color. Value in range [0, 1].'),
        ),
      }),
    ),
    v.description(
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ColorInfo' }),
)

export type GoogleCloudVisionV1p1beta1ColorInfo = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colors: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1ColorInfoSchema),
          v.description('RGB color values with their score and pixel fraction.'),
        ),
      }),
    ),
    v.description('Set of dominant colors and their corresponding scores.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1DominantColorsAnnotation' }),
)

export type GoogleCloudVisionV1p1beta1DominantColorsAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ImagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dominantColors: v.pipe(
          GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema,
          v.description('If present, dominant colors completed successfully.'),
        ),
      }),
    ),
    v.description('Stores image properties, such as dominant colors.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ImageProperties' }),
)

export type GoogleCloudVisionV1p1beta1ImageProperties = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p1beta1LocationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ latLng: v.pipe(LatLngSchema, v.description('lat/long location coordinates.')) }),
    ),
    v.description('Detected entity location information.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1LocationInfo' }),
)

export type GoogleCloudVisionV1p1beta1LocationInfo = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p1beta1PropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the property.')),
        uint64Value: v.pipe(v.string(), v.description('Value of numeric properties.')),
        value: v.pipe(v.string(), v.description('Value of the property.')),
      }),
    ),
    v.description('A `Property` consists of a user-supplied name/value pair.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Property' }),
)

export type GoogleCloudVisionV1p1beta1Property = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1PropertySchema
>

export const GoogleCloudVisionV1p1beta1EntityAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description(
            'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
          ),
          v.metadata({ deprecated: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Entity textual description, expressed in its `locale` language.'),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The language code for the locale in which the entity textual `description` is expressed.',
          ),
        ),
        locations: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1LocationInfoSchema),
          v.description(
            'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        properties: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1PropertySchema),
          v.description(
            'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Overall score of the result. Range [0, 1].'),
        ),
        topicality: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
          ),
        ),
      }),
    ),
    v.description('Set of detected entity features.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1EntityAnnotation' }),
)

export type GoogleCloudVisionV1p1beta1EntityAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description('Image region to which this object belongs. This must be populated.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Set of detected objects with bounding boxes.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation' }),
)

export type GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Prediction for what the object in the bounding box is.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation' }),
)

export type GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1ProductKeyValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
      }),
    ),
    v.description('A product label represented as a key-value pair.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ProductKeyValue' }),
)

export type GoogleCloudVisionV1p1beta1ProductKeyValue = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p1beta1ProductSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
          ),
        ),
        productCategory: v.pipe(
          v.string(),
          v.description(
            'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
          ),
        ),
        productLabels: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1ProductKeyValueSchema),
          v.description(
            'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
          ),
        ),
      }),
    ),
    v.description('A Product contains ReferenceImages.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Product' }),
)

export type GoogleCloudVisionV1p1beta1Product = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ProductSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        image: v.pipe(
          v.string(),
          v.description(
            'The resource name of the image from the product that is the closest match to the query.',
          ),
        ),
        product: v.pipe(GoogleCloudVisionV1p1beta1ProductSchema, v.description('The Product.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
          ),
        ),
      }),
    ),
    v.description('Information about a product.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsResult' }),
)

export type GoogleCloudVisionV1p1beta1ProductSearchResultsResult = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p1beta1BoundingPolySchema,
          v.description('The bounding polygon around the product detected in the query image.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema),
          v.description('List of generic predictions for the object in the bounding box.'),
        ),
        results: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Information about the products similar to a single product in a query image.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult' }),
)

export type GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p1beta1ProductSearchResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        indexTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
          ),
        ),
        productGroupedResults: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema),
          v.description(
            'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
          ),
        ),
        results: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Results for a product search request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ProductSearchResults' }),
)

export type GoogleCloudVisionV1p1beta1ProductSearchResults = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adult: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
          ),
        ),
        medical: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Likelihood that this is a medical image.'),
        ),
        racy: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
          ),
        ),
        spoof: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
          ),
        ),
        violence: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
          ),
        ),
      }),
    ),
    v.description(
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1SafeSearchAnnotation' }),
)

export type GoogleCloudVisionV1p1beta1SafeSearchAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('Label for extra metadata.')),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Label to provide extra metadata for the web detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebLabel' }),
)

export type GoogleCloudVisionV1p1beta1WebDetectionWebLabel = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the image.'),
        ),
        url: v.pipe(v.string(), v.description('The result image URL.')),
      }),
    ),
    v.description('Metadata for online images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebImage' }),
)

export type GoogleCloudVisionV1p1beta1WebDetectionWebImage = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema),
          v.description(
            'Fully matching images on the page. Can include resized copies of the query image.',
          ),
        ),
        pageTitle: v.pipe(
          v.string(),
          v.description('Title for the web page, may contain HTML markups.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema),
          v.description(
            'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the web page.'),
        ),
        url: v.pipe(v.string(), v.description('The result web page URL.')),
      }),
    ),
    v.description('Metadata for web pages.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebPage' }),
)

export type GoogleCloudVisionV1p1beta1WebDetectionWebPage = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Canonical description of the entity, in English.'),
        ),
        entityId: v.pipe(v.string(), v.description('Opaque entity ID.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
          ),
        ),
      }),
    ),
    v.description('Entity deduced from similar images on the Internet.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1WebDetectionWebEntity' }),
)

export type GoogleCloudVisionV1p1beta1WebDetectionWebEntity = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p1beta1WebDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bestGuessLabels: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema),
          v.description(
            "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
          ),
        ),
        fullMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema),
          v.description(
            'Fully matching images from the Internet. Can include resized copies of the query image.',
          ),
        ),
        pagesWithMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema),
          v.description('Web pages containing the matching images from the Internet.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema),
          v.description(
            'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        visuallySimilarImages: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema),
          v.description('The visually similar image results.'),
        ),
        webEntities: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema),
          v.description('Deduced entities from similar images on the Internet.'),
        ),
      }),
    ),
    v.description('Relevant information for the image from the Internet.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1WebDetection' }),
)

export type GoogleCloudVisionV1p1beta1WebDetection = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.pipe(
          GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema,
          v.description(
            'If present, contextual information is needed to understand where this image comes from.',
          ),
        ),
        cropHintsAnnotation: v.pipe(
          GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema,
          v.description('If present, crop hints have completed successfully.'),
        ),
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
          ),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1FaceAnnotationSchema),
          v.description('If present, face detection has completed successfully.'),
        ),
        fullTextAnnotation: v.pipe(
          GoogleCloudVisionV1p1beta1TextAnnotationSchema,
          v.description(
            'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
          ),
        ),
        imagePropertiesAnnotation: v.pipe(
          GoogleCloudVisionV1p1beta1ImagePropertiesSchema,
          v.description('If present, image properties were extracted successfully.'),
        ),
        labelAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema),
          v.description('If present, label detection has completed successfully.'),
        ),
        landmarkAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema),
          v.description('If present, landmark detection has completed successfully.'),
        ),
        localizedObjectAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema),
          v.description(
            'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
          ),
        ),
        logoAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema),
          v.description('If present, logo detection has completed successfully.'),
        ),
        productSearchResults: v.pipe(
          GoogleCloudVisionV1p1beta1ProductSearchResultsSchema,
          v.description('If present, product search has completed successfully.'),
        ),
        safeSearchAnnotation: v.pipe(
          GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema,
          v.description('If present, safe-search annotation has completed successfully.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1EntityAnnotationSchema),
          v.description('If present, text (OCR) detection has completed successfully.'),
        ),
        webDetection: v.pipe(
          GoogleCloudVisionV1p1beta1WebDetectionSchema,
          v.description('If present, web detection has completed successfully.'),
        ),
      }),
    ),
    v.description('Response to an image annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AnnotateImageResponse' }),
)

export type GoogleCloudVisionV1p1beta1AnnotateImageResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
          ),
        ),
        inputConfig: v.pipe(
          GoogleCloudVisionV1p1beta1InputConfigSchema,
          v.description('Information about the file for which this response is generated.'),
        ),
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema),
          v.description(
            'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
          ),
        ),
        totalPages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('This field gives the total number of pages in the file.'),
        ),
      }),
    ),
    v.description(
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AnnotateFileResponse' }),
)

export type GoogleCloudVisionV1p1beta1AnnotateFileResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p1beta1ImageSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsImageUri: v.pipe(
          v.string(),
          v.description(
            '**Use `image_uri` instead.** The Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
          ),
        ),
        imageUri: v.pipe(
          v.string(),
          v.description(
            'The URI of the source image. Can be either: 1. A Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info. 2. A publicly-accessible image HTTP/HTTPS URL. When fetching images from HTTP/HTTPS URLs, Google cannot guarantee that the request will be completed. Your request may fail if the specified host denies the request (e.g. due to request throttling or DOS prevention), or if Google throttles requests to the site for abuse prevention. You should not depend on externally-hosted images for production applications. When both `gcs_image_uri` and `image_uri` are specified, `image_uri` takes precedence.',
          ),
        ),
      }),
    ),
    v.description('External image source (Google Cloud Storage or web URL image location).'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1ImageSource' }),
)

export type GoogleCloudVisionV1p1beta1ImageSource = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ImageSourceSchema
>

export const GoogleCloudVisionV1p1beta1ImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Image content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateImages requests. It does not work for AsyncBatchAnnotateImages requests.',
          ),
        ),
        source: v.pipe(
          GoogleCloudVisionV1p1beta1ImageSourceSchema,
          v.description(
            'Google Cloud Storage image location, or publicly-accessible image URL. If both `content` and `source` are provided for an image, `content` takes precedence and is used to perform the image annotation request.',
          ),
        ),
      }),
    ),
    v.description('Client image to perform Google Cloud Vision API tasks over.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1Image' }),
)

export type GoogleCloudVisionV1p1beta1Image = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1ImageSchema
>

export const GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        features: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1FeatureSchema),
          v.description('Requested features.'),
        ),
        image: v.pipe(
          GoogleCloudVisionV1p1beta1ImageSchema,
          v.description('The image to be processed.'),
        ),
        imageContext: v.pipe(
          GoogleCloudVisionV1p1beta1ImageContextSchema,
          v.description('Additional context that may accompany the image.'),
        ),
      }),
    ),
    v.description(
      'Request for performing Google Cloud Vision API tasks over a user-provided image, with user-requested features, and with context information.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AnnotateImageRequest' }),
)

export type GoogleCloudVisionV1p1beta1AnnotateImageRequest = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema
>

export const GoogleCloudVisionV1p1beta1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the output will be written to.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1GcsDestination' }),
)

export type GoogleCloudVisionV1p1beta1GcsDestination = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p1beta1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batchSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
          ),
        ),
        gcsDestination: v.pipe(
          GoogleCloudVisionV1p1beta1GcsDestinationSchema,
          v.description('The Google Cloud Storage location to write the output(s) to.'),
        ),
      }),
    ),
    v.description('The desired output location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1OutputConfig' }),
)

export type GoogleCloudVisionV1p1beta1OutputConfig = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        features: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1FeatureSchema),
          v.description('Required. Requested features.'),
        ),
        imageContext: v.pipe(
          GoogleCloudVisionV1p1beta1ImageContextSchema,
          v.description('Additional context that may accompany the image(s) in the file.'),
        ),
        inputConfig: v.pipe(
          GoogleCloudVisionV1p1beta1InputConfigSchema,
          v.description('Required. Information about the input file.'),
        ),
        outputConfig: v.pipe(
          GoogleCloudVisionV1p1beta1OutputConfigSchema,
          v.description('Required. The desired output location and metadata (e.g. format).'),
        ),
      }),
    ),
    v.description('An offline file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest' }),
)

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema
>

export const GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputConfig: v.pipe(
          GoogleCloudVisionV1p1beta1OutputConfigSchema,
          v.description('The output location and metadata from AsyncAnnotateFileRequest.'),
        ),
      }),
    ),
    v.description('The response for a single offline file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse' }),
)

export type GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description(
            'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
          ),
        ),
        requests: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema),
          v.description('Required. Individual async file annotation requests for this batch.'),
        ),
      }),
    ),
    v.description(
      'Multiple async file annotation requests are batched into a single service call.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest' }),
)

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileResponseSchema),
          v.description(
            'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('Response to an async batch file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse' }),
)

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          ),
        ),
        outputConfig: v.pipe(
          GoogleCloudVisionV1p1beta1OutputConfigSchema,
          v.description('Required. The desired output location and metadata (e.g. format).'),
        ),
        parent: v.pipe(
          v.string(),
          v.description(
            'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
          ),
        ),
        requests: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema),
          v.description('Required. Individual image annotation requests for this batch.'),
        ),
      }),
    ),
    v.description('Request for async image annotation for a list of images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest' }),
)

export type GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description(
            'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
          ),
        ),
        requests: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema),
          v.description(
            'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('A list of requests to annotate files using the BatchAnnotateFiles API.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest' }),
)

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema),
          v.description(
            'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('A list of file annotation responses.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse' }),
)

export type GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description(
            'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
          ),
        ),
        requests: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema),
          v.description('Required. Individual image annotation requests for this batch.'),
        ),
      }),
    ),
    v.description('Multiple image annotation requests are batched into a single service call.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest' }),
)

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema
>

export const GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema),
          v.description('Individual responses to image annotation requests within the batch.'),
        ),
      }),
    ),
    v.description('Response to a batch image annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse' }),
)

export type GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema
>

export const GoogleCloudVisionV1p1beta1OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('The time when the batch request was received.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']),
          v.description('Current state of the batch operation.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('The time when the operation result was last updated.'),
        ),
      }),
    ),
    v.description('Contains metadata for the BatchAnnotateImages operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p1beta1OperationMetadata' }),
)

export type GoogleCloudVisionV1p1beta1OperationMetadata = v.InferOutput<
  typeof GoogleCloudVisionV1p1beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p2beta1GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the input will be read from.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1GcsSource' }),
)

export type GoogleCloudVisionV1p2beta1GcsSource = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p2beta1InputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
          ),
        ),
        gcsSource: v.pipe(
          GoogleCloudVisionV1p2beta1GcsSourceSchema,
          v.description('The Google Cloud Storage location to read the input from.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
          ),
        ),
      }),
    ),
    v.description('The desired input location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1InputConfig' }),
)

export type GoogleCloudVisionV1p2beta1InputConfig = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1InputConfigSchema
>

export const GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
          ),
        ),
        uri: v.pipe(v.string(), v.description('The URI of the file used to produce the image.')),
      }),
    ),
    v.description(
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1ImageAnnotationContext' }),
)

export type GoogleCloudVisionV1p2beta1ImageAnnotationContext = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p2beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1NormalizedVertex' }),
)

export type GoogleCloudVisionV1p2beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p2beta1VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Vertex' }),
)

export type GoogleCloudVisionV1p2beta1Vertex = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1VertexSchema
>

export const GoogleCloudVisionV1p2beta1BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
        vertices: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1VertexSchema),
          v.description('The bounding polygon vertices.'),
        ),
      }),
    ),
    v.description('A bounding polygon for the detected image annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1BoundingPoly' }),
)

export type GoogleCloudVisionV1p2beta1BoundingPoly = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p2beta1CropHintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description(
            "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of this being a salient region. Range [0, 1].'),
        ),
        importanceFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Fraction of importance of this salient region with respect to the original image.',
          ),
        ),
      }),
    ),
    v.description('Single crop hint that is used to generate a new crop when serving an image.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1CropHint' }),
)

export type GoogleCloudVisionV1p2beta1CropHint = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1CropHintSchema
>

export const GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cropHints: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1CropHintSchema),
          v.description('Crop hint results.'),
        ),
      }),
    ),
    v.description('Set of crop hints that are used to generate new crops when serving images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1CropHintsAnnotation' }),
)

export type GoogleCloudVisionV1p2beta1CropHintsAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1PositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
        z: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Z coordinate (or depth).'),
        ),
      }),
    ),
    v.description(
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Position' }),
)

export type GoogleCloudVisionV1p2beta1Position = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1PositionSchema
>

export const GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        position: v.pipe(
          GoogleCloudVisionV1p2beta1PositionSchema,
          v.description('Face landmark position.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Face landmark type.'),
        ),
      }),
    ),
    v.description('A face-specific landmark (for example, a face feature).'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1FaceAnnotationLandmark' }),
)

export type GoogleCloudVisionV1p2beta1FaceAnnotationLandmark = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p2beta1FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angerLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Anger likelihood.'),
        ),
        blurredLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Blurred likelihood.'),
        ),
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description(
            'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
          ),
        ),
        detectionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detection confidence. Range [0, 1].'),
        ),
        fdBoundingPoly: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description(
            'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
          ),
        ),
        headwearLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Headwear likelihood.'),
        ),
        joyLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Joy likelihood.'),
        ),
        landmarkingConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Face landmarking confidence. Range [0, 1].'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1FaceAnnotationLandmarkSchema),
          v.description('Detected face landmarks.'),
        ),
        panAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
          ),
        ),
        rollAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
          ),
        ),
        sorrowLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Sorrow likelihood.'),
        ),
        surpriseLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Surprise likelihood.'),
        ),
        tiltAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
          ),
        ),
        underExposedLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Under-exposed likelihood.'),
        ),
      }),
    ),
    v.description('A face annotation object contains the results of face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1FaceAnnotation' }),
)

export type GoogleCloudVisionV1p2beta1FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isPrefix: v.pipe(v.boolean(), v.description('True if break prepends the element.')),
        type: v.pipe(
          v.picklist(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK']),
          v.description('Detected break type.'),
        ),
      }),
    ),
    v.description('Detected start or end of a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak' }),
)

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreak = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of detected language. Range [0, 1].'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Detected language for a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage' }),
)

export type GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguage = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedBreak: v.pipe(
          GoogleCloudVisionV1p2beta1TextAnnotationDetectedBreakSchema,
          v.description('Detected start or end of a text segment.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1TextAnnotationDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
      }),
    ),
    v.description('Additional information detected on the structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotationTextProperty' }),
)

export type GoogleCloudVisionV1p2beta1TextAnnotationTextProperty = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p2beta1SymbolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description(
            "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the symbol. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the symbol.'),
        ),
        text: v.pipe(v.string(), v.description('The actual UTF-8 representation of the symbol.')),
      }),
    ),
    v.description('A single symbol representation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Symbol' }),
)

export type GoogleCloudVisionV1p2beta1Symbol = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1SymbolSchema
>

export const GoogleCloudVisionV1p2beta1WordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description(
            "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the word. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the word.'),
        ),
        symbols: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1SymbolSchema),
          v.description(
            'List of symbols in the word. The order of the symbols follows the natural reading order.',
          ),
        ),
      }),
    ),
    v.description('A word representation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Word' }),
)

export type GoogleCloudVisionV1p2beta1Word = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1WordSchema
>

export const GoogleCloudVisionV1p2beta1ParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description(
            "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the paragraph. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the paragraph.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WordSchema),
          v.description('List of all words in this paragraph.'),
        ),
      }),
    ),
    v.description('Structural unit of text representing a number of words in certain order.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Paragraph' }),
)

export type GoogleCloudVisionV1p2beta1Paragraph = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ParagraphSchema
>

export const GoogleCloudVisionV1p2beta1BlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockType: v.pipe(
          v.picklist(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']),
          v.description('Detected block type (text, image etc) for this block.'),
        ),
        boundingBox: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description(
            "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the block. Range [0, 1].'),
        ),
        paragraphs: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1ParagraphSchema),
          v.description('List of paragraphs in this block (if this blocks is of type text).'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the block.'),
        ),
      }),
    ),
    v.description('Logical element on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Block' }),
)

export type GoogleCloudVisionV1p2beta1Block = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1BlockSchema
>

export const GoogleCloudVisionV1p2beta1PageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocks: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1BlockSchema),
          v.description('List of blocks of text, images etc on this page.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the page. Range [0, 1].'),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p2beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected on the page.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
      }),
    ),
    v.description('Detected page from OCR.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Page' }),
)

export type GoogleCloudVisionV1p2beta1Page = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1PageSchema
>

export const GoogleCloudVisionV1p2beta1TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pages: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1PageSchema),
          v.description('List of pages detected by OCR.'),
        ),
        text: v.pipe(v.string(), v.description('UTF-8 text detected on the pages.')),
      }),
    ),
    v.description(
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1TextAnnotation' }),
)

export type GoogleCloudVisionV1p2beta1TextAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ColorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(ColorSchema, v.description('RGB components of the color.')),
        pixelFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Image-specific score for this color. Value in range [0, 1].'),
        ),
      }),
    ),
    v.description(
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1ColorInfo' }),
)

export type GoogleCloudVisionV1p2beta1ColorInfo = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colors: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1ColorInfoSchema),
          v.description('RGB color values with their score and pixel fraction.'),
        ),
      }),
    ),
    v.description('Set of dominant colors and their corresponding scores.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1DominantColorsAnnotation' }),
)

export type GoogleCloudVisionV1p2beta1DominantColorsAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ImagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dominantColors: v.pipe(
          GoogleCloudVisionV1p2beta1DominantColorsAnnotationSchema,
          v.description('If present, dominant colors completed successfully.'),
        ),
      }),
    ),
    v.description('Stores image properties, such as dominant colors.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1ImageProperties' }),
)

export type GoogleCloudVisionV1p2beta1ImageProperties = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p2beta1LocationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ latLng: v.pipe(LatLngSchema, v.description('lat/long location coordinates.')) }),
    ),
    v.description('Detected entity location information.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1LocationInfo' }),
)

export type GoogleCloudVisionV1p2beta1LocationInfo = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p2beta1PropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the property.')),
        uint64Value: v.pipe(v.string(), v.description('Value of numeric properties.')),
        value: v.pipe(v.string(), v.description('Value of the property.')),
      }),
    ),
    v.description('A `Property` consists of a user-supplied name/value pair.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Property' }),
)

export type GoogleCloudVisionV1p2beta1Property = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1PropertySchema
>

export const GoogleCloudVisionV1p2beta1EntityAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description(
            'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
          ),
          v.metadata({ deprecated: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Entity textual description, expressed in its `locale` language.'),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The language code for the locale in which the entity textual `description` is expressed.',
          ),
        ),
        locations: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1LocationInfoSchema),
          v.description(
            'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        properties: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1PropertySchema),
          v.description(
            'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Overall score of the result. Range [0, 1].'),
        ),
        topicality: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
          ),
        ),
      }),
    ),
    v.description('Set of detected entity features.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1EntityAnnotation' }),
)

export type GoogleCloudVisionV1p2beta1EntityAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description('Image region to which this object belongs. This must be populated.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Set of detected objects with bounding boxes.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation' }),
)

export type GoogleCloudVisionV1p2beta1LocalizedObjectAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Prediction for what the object in the bounding box is.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation' }),
)

export type GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1ProductKeyValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
      }),
    ),
    v.description('A product label represented as a key-value pair.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1ProductKeyValue' }),
)

export type GoogleCloudVisionV1p2beta1ProductKeyValue = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p2beta1ProductSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
          ),
        ),
        productCategory: v.pipe(
          v.string(),
          v.description(
            'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
          ),
        ),
        productLabels: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1ProductKeyValueSchema),
          v.description(
            'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
          ),
        ),
      }),
    ),
    v.description('A Product contains ReferenceImages.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1Product' }),
)

export type GoogleCloudVisionV1p2beta1Product = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ProductSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        image: v.pipe(
          v.string(),
          v.description(
            'The resource name of the image from the product that is the closest match to the query.',
          ),
        ),
        product: v.pipe(GoogleCloudVisionV1p2beta1ProductSchema, v.description('The Product.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
          ),
        ),
      }),
    ),
    v.description('Information about a product.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsResult' }),
)

export type GoogleCloudVisionV1p2beta1ProductSearchResultsResult = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p2beta1BoundingPolySchema,
          v.description('The bounding polygon around the product detected in the query image.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1ProductSearchResultsObjectAnnotationSchema),
          v.description('List of generic predictions for the object in the bounding box.'),
        ),
        results: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Information about the products similar to a single product in a query image.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult' }),
)

export type GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResult = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p2beta1ProductSearchResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        indexTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
          ),
        ),
        productGroupedResults: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1ProductSearchResultsGroupedResultSchema),
          v.description(
            'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
          ),
        ),
        results: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1ProductSearchResultsResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Results for a product search request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1ProductSearchResults' }),
)

export type GoogleCloudVisionV1p2beta1ProductSearchResults = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adult: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
          ),
        ),
        medical: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Likelihood that this is a medical image.'),
        ),
        racy: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
          ),
        ),
        spoof: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
          ),
        ),
        violence: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
          ),
        ),
      }),
    ),
    v.description(
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1SafeSearchAnnotation' }),
)

export type GoogleCloudVisionV1p2beta1SafeSearchAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('Label for extra metadata.')),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Label to provide extra metadata for the web detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebLabel' }),
)

export type GoogleCloudVisionV1p2beta1WebDetectionWebLabel = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the image.'),
        ),
        url: v.pipe(v.string(), v.description('The result image URL.')),
      }),
    ),
    v.description('Metadata for online images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebImage' }),
)

export type GoogleCloudVisionV1p2beta1WebDetectionWebImage = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema),
          v.description(
            'Fully matching images on the page. Can include resized copies of the query image.',
          ),
        ),
        pageTitle: v.pipe(
          v.string(),
          v.description('Title for the web page, may contain HTML markups.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema),
          v.description(
            'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the web page.'),
        ),
        url: v.pipe(v.string(), v.description('The result web page URL.')),
      }),
    ),
    v.description('Metadata for web pages.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebPage' }),
)

export type GoogleCloudVisionV1p2beta1WebDetectionWebPage = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Canonical description of the entity, in English.'),
        ),
        entityId: v.pipe(v.string(), v.description('Opaque entity ID.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
          ),
        ),
      }),
    ),
    v.description('Entity deduced from similar images on the Internet.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1WebDetectionWebEntity' }),
)

export type GoogleCloudVisionV1p2beta1WebDetectionWebEntity = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p2beta1WebDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bestGuessLabels: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WebDetectionWebLabelSchema),
          v.description(
            "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
          ),
        ),
        fullMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema),
          v.description(
            'Fully matching images from the Internet. Can include resized copies of the query image.',
          ),
        ),
        pagesWithMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WebDetectionWebPageSchema),
          v.description('Web pages containing the matching images from the Internet.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema),
          v.description(
            'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        visuallySimilarImages: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WebDetectionWebImageSchema),
          v.description('The visually similar image results.'),
        ),
        webEntities: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1WebDetectionWebEntitySchema),
          v.description('Deduced entities from similar images on the Internet.'),
        ),
      }),
    ),
    v.description('Relevant information for the image from the Internet.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1WebDetection' }),
)

export type GoogleCloudVisionV1p2beta1WebDetection = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.pipe(
          GoogleCloudVisionV1p2beta1ImageAnnotationContextSchema,
          v.description(
            'If present, contextual information is needed to understand where this image comes from.',
          ),
        ),
        cropHintsAnnotation: v.pipe(
          GoogleCloudVisionV1p2beta1CropHintsAnnotationSchema,
          v.description('If present, crop hints have completed successfully.'),
        ),
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
          ),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1FaceAnnotationSchema),
          v.description('If present, face detection has completed successfully.'),
        ),
        fullTextAnnotation: v.pipe(
          GoogleCloudVisionV1p2beta1TextAnnotationSchema,
          v.description(
            'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
          ),
        ),
        imagePropertiesAnnotation: v.pipe(
          GoogleCloudVisionV1p2beta1ImagePropertiesSchema,
          v.description('If present, image properties were extracted successfully.'),
        ),
        labelAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema),
          v.description('If present, label detection has completed successfully.'),
        ),
        landmarkAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema),
          v.description('If present, landmark detection has completed successfully.'),
        ),
        localizedObjectAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1LocalizedObjectAnnotationSchema),
          v.description(
            'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
          ),
        ),
        logoAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema),
          v.description('If present, logo detection has completed successfully.'),
        ),
        productSearchResults: v.pipe(
          GoogleCloudVisionV1p2beta1ProductSearchResultsSchema,
          v.description('If present, product search has completed successfully.'),
        ),
        safeSearchAnnotation: v.pipe(
          GoogleCloudVisionV1p2beta1SafeSearchAnnotationSchema,
          v.description('If present, safe-search annotation has completed successfully.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1EntityAnnotationSchema),
          v.description('If present, text (OCR) detection has completed successfully.'),
        ),
        webDetection: v.pipe(
          GoogleCloudVisionV1p2beta1WebDetectionSchema,
          v.description('If present, web detection has completed successfully.'),
        ),
      }),
    ),
    v.description('Response to an image annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1AnnotateImageResponse' }),
)

export type GoogleCloudVisionV1p2beta1AnnotateImageResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
          ),
        ),
        inputConfig: v.pipe(
          GoogleCloudVisionV1p2beta1InputConfigSchema,
          v.description('Information about the file for which this response is generated.'),
        ),
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1AnnotateImageResponseSchema),
          v.description(
            'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
          ),
        ),
        totalPages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('This field gives the total number of pages in the file.'),
        ),
      }),
    ),
    v.description(
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1AnnotateFileResponse' }),
)

export type GoogleCloudVisionV1p2beta1AnnotateFileResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p2beta1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the output will be written to.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1GcsDestination' }),
)

export type GoogleCloudVisionV1p2beta1GcsDestination = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p2beta1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batchSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
          ),
        ),
        gcsDestination: v.pipe(
          GoogleCloudVisionV1p2beta1GcsDestinationSchema,
          v.description('The Google Cloud Storage location to write the output(s) to.'),
        ),
      }),
    ),
    v.description('The desired output location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1OutputConfig' }),
)

export type GoogleCloudVisionV1p2beta1OutputConfig = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputConfig: v.pipe(
          GoogleCloudVisionV1p2beta1OutputConfigSchema,
          v.description('The output location and metadata from AsyncAnnotateFileRequest.'),
        ),
      }),
    ),
    v.description('The response for a single offline file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse' }),
)

export type GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p2beta1AsyncAnnotateFileResponseSchema),
          v.description(
            'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('Response to an async batch file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse' }),
)

export type GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p2beta1OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('The time when the batch request was received.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']),
          v.description('Current state of the batch operation.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('The time when the operation result was last updated.'),
        ),
      }),
    ),
    v.description('Contains metadata for the BatchAnnotateImages operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p2beta1OperationMetadata' }),
)

export type GoogleCloudVisionV1p2beta1OperationMetadata = v.InferOutput<
  typeof GoogleCloudVisionV1p2beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p3beta1GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the input will be read from.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1GcsSource' }),
)

export type GoogleCloudVisionV1p3beta1GcsSource = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p3beta1InputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
          ),
        ),
        gcsSource: v.pipe(
          GoogleCloudVisionV1p3beta1GcsSourceSchema,
          v.description('The Google Cloud Storage location to read the input from.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
          ),
        ),
      }),
    ),
    v.description('The desired input location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1InputConfig' }),
)

export type GoogleCloudVisionV1p3beta1InputConfig = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1InputConfigSchema
>

export const GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
          ),
        ),
        uri: v.pipe(v.string(), v.description('The URI of the file used to produce the image.')),
      }),
    ),
    v.description(
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ImageAnnotationContext' }),
)

export type GoogleCloudVisionV1p3beta1ImageAnnotationContext = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p3beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1NormalizedVertex' }),
)

export type GoogleCloudVisionV1p3beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p3beta1VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Vertex' }),
)

export type GoogleCloudVisionV1p3beta1Vertex = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1VertexSchema
>

export const GoogleCloudVisionV1p3beta1BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
        vertices: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1VertexSchema),
          v.description('The bounding polygon vertices.'),
        ),
      }),
    ),
    v.description('A bounding polygon for the detected image annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1BoundingPoly' }),
)

export type GoogleCloudVisionV1p3beta1BoundingPoly = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p3beta1CropHintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description(
            "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of this being a salient region. Range [0, 1].'),
        ),
        importanceFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Fraction of importance of this salient region with respect to the original image.',
          ),
        ),
      }),
    ),
    v.description('Single crop hint that is used to generate a new crop when serving an image.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1CropHint' }),
)

export type GoogleCloudVisionV1p3beta1CropHint = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1CropHintSchema
>

export const GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cropHints: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1CropHintSchema),
          v.description('Crop hint results.'),
        ),
      }),
    ),
    v.description('Set of crop hints that are used to generate new crops when serving images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1CropHintsAnnotation' }),
)

export type GoogleCloudVisionV1p3beta1CropHintsAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1PositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
        z: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Z coordinate (or depth).'),
        ),
      }),
    ),
    v.description(
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Position' }),
)

export type GoogleCloudVisionV1p3beta1Position = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1PositionSchema
>

export const GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        position: v.pipe(
          GoogleCloudVisionV1p3beta1PositionSchema,
          v.description('Face landmark position.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Face landmark type.'),
        ),
      }),
    ),
    v.description('A face-specific landmark (for example, a face feature).'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1FaceAnnotationLandmark' }),
)

export type GoogleCloudVisionV1p3beta1FaceAnnotationLandmark = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p3beta1FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angerLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Anger likelihood.'),
        ),
        blurredLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Blurred likelihood.'),
        ),
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description(
            'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
          ),
        ),
        detectionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detection confidence. Range [0, 1].'),
        ),
        fdBoundingPoly: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description(
            'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
          ),
        ),
        headwearLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Headwear likelihood.'),
        ),
        joyLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Joy likelihood.'),
        ),
        landmarkingConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Face landmarking confidence. Range [0, 1].'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1FaceAnnotationLandmarkSchema),
          v.description('Detected face landmarks.'),
        ),
        panAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
          ),
        ),
        rollAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
          ),
        ),
        sorrowLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Sorrow likelihood.'),
        ),
        surpriseLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Surprise likelihood.'),
        ),
        tiltAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
          ),
        ),
        underExposedLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Under-exposed likelihood.'),
        ),
      }),
    ),
    v.description('A face annotation object contains the results of face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1FaceAnnotation' }),
)

export type GoogleCloudVisionV1p3beta1FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isPrefix: v.pipe(v.boolean(), v.description('True if break prepends the element.')),
        type: v.pipe(
          v.picklist(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK']),
          v.description('Detected break type.'),
        ),
      }),
    ),
    v.description('Detected start or end of a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak' }),
)

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreak = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of detected language. Range [0, 1].'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Detected language for a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage' }),
)

export type GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguage = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedBreak: v.pipe(
          GoogleCloudVisionV1p3beta1TextAnnotationDetectedBreakSchema,
          v.description('Detected start or end of a text segment.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1TextAnnotationDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
      }),
    ),
    v.description('Additional information detected on the structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotationTextProperty' }),
)

export type GoogleCloudVisionV1p3beta1TextAnnotationTextProperty = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p3beta1SymbolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description(
            "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the symbol. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the symbol.'),
        ),
        text: v.pipe(v.string(), v.description('The actual UTF-8 representation of the symbol.')),
      }),
    ),
    v.description('A single symbol representation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Symbol' }),
)

export type GoogleCloudVisionV1p3beta1Symbol = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1SymbolSchema
>

export const GoogleCloudVisionV1p3beta1WordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description(
            "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the word. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the word.'),
        ),
        symbols: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1SymbolSchema),
          v.description(
            'List of symbols in the word. The order of the symbols follows the natural reading order.',
          ),
        ),
      }),
    ),
    v.description('A word representation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Word' }),
)

export type GoogleCloudVisionV1p3beta1Word = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1WordSchema
>

export const GoogleCloudVisionV1p3beta1ParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description(
            "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the paragraph. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the paragraph.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WordSchema),
          v.description('List of all words in this paragraph.'),
        ),
      }),
    ),
    v.description('Structural unit of text representing a number of words in certain order.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Paragraph' }),
)

export type GoogleCloudVisionV1p3beta1Paragraph = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ParagraphSchema
>

export const GoogleCloudVisionV1p3beta1BlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockType: v.pipe(
          v.picklist(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']),
          v.description('Detected block type (text, image etc) for this block.'),
        ),
        boundingBox: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description(
            "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the block. Range [0, 1].'),
        ),
        paragraphs: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1ParagraphSchema),
          v.description('List of paragraphs in this block (if this blocks is of type text).'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the block.'),
        ),
      }),
    ),
    v.description('Logical element on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Block' }),
)

export type GoogleCloudVisionV1p3beta1Block = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1BlockSchema
>

export const GoogleCloudVisionV1p3beta1PageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocks: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1BlockSchema),
          v.description('List of blocks of text, images etc on this page.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the page. Range [0, 1].'),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p3beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected on the page.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
      }),
    ),
    v.description('Detected page from OCR.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Page' }),
)

export type GoogleCloudVisionV1p3beta1Page = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1PageSchema
>

export const GoogleCloudVisionV1p3beta1TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1PageSchema),
          v.description('List of pages detected by OCR.'),
        ),
        text: v.pipe(v.string(), v.description('UTF-8 text detected on the pages.')),
      }),
    ),
    v.description(
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1TextAnnotation' }),
)

export type GoogleCloudVisionV1p3beta1TextAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ColorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(ColorSchema, v.description('RGB components of the color.')),
        pixelFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Image-specific score for this color. Value in range [0, 1].'),
        ),
      }),
    ),
    v.description(
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ColorInfo' }),
)

export type GoogleCloudVisionV1p3beta1ColorInfo = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colors: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1ColorInfoSchema),
          v.description('RGB color values with their score and pixel fraction.'),
        ),
      }),
    ),
    v.description('Set of dominant colors and their corresponding scores.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1DominantColorsAnnotation' }),
)

export type GoogleCloudVisionV1p3beta1DominantColorsAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ImagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dominantColors: v.pipe(
          GoogleCloudVisionV1p3beta1DominantColorsAnnotationSchema,
          v.description('If present, dominant colors completed successfully.'),
        ),
      }),
    ),
    v.description('Stores image properties, such as dominant colors.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ImageProperties' }),
)

export type GoogleCloudVisionV1p3beta1ImageProperties = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p3beta1LocationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ latLng: v.pipe(LatLngSchema, v.description('lat/long location coordinates.')) }),
    ),
    v.description('Detected entity location information.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1LocationInfo' }),
)

export type GoogleCloudVisionV1p3beta1LocationInfo = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p3beta1PropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the property.')),
        uint64Value: v.pipe(v.string(), v.description('Value of numeric properties.')),
        value: v.pipe(v.string(), v.description('Value of the property.')),
      }),
    ),
    v.description('A `Property` consists of a user-supplied name/value pair.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Property' }),
)

export type GoogleCloudVisionV1p3beta1Property = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1PropertySchema
>

export const GoogleCloudVisionV1p3beta1EntityAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description(
            'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
          ),
          v.metadata({ deprecated: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Entity textual description, expressed in its `locale` language.'),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The language code for the locale in which the entity textual `description` is expressed.',
          ),
        ),
        locations: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1LocationInfoSchema),
          v.description(
            'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        properties: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1PropertySchema),
          v.description(
            'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Overall score of the result. Range [0, 1].'),
        ),
        topicality: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
          ),
        ),
      }),
    ),
    v.description('Set of detected entity features.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1EntityAnnotation' }),
)

export type GoogleCloudVisionV1p3beta1EntityAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description('Image region to which this object belongs. This must be populated.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Set of detected objects with bounding boxes.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation' }),
)

export type GoogleCloudVisionV1p3beta1LocalizedObjectAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Prediction for what the object in the bounding box is.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation' }),
)

export type GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1ProductKeyValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
      }),
    ),
    v.description('A product label represented as a key-value pair.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ProductKeyValue' }),
)

export type GoogleCloudVisionV1p3beta1ProductKeyValue = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p3beta1ProductSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
          ),
        ),
        productCategory: v.pipe(
          v.string(),
          v.description(
            'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
          ),
        ),
        productLabels: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1ProductKeyValueSchema),
          v.description(
            'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
          ),
        ),
      }),
    ),
    v.description('A Product contains ReferenceImages.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1Product' }),
)

export type GoogleCloudVisionV1p3beta1Product = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ProductSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        image: v.pipe(
          v.string(),
          v.description(
            'The resource name of the image from the product that is the closest match to the query.',
          ),
        ),
        product: v.pipe(GoogleCloudVisionV1p3beta1ProductSchema, v.description('The Product.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
          ),
        ),
      }),
    ),
    v.description('Information about a product.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsResult' }),
)

export type GoogleCloudVisionV1p3beta1ProductSearchResultsResult = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p3beta1BoundingPolySchema,
          v.description('The bounding polygon around the product detected in the query image.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1ProductSearchResultsObjectAnnotationSchema),
          v.description('List of generic predictions for the object in the bounding box.'),
        ),
        results: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Information about the products similar to a single product in a query image.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult' }),
)

export type GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResult = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p3beta1ProductSearchResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        indexTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
          ),
        ),
        productGroupedResults: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1ProductSearchResultsGroupedResultSchema),
          v.description(
            'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
          ),
        ),
        results: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1ProductSearchResultsResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Results for a product search request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ProductSearchResults' }),
)

export type GoogleCloudVisionV1p3beta1ProductSearchResults = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adult: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
          ),
        ),
        medical: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Likelihood that this is a medical image.'),
        ),
        racy: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
          ),
        ),
        spoof: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
          ),
        ),
        violence: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
          ),
        ),
      }),
    ),
    v.description(
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1SafeSearchAnnotation' }),
)

export type GoogleCloudVisionV1p3beta1SafeSearchAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('Label for extra metadata.')),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Label to provide extra metadata for the web detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebLabel' }),
)

export type GoogleCloudVisionV1p3beta1WebDetectionWebLabel = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the image.'),
        ),
        url: v.pipe(v.string(), v.description('The result image URL.')),
      }),
    ),
    v.description('Metadata for online images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebImage' }),
)

export type GoogleCloudVisionV1p3beta1WebDetectionWebImage = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema),
          v.description(
            'Fully matching images on the page. Can include resized copies of the query image.',
          ),
        ),
        pageTitle: v.pipe(
          v.string(),
          v.description('Title for the web page, may contain HTML markups.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema),
          v.description(
            'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the web page.'),
        ),
        url: v.pipe(v.string(), v.description('The result web page URL.')),
      }),
    ),
    v.description('Metadata for web pages.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebPage' }),
)

export type GoogleCloudVisionV1p3beta1WebDetectionWebPage = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Canonical description of the entity, in English.'),
        ),
        entityId: v.pipe(v.string(), v.description('Opaque entity ID.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
          ),
        ),
      }),
    ),
    v.description('Entity deduced from similar images on the Internet.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1WebDetectionWebEntity' }),
)

export type GoogleCloudVisionV1p3beta1WebDetectionWebEntity = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p3beta1WebDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bestGuessLabels: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WebDetectionWebLabelSchema),
          v.description(
            "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
          ),
        ),
        fullMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema),
          v.description(
            'Fully matching images from the Internet. Can include resized copies of the query image.',
          ),
        ),
        pagesWithMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WebDetectionWebPageSchema),
          v.description('Web pages containing the matching images from the Internet.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema),
          v.description(
            'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        visuallySimilarImages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WebDetectionWebImageSchema),
          v.description('The visually similar image results.'),
        ),
        webEntities: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1WebDetectionWebEntitySchema),
          v.description('Deduced entities from similar images on the Internet.'),
        ),
      }),
    ),
    v.description('Relevant information for the image from the Internet.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1WebDetection' }),
)

export type GoogleCloudVisionV1p3beta1WebDetection = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.pipe(
          GoogleCloudVisionV1p3beta1ImageAnnotationContextSchema,
          v.description(
            'If present, contextual information is needed to understand where this image comes from.',
          ),
        ),
        cropHintsAnnotation: v.pipe(
          GoogleCloudVisionV1p3beta1CropHintsAnnotationSchema,
          v.description('If present, crop hints have completed successfully.'),
        ),
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
          ),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1FaceAnnotationSchema),
          v.description('If present, face detection has completed successfully.'),
        ),
        fullTextAnnotation: v.pipe(
          GoogleCloudVisionV1p3beta1TextAnnotationSchema,
          v.description(
            'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
          ),
        ),
        imagePropertiesAnnotation: v.pipe(
          GoogleCloudVisionV1p3beta1ImagePropertiesSchema,
          v.description('If present, image properties were extracted successfully.'),
        ),
        labelAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema),
          v.description('If present, label detection has completed successfully.'),
        ),
        landmarkAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema),
          v.description('If present, landmark detection has completed successfully.'),
        ),
        localizedObjectAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1LocalizedObjectAnnotationSchema),
          v.description(
            'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
          ),
        ),
        logoAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema),
          v.description('If present, logo detection has completed successfully.'),
        ),
        productSearchResults: v.pipe(
          GoogleCloudVisionV1p3beta1ProductSearchResultsSchema,
          v.description('If present, product search has completed successfully.'),
        ),
        safeSearchAnnotation: v.pipe(
          GoogleCloudVisionV1p3beta1SafeSearchAnnotationSchema,
          v.description('If present, safe-search annotation has completed successfully.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1EntityAnnotationSchema),
          v.description('If present, text (OCR) detection has completed successfully.'),
        ),
        webDetection: v.pipe(
          GoogleCloudVisionV1p3beta1WebDetectionSchema,
          v.description('If present, web detection has completed successfully.'),
        ),
      }),
    ),
    v.description('Response to an image annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1AnnotateImageResponse' }),
)

export type GoogleCloudVisionV1p3beta1AnnotateImageResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
          ),
        ),
        inputConfig: v.pipe(
          GoogleCloudVisionV1p3beta1InputConfigSchema,
          v.description('Information about the file for which this response is generated.'),
        ),
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1AnnotateImageResponseSchema),
          v.description(
            'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
          ),
        ),
        totalPages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('This field gives the total number of pages in the file.'),
        ),
      }),
    ),
    v.description(
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1AnnotateFileResponse' }),
)

export type GoogleCloudVisionV1p3beta1AnnotateFileResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p3beta1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the output will be written to.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1GcsDestination' }),
)

export type GoogleCloudVisionV1p3beta1GcsDestination = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p3beta1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batchSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
          ),
        ),
        gcsDestination: v.pipe(
          GoogleCloudVisionV1p3beta1GcsDestinationSchema,
          v.description('The Google Cloud Storage location to write the output(s) to.'),
        ),
      }),
    ),
    v.description('The desired output location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1OutputConfig' }),
)

export type GoogleCloudVisionV1p3beta1OutputConfig = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputConfig: v.pipe(
          GoogleCloudVisionV1p3beta1OutputConfigSchema,
          v.description('The output location and metadata from AsyncAnnotateFileRequest.'),
        ),
      }),
    ),
    v.description('The response for a single offline file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse' }),
)

export type GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1AsyncAnnotateFileResponseSchema),
          v.description(
            'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('Response to an async batch file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse' }),
)

export type GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.description(
            'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED']),
          v.description('The current state of the batch operation.'),
        ),
        submitTime: v.pipe(
          v.string(),
          v.description('The time when the batch request was submitted to the server.'),
        ),
      }),
    ),
    v.description(
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1BatchOperationMetadata' }),
)

export type GoogleCloudVisionV1p3beta1BatchOperationMetadata = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1BatchOperationMetadataSchema
>

export const GoogleCloudVisionV1p3beta1ReferenceImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPolys: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1BoundingPolySchema),
          v.description(
            'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
          ),
        ),
      }),
    ),
    v.description(
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ReferenceImage' }),
)

export type GoogleCloudVisionV1p3beta1ReferenceImage = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ReferenceImageSchema
>

export const GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        referenceImages: v.pipe(
          v.array(GoogleCloudVisionV1p3beta1ReferenceImageSchema),
          v.description('The list of reference_images that are imported successfully.'),
        ),
        statuses: v.pipe(
          v.array(StatusSchema),
          v.description(
            'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
          ),
        ),
      }),
    ),
    v.description(
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1ImportProductSetsResponse' }),
)

export type GoogleCloudVisionV1p3beta1ImportProductSetsResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1ImportProductSetsResponseSchema
>

export const GoogleCloudVisionV1p3beta1OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('The time when the batch request was received.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']),
          v.description('Current state of the batch operation.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('The time when the operation result was last updated.'),
        ),
      }),
    ),
    v.description('Contains metadata for the BatchAnnotateImages operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p3beta1OperationMetadata' }),
)

export type GoogleCloudVisionV1p3beta1OperationMetadata = v.InferOutput<
  typeof GoogleCloudVisionV1p3beta1OperationMetadataSchema
>

export const GoogleCloudVisionV1p4beta1GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI for the input file. This must only be a Google Cloud Storage object. Wildcards are not currently supported.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the input will be read from.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1GcsSource' }),
)

export type GoogleCloudVisionV1p4beta1GcsSource = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1GcsSourceSchema
>

export const GoogleCloudVisionV1p4beta1InputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'File content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64. Currently, this field only works for BatchAnnotateFiles requests. It does not work for AsyncBatchAnnotateFiles requests.',
          ),
        ),
        gcsSource: v.pipe(
          GoogleCloudVisionV1p4beta1GcsSourceSchema,
          v.description('The Google Cloud Storage location to read the input from.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'The type of the file. Currently only "application/pdf", "image/tiff" and "image/gif" are supported. Wildcards are not supported.',
          ),
        ),
      }),
    ),
    v.description('The desired input location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1InputConfig' }),
)

export type GoogleCloudVisionV1p4beta1InputConfig = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1InputConfigSchema
>

export const GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If the file was a PDF or TIFF, this field gives the page number within the file used to produce the image.',
          ),
        ),
        uri: v.pipe(v.string(), v.description('The URI of the file used to produce the image.')),
      }),
    ),
    v.description(
      'If an image was produced from a file (e.g. a PDF), this message gives information about the source of that image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ImageAnnotationContext' }),
)

export type GoogleCloudVisionV1p4beta1ImageAnnotationContext = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema
>

export const GoogleCloudVisionV1p4beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1NormalizedVertex' }),
)

export type GoogleCloudVisionV1p4beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1NormalizedVertexSchema
>

export const GoogleCloudVisionV1p4beta1VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Vertex' }),
)

export type GoogleCloudVisionV1p4beta1Vertex = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1VertexSchema
>

export const GoogleCloudVisionV1p4beta1BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
        vertices: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1VertexSchema),
          v.description('The bounding polygon vertices.'),
        ),
      }),
    ),
    v.description('A bounding polygon for the detected image annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1BoundingPoly' }),
)

export type GoogleCloudVisionV1p4beta1BoundingPoly = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1BoundingPolySchema
>

export const GoogleCloudVisionV1p4beta1CropHintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description(
            "The bounding polygon for the crop region. The coordinates of the bounding box are in the original image's scale.",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of this being a salient region. Range [0, 1].'),
        ),
        importanceFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Fraction of importance of this salient region with respect to the original image.',
          ),
        ),
      }),
    ),
    v.description('Single crop hint that is used to generate a new crop when serving an image.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1CropHint' }),
)

export type GoogleCloudVisionV1p4beta1CropHint = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1CropHintSchema
>

export const GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cropHints: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1CropHintSchema),
          v.description('Crop hint results.'),
        ),
      }),
    ),
    v.description('Set of crop hints that are used to generate new crops when serving images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1CropHintsAnnotation' }),
)

export type GoogleCloudVisionV1p4beta1CropHintsAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1PositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
        z: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Z coordinate (or depth).'),
        ),
      }),
    ),
    v.description(
      'A 3D position in the image, used primarily for Face detection landmarks. A valid Position must have both x and y coordinates. The position coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Position' }),
)

export type GoogleCloudVisionV1p4beta1Position = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1PositionSchema
>

export const GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        position: v.pipe(
          GoogleCloudVisionV1p4beta1PositionSchema,
          v.description('Face landmark position.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Face landmark type.'),
        ),
      }),
    ),
    v.description('A face-specific landmark (for example, a face feature).'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1FaceAnnotationLandmark' }),
)

export type GoogleCloudVisionV1p4beta1FaceAnnotationLandmark = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema
>

export const GoogleCloudVisionV1p4beta1CelebritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description("The Celebrity's description.")),
        displayName: v.pipe(v.string(), v.description("The Celebrity's display name.")),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the preloaded Celebrity. Has the format `builtin/{mid}`.',
          ),
        ),
      }),
    ),
    v.description('A Celebrity is a group of Faces with an identity.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Celebrity' }),
)

export type GoogleCloudVisionV1p4beta1Celebrity = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1CelebritySchema
>

export const GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        celebrity: v.pipe(
          GoogleCloudVisionV1p4beta1CelebritySchema,
          v.description('The Celebrity that this face was matched to.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Recognition confidence. Range [0, 1].'),
        ),
      }),
    ),
    v.description("Information about a face's identity."),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1FaceRecognitionResult' }),
)

export type GoogleCloudVisionV1p4beta1FaceRecognitionResult = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema
>

export const GoogleCloudVisionV1p4beta1FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angerLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Anger likelihood.'),
        ),
        blurredLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Blurred likelihood.'),
        ),
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description(
            'The bounding polygon around the face. The coordinates of the bounding box are in the original image\'s scale. The bounding box is computed to "frame" the face in accordance with human expectations. It is based on the landmarker results. Note that one or more x and/or y coordinates may not be generated in the `BoundingPoly` (the polygon will be unbounded) if only a partial face appears in the image to be annotated.',
          ),
        ),
        detectionConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detection confidence. Range [0, 1].'),
        ),
        fdBoundingPoly: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description(
            'The `fd_bounding_poly` bounding polygon is tighter than the `boundingPoly`, and encloses only the skin part of the face. Typically, it is used to eliminate the face from any image analysis that detects the "amount of skin" visible in an image. It is not based on the landmarker results, only on the initial face detection, hence the fd (face detection) prefix.',
          ),
        ),
        headwearLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Headwear likelihood.'),
        ),
        joyLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Joy likelihood.'),
        ),
        landmarkingConfidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Face landmarking confidence. Range [0, 1].'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1FaceAnnotationLandmarkSchema),
          v.description('Detected face landmarks.'),
        ),
        panAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Yaw angle, which indicates the leftward/rightward angle that the face is pointing relative to the vertical plane perpendicular to the image. Range [-180,180].',
          ),
        ),
        recognitionResult: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1FaceRecognitionResultSchema),
          v.description(
            'Additional recognition information. Only computed if image_context.face_recognition_params is provided, **and** a match is found to a Celebrity in the input CelebritySet. This field is sorted in order of decreasing confidence values.',
          ),
        ),
        rollAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Roll angle, which indicates the amount of clockwise/anti-clockwise rotation of the face relative to the image vertical about the axis perpendicular to the face. Range [-180,180].',
          ),
        ),
        sorrowLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Sorrow likelihood.'),
        ),
        surpriseLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Surprise likelihood.'),
        ),
        tiltAngle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Pitch angle, which indicates the upwards/downwards angle that the face is pointing relative to the image's horizontal plane. Range [-180,180].",
          ),
        ),
        underExposedLikelihood: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Under-exposed likelihood.'),
        ),
      }),
    ),
    v.description('A face annotation object contains the results of face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1FaceAnnotation' }),
)

export type GoogleCloudVisionV1p4beta1FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1FaceAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isPrefix: v.pipe(v.boolean(), v.description('True if break prepends the element.')),
        type: v.pipe(
          v.picklist(['UNKNOWN', 'SPACE', 'SURE_SPACE', 'EOL_SURE_SPACE', 'HYPHEN', 'LINE_BREAK']),
          v.description('Detected break type.'),
        ),
      }),
    ),
    v.description('Detected start or end of a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak' }),
)

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreak = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of detected language. Range [0, 1].'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Detected language for a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage' }),
)

export type GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguage = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedBreak: v.pipe(
          GoogleCloudVisionV1p4beta1TextAnnotationDetectedBreakSchema,
          v.description('Detected start or end of a text segment.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1TextAnnotationDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
      }),
    ),
    v.description('Additional information detected on the structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotationTextProperty' }),
)

export type GoogleCloudVisionV1p4beta1TextAnnotationTextProperty = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema
>

export const GoogleCloudVisionV1p4beta1SymbolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description(
            "The bounding box for the symbol. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the symbol. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the symbol.'),
        ),
        text: v.pipe(v.string(), v.description('The actual UTF-8 representation of the symbol.')),
      }),
    ),
    v.description('A single symbol representation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Symbol' }),
)

export type GoogleCloudVisionV1p4beta1Symbol = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1SymbolSchema
>

export const GoogleCloudVisionV1p4beta1WordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description(
            "The bounding box for the word. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the word. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the word.'),
        ),
        symbols: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1SymbolSchema),
          v.description(
            'List of symbols in the word. The order of the symbols follows the natural reading order.',
          ),
        ),
      }),
    ),
    v.description('A word representation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Word' }),
)

export type GoogleCloudVisionV1p4beta1Word = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1WordSchema
>

export const GoogleCloudVisionV1p4beta1ParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description(
            "The bounding box for the paragraph. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results for the paragraph. Range [0, 1].'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the paragraph.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WordSchema),
          v.description('List of all words in this paragraph.'),
        ),
      }),
    ),
    v.description('Structural unit of text representing a number of words in certain order.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Paragraph' }),
)

export type GoogleCloudVisionV1p4beta1Paragraph = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ParagraphSchema
>

export const GoogleCloudVisionV1p4beta1BlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockType: v.pipe(
          v.picklist(['UNKNOWN', 'TEXT', 'TABLE', 'PICTURE', 'RULER', 'BARCODE']),
          v.description('Detected block type (text, image etc) for this block.'),
        ),
        boundingBox: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description(
            "The bounding box for the block. The vertices are in the order of top-left, top-right, bottom-right, bottom-left. When a rotation of the bounding box is detected the rotation is represented as around the top-left corner as defined when the text is read in the 'natural' orientation. For example: * when the text is horizontal it might look like: 0----1 | | 3----2 * when it's rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3).",
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the block. Range [0, 1].'),
        ),
        paragraphs: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1ParagraphSchema),
          v.description('List of paragraphs in this block (if this blocks is of type text).'),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected for the block.'),
        ),
      }),
    ),
    v.description('Logical element on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Block' }),
)

export type GoogleCloudVisionV1p4beta1Block = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1BlockSchema
>

export const GoogleCloudVisionV1p4beta1PageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocks: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1BlockSchema),
          v.description('List of blocks of text, images etc on this page.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of the OCR results on the page. Range [0, 1].'),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page height. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
        property: v.pipe(
          GoogleCloudVisionV1p4beta1TextAnnotationTextPropertySchema,
          v.description('Additional information detected on the page.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Page width. For PDFs the unit is points. For images (including TIFFs) the unit is pixels.',
          ),
        ),
      }),
    ),
    v.description('Detected page from OCR.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Page' }),
)

export type GoogleCloudVisionV1p4beta1Page = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1PageSchema
>

export const GoogleCloudVisionV1p4beta1TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1PageSchema),
          v.description('List of pages detected by OCR.'),
        ),
        text: v.pipe(v.string(), v.description('UTF-8 text detected on the pages.')),
      }),
    ),
    v.description(
      'TextAnnotation contains a structured representation of OCR extracted text. The hierarchy of an OCR extracted text structure is like this: TextAnnotation -> Page -> Block -> Paragraph -> Word -> Symbol Each structural component, starting from Page, may further have their own properties. Properties describe detected languages, breaks etc.. Please refer to the TextAnnotation.TextProperty message definition below for more detail.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1TextAnnotation' }),
)

export type GoogleCloudVisionV1p4beta1TextAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1TextAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ColorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(ColorSchema, v.description('RGB components of the color.')),
        pixelFraction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of pixels the color occupies in the image. Value in range [0, 1].',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Image-specific score for this color. Value in range [0, 1].'),
        ),
      }),
    ),
    v.description(
      'Color information consists of RGB channels, score, and the fraction of the image that the color occupies in the image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ColorInfo' }),
)

export type GoogleCloudVisionV1p4beta1ColorInfo = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ColorInfoSchema
>

export const GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colors: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1ColorInfoSchema),
          v.description('RGB color values with their score and pixel fraction.'),
        ),
      }),
    ),
    v.description('Set of dominant colors and their corresponding scores.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1DominantColorsAnnotation' }),
)

export type GoogleCloudVisionV1p4beta1DominantColorsAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ImagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dominantColors: v.pipe(
          GoogleCloudVisionV1p4beta1DominantColorsAnnotationSchema,
          v.description('If present, dominant colors completed successfully.'),
        ),
      }),
    ),
    v.description('Stores image properties, such as dominant colors.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ImageProperties' }),
)

export type GoogleCloudVisionV1p4beta1ImageProperties = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ImagePropertiesSchema
>

export const GoogleCloudVisionV1p4beta1LocationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ latLng: v.pipe(LatLngSchema, v.description('lat/long location coordinates.')) }),
    ),
    v.description('Detected entity location information.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1LocationInfo' }),
)

export type GoogleCloudVisionV1p4beta1LocationInfo = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1LocationInfoSchema
>

export const GoogleCloudVisionV1p4beta1PropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the property.')),
        uint64Value: v.pipe(v.string(), v.description('Value of numeric properties.')),
        value: v.pipe(v.string(), v.description('Value of the property.')),
      }),
    ),
    v.description('A `Property` consists of a user-supplied name/value pair.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Property' }),
)

export type GoogleCloudVisionV1p4beta1Property = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1PropertySchema
>

export const GoogleCloudVisionV1p4beta1EntityAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description(
            'Image region to which this entity belongs. Not produced for `LABEL_DETECTION` features.',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            '**Deprecated. Use `score` instead.** The accuracy of the entity detection in an image. For example, for an image in which the "Eiffel Tower" entity is detected, this field represents the confidence that there is a tower in the query image. Range [0, 1].',
          ),
          v.metadata({ deprecated: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Entity textual description, expressed in its `locale` language.'),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The language code for the locale in which the entity textual `description` is expressed.',
          ),
        ),
        locations: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1LocationInfoSchema),
          v.description(
            'The location information for the detected entity. Multiple `LocationInfo` elements can be present because one location may indicate the location of the scene in the image, and another location may indicate the location of the place where the image was taken. Location information is usually present for landmarks.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        properties: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1PropertySchema),
          v.description(
            'Some entities may have optional user-supplied `Property` (name/value) fields, such a score or string that qualifies the entity.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Overall score of the result. Range [0, 1].'),
        ),
        topicality: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The relevancy of the ICA (Image Content Annotation) label to the image. For example, the relevancy of "tower" is likely higher to an image containing the detected "Eiffel Tower" than to an image containing a detected distant towering building, even though the confidence that there is a tower in each image may be the same. Range [0, 1].',
          ),
        ),
      }),
    ),
    v.description('Set of detected entity features.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1EntityAnnotation' }),
)

export type GoogleCloudVisionV1p4beta1EntityAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1EntityAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description('Image region to which this object belongs. This must be populated.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Set of detected objects with bounding boxes.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation' }),
)

export type GoogleCloudVisionV1p4beta1LocalizedObjectAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
        mid: v.pipe(
          v.string(),
          v.description('Object ID that should align with EntityAnnotation mid.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Object name, expressed in its `language_code` language.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Score of the result. Range [0, 1].'),
        ),
      }),
    ),
    v.description('Prediction for what the object in the bounding box is.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation' }),
)

export type GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1ProductKeyValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value of the label attached to the product. Cannot be empty and cannot exceed 128 bytes.',
          ),
        ),
      }),
    ),
    v.description('A product label represented as a key-value pair.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ProductKeyValue' }),
)

export type GoogleCloudVisionV1p4beta1ProductKeyValue = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ProductKeyValueSchema
>

export const GoogleCloudVisionV1p4beta1ProductSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'User-provided metadata to be stored with this product. Must be at most 4096 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'The user-provided name for this Product. Must not be empty. Must be at most 4096 characters long.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the product. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID`. This field is ignored when creating a product.',
          ),
        ),
        productCategory: v.pipe(
          v.string(),
          v.description(
            'Immutable. The category for the product identified by the reference image. This should be one of "homegoods-v2", "apparel-v2", "toys-v2", "packagedgoods-v1" or "general-v1". The legacy categories "homegoods", "apparel", and "toys" are still supported, but these should not be used for new products.',
          ),
        ),
        productLabels: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1ProductKeyValueSchema),
          v.description(
            'Key-value pairs that can be attached to a product. At query time, constraints can be specified based on the product_labels. Note that integer values can be provided as strings, e.g. "1199". Only strings with integer values can match a range-based restriction which is to be supported soon. Multiple values can be assigned to the same key. One product may have up to 500 product_labels. Notice that the total number of distinct product_labels over all products in one ProductSet cannot exceed 1M, otherwise the product search pipeline will refuse to work for that ProductSet.',
          ),
        ),
      }),
    ),
    v.description('A Product contains ReferenceImages.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1Product' }),
)

export type GoogleCloudVisionV1p4beta1Product = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ProductSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        image: v.pipe(
          v.string(),
          v.description(
            'The resource name of the image from the product that is the closest match to the query.',
          ),
        ),
        product: v.pipe(GoogleCloudVisionV1p4beta1ProductSchema, v.description('The Product.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A confidence level on the match, ranging from 0 (no confidence) to 1 (full confidence).',
          ),
        ),
      }),
    ),
    v.description('Information about a product.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsResult' }),
)

export type GoogleCloudVisionV1p4beta1ProductSearchResultsResult = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudVisionV1p4beta1BoundingPolySchema,
          v.description('The bounding polygon around the product detected in the query image.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1ProductSearchResultsObjectAnnotationSchema),
          v.description('List of generic predictions for the object in the bounding box.'),
        ),
        results: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Information about the products similar to a single product in a query image.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult' }),
)

export type GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResult = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema
>

export const GoogleCloudVisionV1p4beta1ProductSearchResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        indexTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp of the index which provided these results. Products added to the product set and products removed from the product set after this time are not reflected in the current results.',
          ),
        ),
        productGroupedResults: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1ProductSearchResultsGroupedResultSchema),
          v.description(
            'List of results grouped by products detected in the query image. Each entry corresponds to one bounding polygon in the query image, and contains the matching products specific to that region. There may be duplicate product matches in the union of all the per-product results.',
          ),
        ),
        results: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1ProductSearchResultsResultSchema),
          v.description('List of results, one for each product match.'),
        ),
      }),
    ),
    v.description('Results for a product search request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ProductSearchResults' }),
)

export type GoogleCloudVisionV1p4beta1ProductSearchResults = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ProductSearchResultsSchema
>

export const GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adult: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Represents the adult content likelihood for the image. Adult content may contain elements such as nudity, pornographic images or cartoons, or sexual activities.',
          ),
        ),
        medical: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description('Likelihood that this is a medical image.'),
        ),
        racy: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that the request image contains racy content. Racy content may include (but is not limited to) skimpy or sheer clothing, strategically covered nudity, lewd or provocative poses, or close-ups of sensitive body areas.',
          ),
        ),
        spoof: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            "Spoof likelihood. The likelihood that an modification was made to the image's canonical version to make it appear funny or offensive.",
          ),
        ),
        violence: v.pipe(
          v.picklist(['UNKNOWN', 'VERY_UNLIKELY', 'UNLIKELY', 'POSSIBLE', 'LIKELY', 'VERY_LIKELY']),
          v.description(
            'Likelihood that this image contains violent content. Violent content may include death, serious harm, or injury to individuals or groups of individuals.',
          ),
        ),
      }),
    ),
    v.description(
      'Set of features pertaining to the image, computed by computer vision methods over safe-search verticals (for example, adult, spoof, medical, violence).',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1SafeSearchAnnotation' }),
)

export type GoogleCloudVisionV1p4beta1SafeSearchAnnotation = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('Label for extra metadata.')),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code for `label`, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Label to provide extra metadata for the web detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebLabel' }),
)

export type GoogleCloudVisionV1p4beta1WebDetectionWebLabel = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the image.'),
        ),
        url: v.pipe(v.string(), v.description('The result image URL.')),
      }),
    ),
    v.description('Metadata for online images.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebImage' }),
)

export type GoogleCloudVisionV1p4beta1WebDetectionWebImage = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema),
          v.description(
            'Fully matching images on the page. Can include resized copies of the query image.',
          ),
        ),
        pageTitle: v.pipe(
          v.string(),
          v.description('Title for the web page, may contain HTML markups.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema),
          v.description(
            'Partial matching images on the page. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('(Deprecated) Overall relevancy score for the web page.'),
        ),
        url: v.pipe(v.string(), v.description('The result web page URL.')),
      }),
    ),
    v.description('Metadata for web pages.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebPage' }),
)

export type GoogleCloudVisionV1p4beta1WebDetectionWebPage = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Canonical description of the entity, in English.'),
        ),
        entityId: v.pipe(v.string(), v.description('Opaque entity ID.')),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Overall relevancy score for the entity. Not normalized and not comparable across different image queries.',
          ),
        ),
      }),
    ),
    v.description('Entity deduced from similar images on the Internet.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1WebDetectionWebEntity' }),
)

export type GoogleCloudVisionV1p4beta1WebDetectionWebEntity = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema
>

export const GoogleCloudVisionV1p4beta1WebDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bestGuessLabels: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WebDetectionWebLabelSchema),
          v.description(
            "The service's best guess as to the topic of the request image. Inferred from similar images on the open web.",
          ),
        ),
        fullMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema),
          v.description(
            'Fully matching images from the Internet. Can include resized copies of the query image.',
          ),
        ),
        pagesWithMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WebDetectionWebPageSchema),
          v.description('Web pages containing the matching images from the Internet.'),
        ),
        partialMatchingImages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema),
          v.description(
            'Partial matching images from the Internet. Those images are similar enough to share some key-point features. For example an original image will likely have partial matching for its crops.',
          ),
        ),
        visuallySimilarImages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WebDetectionWebImageSchema),
          v.description('The visually similar image results.'),
        ),
        webEntities: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1WebDetectionWebEntitySchema),
          v.description('Deduced entities from similar images on the Internet.'),
        ),
      }),
    ),
    v.description('Relevant information for the image from the Internet.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1WebDetection' }),
)

export type GoogleCloudVisionV1p4beta1WebDetection = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1WebDetectionSchema
>

export const GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.pipe(
          GoogleCloudVisionV1p4beta1ImageAnnotationContextSchema,
          v.description(
            'If present, contextual information is needed to understand where this image comes from.',
          ),
        ),
        cropHintsAnnotation: v.pipe(
          GoogleCloudVisionV1p4beta1CropHintsAnnotationSchema,
          v.description('If present, crop hints have completed successfully.'),
        ),
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the operation. Note that filled-in image annotations are guaranteed to be correct, even when `error` is set.',
          ),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1FaceAnnotationSchema),
          v.description('If present, face detection has completed successfully.'),
        ),
        fullTextAnnotation: v.pipe(
          GoogleCloudVisionV1p4beta1TextAnnotationSchema,
          v.description(
            'If present, text (OCR) detection or document (OCR) text detection has completed successfully. This annotation provides the structural hierarchy for the OCR detected text.',
          ),
        ),
        imagePropertiesAnnotation: v.pipe(
          GoogleCloudVisionV1p4beta1ImagePropertiesSchema,
          v.description('If present, image properties were extracted successfully.'),
        ),
        labelAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema),
          v.description('If present, label detection has completed successfully.'),
        ),
        landmarkAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema),
          v.description('If present, landmark detection has completed successfully.'),
        ),
        localizedObjectAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1LocalizedObjectAnnotationSchema),
          v.description(
            'If present, localized object detection has completed successfully. This will be sorted descending by confidence score.',
          ),
        ),
        logoAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema),
          v.description('If present, logo detection has completed successfully.'),
        ),
        productSearchResults: v.pipe(
          GoogleCloudVisionV1p4beta1ProductSearchResultsSchema,
          v.description('If present, product search has completed successfully.'),
        ),
        safeSearchAnnotation: v.pipe(
          GoogleCloudVisionV1p4beta1SafeSearchAnnotationSchema,
          v.description('If present, safe-search annotation has completed successfully.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1EntityAnnotationSchema),
          v.description('If present, text (OCR) detection has completed successfully.'),
        ),
        webDetection: v.pipe(
          GoogleCloudVisionV1p4beta1WebDetectionSchema,
          v.description('If present, web detection has completed successfully.'),
        ),
      }),
    ),
    v.description('Response to an image annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1AnnotateImageResponse' }),
)

export type GoogleCloudVisionV1p4beta1AnnotateImageResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema
>

export const GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          StatusSchema,
          v.description(
            'If set, represents the error message for the failed request. The `responses` field will not be set in this case.',
          ),
        ),
        inputConfig: v.pipe(
          GoogleCloudVisionV1p4beta1InputConfigSchema,
          v.description('Information about the file for which this response is generated.'),
        ),
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1AnnotateImageResponseSchema),
          v.description(
            'Individual responses to images found within the file. This field will be empty if the `error` field is set.',
          ),
        ),
        totalPages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('This field gives the total number of pages in the file.'),
        ),
      }),
    ),
    v.description(
      'Response to a single file annotation request. A file may contain one or more images, which individually have their own responses.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1AnnotateFileResponse' }),
)

export type GoogleCloudVisionV1p4beta1AnnotateFileResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p4beta1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage URI prefix where the results will be stored. Results will be in JSON format and preceded by its corresponding input URI prefix. This field can either represent a gcs file prefix or gcs directory. In either case, the uri should be unique because in order to get all of the output files, you will need to do a wildcard gcs search on the uri prefix you provide. Examples: * File Prefix: gs://bucket-name/here/filenameprefix The output files will be created in gs://bucket-name/here/ and the names of the output files will begin with "filenameprefix". * Directory Prefix: gs://bucket-name/some/location/ The output files will be created in gs://bucket-name/some/location/ and the names of the output files could be anything because there was no filename prefix specified. If multiple outputs, each response is still AnnotateFileResponse, each of which contains some subset of the full list of AnnotateImageResponse. Multiple outputs can happen if, for example, the output JSON is too large and overflows into multiple sharded files.',
          ),
        ),
      }),
    ),
    v.description('The Google Cloud Storage location where the output will be written to.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1GcsDestination' }),
)

export type GoogleCloudVisionV1p4beta1GcsDestination = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1GcsDestinationSchema
>

export const GoogleCloudVisionV1p4beta1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batchSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max number of response protos to put into each output JSON file on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 response protos will be generated. If `batch_size` = 20, then 5 json files each containing 20 response protos will be written under the prefix `gcs_destination`.`uri`. Currently, batch_size only applies to GcsDestination, with potential future support for other output configurations.',
          ),
        ),
        gcsDestination: v.pipe(
          GoogleCloudVisionV1p4beta1GcsDestinationSchema,
          v.description('The Google Cloud Storage location to write the output(s) to.'),
        ),
      }),
    ),
    v.description('The desired output location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1OutputConfig' }),
)

export type GoogleCloudVisionV1p4beta1OutputConfig = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1OutputConfigSchema
>

export const GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputConfig: v.pipe(
          GoogleCloudVisionV1p4beta1OutputConfigSchema,
          v.description('The output location and metadata from AsyncAnnotateFileRequest.'),
        ),
      }),
    ),
    v.description('The response for a single offline file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse' }),
)

export type GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema
>

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1AsyncAnnotateFileResponseSchema),
          v.description(
            'The list of file annotation responses, one for each request in AsyncBatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('Response to an async batch file annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse' }),
)

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputConfig: v.pipe(
          GoogleCloudVisionV1p4beta1OutputConfigSchema,
          v.description('The output location and metadata from AsyncBatchAnnotateImagesRequest.'),
        ),
      }),
    ),
    v.description('Response to an async batch image annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse' }),
)

export type GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1AsyncBatchAnnotateImagesResponseSchema
>

export const GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1AnnotateFileResponseSchema),
          v.description(
            'The list of file annotation responses, each response corresponding to each AnnotateFileRequest in BatchAnnotateFilesRequest.',
          ),
        ),
      }),
    ),
    v.description('A list of file annotation responses.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse' }),
)

export type GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1BatchAnnotateFilesResponseSchema
>

export const GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.description(
            'The time when the batch request is finished and google.longrunning.Operation.done is set to true.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'CANCELLED']),
          v.description('The current state of the batch operation.'),
        ),
        submitTime: v.pipe(
          v.string(),
          v.description('The time when the batch request was submitted to the server.'),
        ),
      }),
    ),
    v.description(
      'Metadata for the batch operations such as the current state. This is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1BatchOperationMetadata' }),
)

export type GoogleCloudVisionV1p4beta1BatchOperationMetadata = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1BatchOperationMetadataSchema
>

export const GoogleCloudVisionV1p4beta1ReferenceImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPolys: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1BoundingPolySchema),
          v.description(
            'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
          ),
        ),
      }),
    ),
    v.description(
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ReferenceImage' }),
)

export type GoogleCloudVisionV1p4beta1ReferenceImage = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ReferenceImageSchema
>

export const GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        referenceImages: v.pipe(
          v.array(GoogleCloudVisionV1p4beta1ReferenceImageSchema),
          v.description('The list of reference_images that are imported successfully.'),
        ),
        statuses: v.pipe(
          v.array(StatusSchema),
          v.description(
            'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
          ),
        ),
      }),
    ),
    v.description(
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1ImportProductSetsResponse' }),
)

export type GoogleCloudVisionV1p4beta1ImportProductSetsResponse = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1ImportProductSetsResponseSchema
>

export const GoogleCloudVisionV1p4beta1OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('The time when the batch request was received.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']),
          v.description('Current state of the batch operation.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('The time when the operation result was last updated.'),
        ),
      }),
    ),
    v.description('Contains metadata for the BatchAnnotateImages operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVisionV1p4beta1OperationMetadata' }),
)

export type GoogleCloudVisionV1p4beta1OperationMetadata = v.InferOutput<
  typeof GoogleCloudVisionV1p4beta1OperationMetadataSchema
>

export const ReferenceImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPolys: v.pipe(
          v.array(BoundingPolySchema),
          v.description(
            'Optional. Bounding polygons around the areas of interest in the reference image. If this field is empty, the system will try to detect regions of interest. At most 10 bounding polygons will be used. The provided shape is converted into a non-rotated rectangle. Once converted, the small edge of the rectangle must be greater than or equal to 300 pixels. The aspect ratio must be 1:4 or less (i.e. 1:3 is ok; 1:5 is not).',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the reference image. Format is: `projects/PROJECT_ID/locations/LOC_ID/products/PRODUCT_ID/referenceImages/IMAGE_ID`. This field is ignored when creating a reference image.',
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The Google Cloud Storage URI of the reference image. The URI must start with `gs://`.',
          ),
        ),
      }),
    ),
    v.description(
      'A `ReferenceImage` represents a product image and its associated metadata, such as bounding boxes.',
    ),
  ),
  v.metadata({ ref: 'ReferenceImage' }),
)

export type ReferenceImage = v.InferOutput<typeof ReferenceImageSchema>

export const ImportProductSetsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        referenceImages: v.pipe(
          v.array(ReferenceImageSchema),
          v.description('The list of reference_images that are imported successfully.'),
        ),
        statuses: v.pipe(
          v.array(StatusSchema),
          v.description(
            'The rpc status for each ImportProductSet request, including both successes and errors. The number of statuses here matches the number of lines in the csv file, and statuses[i] stores the success or failure status of processing the i-th line of the csv, starting from line 0.',
          ),
        ),
      }),
    ),
    v.description(
      'Response message for the `ImportProductSets` method. This message is returned by the google.longrunning.Operations.GetOperation method in the returned google.longrunning.Operation.response field.',
    ),
  ),
  v.metadata({ ref: 'ImportProductSetsResponse' }),
)

export type ImportProductSetsResponse = v.InferOutput<typeof ImportProductSetsResponseSchema>

export const OperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          StatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('The time when the batch request was received.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'CREATED', 'RUNNING', 'DONE', 'CANCELLED']),
          v.description('Current state of the batch operation.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('The time when the operation result was last updated.'),
        ),
      }),
    ),
    v.description('Contains metadata for the BatchAnnotateImages operation.'),
  ),
  v.metadata({ ref: 'OperationMetadata' }),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
