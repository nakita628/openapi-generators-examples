import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AffineTransformSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        scaleX: v.pipe(v.number(), v.description('The X coordinate scaling element.')),
        scaleY: v.pipe(v.number(), v.description('The Y coordinate scaling element.')),
        shearX: v.pipe(v.number(), v.description('The X coordinate shearing element.')),
        shearY: v.pipe(v.number(), v.description('The Y coordinate shearing element.')),
        translateX: v.pipe(v.number(), v.description('The X coordinate translation element.')),
        translateY: v.pipe(v.number(), v.description('The Y coordinate translation element.')),
        unit: v.pipe(
          v.picklist(['UNIT_UNSPECIFIED', 'EMU', 'PT']),
          v.description('The units for translate elements.'),
        ),
      }),
    ),
    v.description(
      "AffineTransform uses a 3x3 matrix with an implied last row of [ 0 0 1 ] to transform source coordinates (x,y) into destination coordinates (x', y') according to: x' x = shear_y scale_y translate_y 1 [ 1 ] After transformation, x' = scale_x * x + shear_x * y + translate_x; y' = scale_y * y + shear_y * x + translate_y; This message is therefore composed of these six matrix elements.",
    ),
  ),
  v.metadata({ ref: 'AffineTransform' }),
)

export type AffineTransform = v.InferOutput<typeof AffineTransformSchema>

export const RgbColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The blue component of the color, from 0.0 to 1.0.'),
        ),
        green: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The green component of the color, from 0.0 to 1.0.'),
        ),
        red: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The red component of the color, from 0.0 to 1.0.'),
        ),
      }),
    ),
    v.description('An RGB color.'),
  ),
  v.metadata({ ref: 'RgbColor' }),
)

export type RgbColor = v.InferOutput<typeof RgbColorSchema>

export const OpaqueColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rgbColor: v.pipe(RgbColorSchema, v.description('An opaque RGB color.')),
        themeColor: v.pipe(
          v.picklist([
            'THEME_COLOR_TYPE_UNSPECIFIED',
            'DARK1',
            'LIGHT1',
            'DARK2',
            'LIGHT2',
            'ACCENT1',
            'ACCENT2',
            'ACCENT3',
            'ACCENT4',
            'ACCENT5',
            'ACCENT6',
            'HYPERLINK',
            'FOLLOWED_HYPERLINK',
            'TEXT1',
            'BACKGROUND1',
            'TEXT2',
            'BACKGROUND2',
          ]),
          v.description('An opaque theme color.'),
        ),
      }),
    ),
    v.description('A themeable solid color value.'),
  ),
  v.metadata({ ref: 'OpaqueColor' }),
)

export type OpaqueColor = v.InferOutput<typeof OpaqueColorSchema>

export const OptionalColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        opaqueColor: v.pipe(
          OpaqueColorSchema,
          v.description(
            'If set, this will be used as an opaque color. If unset, this represents a transparent color.',
          ),
        ),
      }),
    ),
    v.description('A color that can either be fully opaque or fully transparent.'),
  ),
  v.metadata({ ref: 'OptionalColor' }),
)

export type OptionalColor = v.InferOutput<typeof OptionalColorSchema>

export const DimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        magnitude: v.pipe(v.number(), v.description('The magnitude.')),
        unit: v.pipe(
          v.picklist(['UNIT_UNSPECIFIED', 'EMU', 'PT']),
          v.description('The units for magnitude.'),
        ),
      }),
    ),
    v.description('A magnitude in a single direction in the specified units.'),
  ),
  v.metadata({ ref: 'Dimension' }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const LinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageObjectId: v.pipe(
          v.string(),
          v.description(
            'If set, indicates this is a link to the specific page in this presentation with this ID. A page with this ID may not exist.',
          ),
        ),
        relativeLink: v.pipe(
          v.picklist([
            'RELATIVE_SLIDE_LINK_UNSPECIFIED',
            'NEXT_SLIDE',
            'PREVIOUS_SLIDE',
            'FIRST_SLIDE',
            'LAST_SLIDE',
          ]),
          v.description(
            'If set, indicates this is a link to a slide in this presentation, addressed by its position.',
          ),
        ),
        slideIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If set, indicates this is a link to the slide at this zero-based index in the presentation. There may not be a slide at this index.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('If set, indicates this is a link to the external web page at this URL.'),
        ),
      }),
    ),
    v.description('A hypertext link.'),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const WeightedFontFamilySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fontFamily: v.pipe(
          v.string(),
          v.description(
            'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
          ),
        ),
        weight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The rendered weight of the text. This field can have any value that is a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. Weights greater than or equal to `700` are considered bold, and weights less than `700`are not bold. The default value is `400` ("normal").',
          ),
        ),
      }),
    ),
    v.description('Represents a font family and weight used to style a TextRun.'),
  ),
  v.metadata({ ref: 'WeightedFontFamily' }),
)

export type WeightedFontFamily = v.InferOutput<typeof WeightedFontFamilySchema>

export const TextStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(
          OptionalColorSchema,
          v.description(
            'The background color of the text. If set, the color is either opaque or transparent, depending on if the `opaque_color` field in it is set.',
          ),
        ),
        baselineOffset: v.pipe(
          v.picklist(['BASELINE_OFFSET_UNSPECIFIED', 'NONE', 'SUPERSCRIPT', 'SUBSCRIPT']),
          v.description(
            "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. The `font_size` itself is not affected by changes in this field.",
          ),
        ),
        bold: v.pipe(v.boolean(), v.description('Whether or not the text is rendered as bold.')),
        fontFamily: v.pipe(
          v.string(),
          v.description(
            'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`. Some fonts can affect the weight of the text. If an update request specifies values for both `font_family` and `bold`, the explicitly-set `bold` value is used.',
          ),
        ),
        fontSize: v.pipe(
          DimensionSchema,
          v.description(
            "The size of the text's font. When read, the `font_size` will specified in points.",
          ),
        ),
        foregroundColor: v.pipe(
          OptionalColorSchema,
          v.description(
            'The color of the text itself. If set, the color is either opaque or transparent, depending on if the `opaque_color` field in it is set.',
          ),
        ),
        italic: v.pipe(v.boolean(), v.description('Whether or not the text is italicized.')),
        link: v.pipe(
          LinkSchema,
          v.description(
            'The hyperlink destination of the text. If unset, there is no link. Links are not inherited from parent text. Changing the link in an update request causes some other changes to the text style of the range: * When setting a link, the text foreground color will be set to ThemeColorType.HYPERLINK and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults. * Setting a link on a text range that overlaps with an existing link will also update the existing link to point to the new URL. * Links are not settable on newline characters. As a result, setting a link on a text range that crosses a paragraph boundary, such as `"ABC\\n123"`, will separate the newline character(s) into their own text runs. The link will be applied separately to the runs before and after the newline. * Removing a link will update the text style of the range to match the style of the preceding text (or the default text styles if the preceding text is another link) unless different styles are being set in the same request.',
          ),
        ),
        smallCaps: v.pipe(
          v.boolean(),
          v.description('Whether or not the text is in small capital letters.'),
        ),
        strikethrough: v.pipe(
          v.boolean(),
          v.description('Whether or not the text is struck through.'),
        ),
        underline: v.pipe(v.boolean(), v.description('Whether or not the text is underlined.')),
        weightedFontFamily: v.pipe(
          WeightedFontFamilySchema,
          v.description(
            'The font family and rendered weight of the text. This field is an extension of `font_family` meant to support explicit font weights without breaking backwards compatibility. As such, when reading the style of a range of text, the value of `weighted_font_family#font_family` will always be equal to that of `font_family`. However, when writing, if both fields are included in the field mask (either explicitly or through the wildcard `"*"`), their values are reconciled as follows: * If `font_family` is set and `weighted_font_family` is not, the value of `font_family` is applied with weight `400` ("normal"). * If both fields are set, the value of `font_family` must match that of `weighted_font_family#font_family`. If so, the font family and weight of `weighted_font_family` is applied. Otherwise, a 400 bad request error is returned. * If `weighted_font_family` is set and `font_family` is not, the font family and weight of `weighted_font_family` is applied. * If neither field is set, the font family and weight of the text inherit from the parent. Note that these properties cannot inherit separately from each other. If an update request specifies values for both `weighted_font_family` and `bold`, the `weighted_font_family` is applied first, then `bold`. If `weighted_font_family#weight` is not set, it defaults to `400`. If `weighted_font_family` is set, then `weighted_font_family#font_family` must also be set with a non-empty value. Otherwise, a 400 bad request error is returned.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the styling that can be applied to a TextRun. If this text is contained in a shape with a parent placeholder, then these text styles may be inherited from the parent. Which text styles are inherited depend on the nesting level of lists: * A text run in a paragraph that is not in a list will inherit its text style from the the newline character in the paragraph at the 0 nesting level of the list inside the parent placeholder. * A text run in a paragraph that is in a list will inherit its text style from the newline character in the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited text styles are represented as unset fields in this message. If text is contained in a shape without a parent placeholder, unsetting these fields will revert the style to a value matching the defaults in the Slides editor.',
    ),
  ),
  v.metadata({ ref: 'TextStyle' }),
)

export type TextStyle = v.InferOutput<typeof TextStyleSchema>

export const AutoTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description('The rendered content of this auto text, if available.'),
        ),
        style: v.pipe(TextStyleSchema, v.description('The styling applied to this auto text.')),
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'SLIDE_NUMBER']),
          v.description('The type of this auto text.'),
        ),
      }),
    ),
    v.description('A TextElement kind that represents auto text.'),
  ),
  v.metadata({ ref: 'AutoText' }),
)

export type AutoText = v.InferOutput<typeof AutoTextSchema>

export const AutofitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autofitType: v.pipe(
          v.picklist(['AUTOFIT_TYPE_UNSPECIFIED', 'NONE', 'TEXT_AUTOFIT', 'SHAPE_AUTOFIT']),
          v.description(
            'The autofit type of the shape. If the autofit type is AUTOFIT_TYPE_UNSPECIFIED, the autofit type is inherited from a parent placeholder if it exists. The field is automatically set to NONE if a request is made that might affect text fitting within its bounding text box. In this case the font_scale is applied to the font_size and the line_spacing_reduction is applied to the line_spacing. Both properties are also reset to default values.',
          ),
        ),
        fontScale: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The font scale applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 1. For TEXT_AUTOFIT, this value multiplied by the font_size gives the font size that is rendered in the editor. This property is read-only.',
          ),
        ),
        lineSpacingReduction: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The line spacing reduction applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 0. For TEXT_AUTOFIT, this value subtracted from the line_spacing gives the line spacing that is rendered in the editor. This property is read-only.',
          ),
        ),
      }),
    ),
    v.description('The autofit properties of a Shape.'),
  ),
  v.metadata({ ref: 'Autofit' }),
)

export type Autofit = v.InferOutput<typeof AutofitSchema>

export const SizeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(DimensionSchema, v.description('The height of the object.')),
        width: v.pipe(DimensionSchema, v.description('The width of the object.')),
      }),
    ),
    v.description('A width and height.'),
  ),
  v.metadata({ ref: 'Size' }),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const PageElementPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageObjectId: v.pipe(
          v.string(),
          v.description('The object ID of the page where the element is located.'),
        ),
        size: v.pipe(SizeSchema, v.description('The size of the element.')),
        transform: v.pipe(AffineTransformSchema, v.description('The transform for the element.')),
      }),
    ),
    v.description(
      'Common properties for a page element. Note: When you initially create a PageElement, the API may modify the values of both `size` and `transform`, but the visual size will be unchanged.',
    ),
  ),
  v.metadata({ ref: 'PageElementProperties' }),
)

export type PageElementProperties = v.InferOutput<typeof PageElementPropertiesSchema>

export const CreateImageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        elementProperties: v.pipe(
          PageElementPropertiesSchema,
          v.description(
            "The element properties for the image. When the aspect ratio of the provided size does not match the image aspect ratio, the image is scaled and centered with respect to the size in order to maintain the aspect ratio. The provided transform is applied after this operation. The PageElementProperties.size property is optional. If you don't specify the size, the default size of the image is used. The PageElementProperties.transform property is optional. If you don't specify a transform, the image will be placed at the top-left corner of the page.",
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50 MB in size, can't exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF formats. The provided URL must be publicly accessible and up to 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
          ),
        ),
      }),
    ),
    v.description('Creates an image.'),
  ),
  v.metadata({ ref: 'CreateImageRequest' }),
)

export type CreateImageRequest = v.InferOutput<typeof CreateImageRequestSchema>

export const CreateLineRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.picklist(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED']),
          v.description(
            "The category of the line to be created. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence. If you do not specify a value for `category`, but specify a value for `line_category`, then the specified `line_category` value is used. If you do not specify either, then STRAIGHT is used.",
          ),
        ),
        elementProperties: v.pipe(
          PageElementPropertiesSchema,
          v.description('The element properties for the line.'),
        ),
        lineCategory: v.pipe(
          v.picklist(['STRAIGHT', 'BENT', 'CURVED']),
          v.description(
            "The category of the line to be created. *Deprecated*: use `category` instead. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence.",
          ),
          v.metadata({ deprecated: true }),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
          ),
        ),
      }),
    ),
    v.description('Creates a line.'),
  ),
  v.metadata({ ref: 'CreateLineRequest' }),
)

export type CreateLineRequest = v.InferOutput<typeof CreateLineRequestSchema>

export const TableCellLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The 0-based column index.'),
        ),
        rowIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The 0-based row index.'),
        ),
      }),
    ),
    v.description('A location of a single table cell within a table.'),
  ),
  v.metadata({ ref: 'TableCellLocation' }),
)

export type TableCellLocation = v.InferOutput<typeof TableCellLocationSchema>

export const RangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The optional zero-based index of the end of the collection. Required for `FIXED_RANGE` ranges.',
          ),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The optional zero-based index of the beginning of the collection. Required for `FIXED_RANGE` and `FROM_START_INDEX` ranges.',
          ),
        ),
        type: v.pipe(
          v.picklist(['RANGE_TYPE_UNSPECIFIED', 'FIXED_RANGE', 'FROM_START_INDEX', 'ALL']),
          v.description('The type of range.'),
        ),
      }),
    ),
    v.description(
      'Specifies a contiguous range of an indexed collection, such as characters in text.',
    ),
  ),
  v.metadata({ ref: 'Range' }),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const CreateParagraphBulletsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bulletPreset: v.pipe(
          v.picklist([
            'BULLET_DISC_CIRCLE_SQUARE',
            'BULLET_DIAMONDX_ARROW3D_SQUARE',
            'BULLET_CHECKBOX',
            'BULLET_ARROW_DIAMOND_DISC',
            'BULLET_STAR_CIRCLE_SQUARE',
            'BULLET_ARROW3D_CIRCLE_SQUARE',
            'BULLET_LEFTTRIANGLE_DIAMOND_DISC',
            'BULLET_DIAMONDX_HOLLOWDIAMOND_SQUARE',
            'BULLET_DIAMOND_CIRCLE_SQUARE',
            'NUMBERED_DIGIT_ALPHA_ROMAN',
            'NUMBERED_DIGIT_ALPHA_ROMAN_PARENS',
            'NUMBERED_DIGIT_NESTED',
            'NUMBERED_UPPERALPHA_ALPHA_ROMAN',
            'NUMBERED_UPPERROMAN_UPPERALPHA_DIGIT',
            'NUMBERED_ZERODIGIT_ALPHA_ROMAN',
          ]),
          v.description(
            'The kinds of bullet glyphs to be used. Defaults to the `BULLET_DISC_CIRCLE_SQUARE` preset.',
          ),
        ),
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The optional table cell location if the text to be modified is in a table cell. If present, the object_id must refer to a table.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the shape or table containing the text to add bullets to.',
          ),
        ),
        textRange: v.pipe(
          RangeSchema,
          v.description(
            'The range of text to apply the bullet presets to, based on TextElement indexes.',
          ),
        ),
      }),
    ),
    v.description(
      'Creates bullets for all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
    ),
  ),
  v.metadata({ ref: 'CreateParagraphBulletsRequest' }),
)

export type CreateParagraphBulletsRequest = v.InferOutput<
  typeof CreateParagraphBulletsRequestSchema
>

export const CreateShapeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        elementProperties: v.pipe(
          PageElementPropertiesSchema,
          v.description('The element properties for the shape.'),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            'A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
          ),
        ),
        shapeType: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'TEXT_BOX',
            'RECTANGLE',
            'ROUND_RECTANGLE',
            'ELLIPSE',
            'ARC',
            'BENT_ARROW',
            'BENT_UP_ARROW',
            'BEVEL',
            'BLOCK_ARC',
            'BRACE_PAIR',
            'BRACKET_PAIR',
            'CAN',
            'CHEVRON',
            'CHORD',
            'CLOUD',
            'CORNER',
            'CUBE',
            'CURVED_DOWN_ARROW',
            'CURVED_LEFT_ARROW',
            'CURVED_RIGHT_ARROW',
            'CURVED_UP_ARROW',
            'DECAGON',
            'DIAGONAL_STRIPE',
            'DIAMOND',
            'DODECAGON',
            'DONUT',
            'DOUBLE_WAVE',
            'DOWN_ARROW',
            'DOWN_ARROW_CALLOUT',
            'FOLDED_CORNER',
            'FRAME',
            'HALF_FRAME',
            'HEART',
            'HEPTAGON',
            'HEXAGON',
            'HOME_PLATE',
            'HORIZONTAL_SCROLL',
            'IRREGULAR_SEAL_1',
            'IRREGULAR_SEAL_2',
            'LEFT_ARROW',
            'LEFT_ARROW_CALLOUT',
            'LEFT_BRACE',
            'LEFT_BRACKET',
            'LEFT_RIGHT_ARROW',
            'LEFT_RIGHT_ARROW_CALLOUT',
            'LEFT_RIGHT_UP_ARROW',
            'LEFT_UP_ARROW',
            'LIGHTNING_BOLT',
            'MATH_DIVIDE',
            'MATH_EQUAL',
            'MATH_MINUS',
            'MATH_MULTIPLY',
            'MATH_NOT_EQUAL',
            'MATH_PLUS',
            'MOON',
            'NO_SMOKING',
            'NOTCHED_RIGHT_ARROW',
            'OCTAGON',
            'PARALLELOGRAM',
            'PENTAGON',
            'PIE',
            'PLAQUE',
            'PLUS',
            'QUAD_ARROW',
            'QUAD_ARROW_CALLOUT',
            'RIBBON',
            'RIBBON_2',
            'RIGHT_ARROW',
            'RIGHT_ARROW_CALLOUT',
            'RIGHT_BRACE',
            'RIGHT_BRACKET',
            'ROUND_1_RECTANGLE',
            'ROUND_2_DIAGONAL_RECTANGLE',
            'ROUND_2_SAME_RECTANGLE',
            'RIGHT_TRIANGLE',
            'SMILEY_FACE',
            'SNIP_1_RECTANGLE',
            'SNIP_2_DIAGONAL_RECTANGLE',
            'SNIP_2_SAME_RECTANGLE',
            'SNIP_ROUND_RECTANGLE',
            'STAR_10',
            'STAR_12',
            'STAR_16',
            'STAR_24',
            'STAR_32',
            'STAR_4',
            'STAR_5',
            'STAR_6',
            'STAR_7',
            'STAR_8',
            'STRIPED_RIGHT_ARROW',
            'SUN',
            'TRAPEZOID',
            'TRIANGLE',
            'UP_ARROW',
            'UP_ARROW_CALLOUT',
            'UP_DOWN_ARROW',
            'UTURN_ARROW',
            'VERTICAL_SCROLL',
            'WAVE',
            'WEDGE_ELLIPSE_CALLOUT',
            'WEDGE_RECTANGLE_CALLOUT',
            'WEDGE_ROUND_RECTANGLE_CALLOUT',
            'FLOW_CHART_ALTERNATE_PROCESS',
            'FLOW_CHART_COLLATE',
            'FLOW_CHART_CONNECTOR',
            'FLOW_CHART_DECISION',
            'FLOW_CHART_DELAY',
            'FLOW_CHART_DISPLAY',
            'FLOW_CHART_DOCUMENT',
            'FLOW_CHART_EXTRACT',
            'FLOW_CHART_INPUT_OUTPUT',
            'FLOW_CHART_INTERNAL_STORAGE',
            'FLOW_CHART_MAGNETIC_DISK',
            'FLOW_CHART_MAGNETIC_DRUM',
            'FLOW_CHART_MAGNETIC_TAPE',
            'FLOW_CHART_MANUAL_INPUT',
            'FLOW_CHART_MANUAL_OPERATION',
            'FLOW_CHART_MERGE',
            'FLOW_CHART_MULTIDOCUMENT',
            'FLOW_CHART_OFFLINE_STORAGE',
            'FLOW_CHART_OFFPAGE_CONNECTOR',
            'FLOW_CHART_ONLINE_STORAGE',
            'FLOW_CHART_OR',
            'FLOW_CHART_PREDEFINED_PROCESS',
            'FLOW_CHART_PREPARATION',
            'FLOW_CHART_PROCESS',
            'FLOW_CHART_PUNCHED_CARD',
            'FLOW_CHART_PUNCHED_TAPE',
            'FLOW_CHART_SORT',
            'FLOW_CHART_SUMMING_JUNCTION',
            'FLOW_CHART_TERMINATOR',
            'ARROW_EAST',
            'ARROW_NORTH_EAST',
            'ARROW_NORTH',
            'SPEECH',
            'STARBURST',
            'TEARDROP',
            'ELLIPSE_RIBBON',
            'ELLIPSE_RIBBON_2',
            'CLOUD_CALLOUT',
            'CUSTOM',
          ]),
          v.description('The shape type.'),
        ),
      }),
    ),
    v.description('Creates a new shape.'),
  ),
  v.metadata({ ref: 'CreateShapeRequest' }),
)

export type CreateShapeRequest = v.InferOutput<typeof CreateShapeRequestSchema>

export const CreateSheetsChartRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chartId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the specific chart in the Google Sheets spreadsheet.'),
        ),
        elementProperties: v.pipe(
          PageElementPropertiesSchema,
          v.description(
            'The element properties for the chart. When the aspect ratio of the provided size does not match the chart aspect ratio, the chart is scaled and centered with respect to the size in order to maintain aspect ratio. The provided transform is applied after this operation.',
          ),
        ),
        linkingMode: v.pipe(
          v.picklist(['NOT_LINKED_IMAGE', 'LINKED']),
          v.description(
            'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            'A user-supplied object ID. If specified, the ID must be unique among all pages and page elements in the presentation. The ID should start with a word character [a-zA-Z0-9_] and then followed by any number of the following characters [a-zA-Z0-9_-:]. The length of the ID should not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
          ),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description(
            'The ID of the Google Sheets spreadsheet that contains the chart. You might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).',
          ),
        ),
      }),
    ),
    v.description(
      'Creates an embedded Google Sheets chart. NOTE: Chart creation requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, drive.file, or drive OAuth scopes.',
    ),
  ),
  v.metadata({ ref: 'CreateSheetsChartRequest' }),
)

export type CreateSheetsChartRequest = v.InferOutput<typeof CreateSheetsChartRequestSchema>

export const PlaceholderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index of the placeholder. If the same placeholder types are present in the same page, they would have different index values.',
          ),
        ),
        parentObjectId: v.pipe(
          v.string(),
          v.description(
            "The object ID of this shape's parent placeholder. If unset, the parent placeholder shape does not exist, so the shape does not inherit properties from any other shape.",
          ),
        ),
        type: v.pipe(
          v.picklist([
            'NONE',
            'BODY',
            'CHART',
            'CLIP_ART',
            'CENTERED_TITLE',
            'DIAGRAM',
            'DATE_AND_TIME',
            'FOOTER',
            'HEADER',
            'MEDIA',
            'OBJECT',
            'PICTURE',
            'SLIDE_NUMBER',
            'SUBTITLE',
            'TABLE',
            'TITLE',
            'SLIDE_IMAGE',
          ]),
          v.description('The type of the placeholder.'),
        ),
      }),
    ),
    v.description('The placeholder information that uniquely identifies a placeholder shape.'),
  ),
  v.metadata({ ref: 'Placeholder' }),
)

export type Placeholder = v.InferOutput<typeof PlaceholderSchema>

export const LayoutPlaceholderIdMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        layoutPlaceholder: v.pipe(
          PlaceholderSchema,
          v.description(
            'The placeholder on a layout that will be applied to a slide. Only type and index are needed. For example, a predefined `TITLE_AND_BODY` layout may usually have a TITLE placeholder with index 0 and a BODY placeholder with index 0.',
          ),
        ),
        layoutPlaceholderObjectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the placeholder on a layout that will be applied to a slide.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            "A user-supplied object ID for the placeholder identified above that to be created onto a slide. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
          ),
        ),
      }),
    ),
    v.description(
      'The user-specified ID mapping for a placeholder that will be created on a slide from a specified layout.',
    ),
  ),
  v.metadata({ ref: 'LayoutPlaceholderIdMapping' }),
)

export type LayoutPlaceholderIdMapping = v.InferOutput<typeof LayoutPlaceholderIdMappingSchema>

export const LayoutReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        layoutId: v.pipe(
          v.string(),
          v.description('Layout ID: the object ID of one of the layouts in the presentation.'),
        ),
        predefinedLayout: v.pipe(
          v.picklist([
            'PREDEFINED_LAYOUT_UNSPECIFIED',
            'BLANK',
            'CAPTION_ONLY',
            'TITLE',
            'TITLE_AND_BODY',
            'TITLE_AND_TWO_COLUMNS',
            'TITLE_ONLY',
            'SECTION_HEADER',
            'SECTION_TITLE_AND_DESCRIPTION',
            'ONE_COLUMN_TEXT',
            'MAIN_POINT',
            'BIG_NUMBER',
          ]),
          v.description('Predefined layout.'),
        ),
      }),
    ),
    v.description(
      'Slide layout reference. This may reference either: - A predefined layout - One of the layouts in the presentation.',
    ),
  ),
  v.metadata({ ref: 'LayoutReference' }),
)

export type LayoutReference = v.InferOutput<typeof LayoutReferenceSchema>

export const CreateSlideRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        insertionIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The optional zero-based index indicating where to insert the slides. If you don't specify an index, the slide is created at the end.",
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The ID length must be between 5 and 50 characters, inclusive. If you don't specify an ID, a unique one is generated.",
          ),
        ),
        placeholderIdMappings: v.pipe(
          v.array(LayoutPlaceholderIdMappingSchema),
          v.description(
            'An optional list of object ID mappings from the placeholder(s) on the layout to the placeholders that are created on the slide from the specified layout. Can only be used when `slide_layout_reference` is specified.',
          ),
        ),
        slideLayoutReference: v.pipe(
          LayoutReferenceSchema,
          v.description(
            "Layout reference of the slide to be inserted, based on the *current master*, which is one of the following: - The master of the previous slide index. - The master of the first slide, if the insertion_index is zero. - The first master in the presentation, if there are no slides. If the LayoutReference is not found in the current master, a 400 bad request error is returned. If you don't specify a layout reference, the slide uses the predefined `BLANK` layout.",
          ),
        ),
      }),
    ),
    v.description('Creates a slide.'),
  ),
  v.metadata({ ref: 'CreateSlideRequest' }),
)

export type CreateSlideRequest = v.InferOutput<typeof CreateSlideRequestSchema>

export const CreateTableRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columns: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of columns in the table.'),
        ),
        elementProperties: v.pipe(
          PageElementPropertiesSchema,
          v.description(
            'The element properties for the table. The table will be created at the provided size, subject to a minimum size. If no size is provided, the table will be automatically sized. Table transforms must have a scale of 1 and no shear components. If no transform is provided, the table will be centered on the page.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
          ),
        ),
        rows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of rows in the table.'),
        ),
      }),
    ),
    v.description('Creates a new table.'),
  ),
  v.metadata({ ref: 'CreateTableRequest' }),
)

export type CreateTableRequest = v.InferOutput<typeof CreateTableRequestSchema>

export const CreateVideoRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        elementProperties: v.pipe(
          PageElementPropertiesSchema,
          v.description(
            "The element properties for the video. The PageElementProperties.size property is optional. If you don't specify a size, a default size is chosen by the server. The PageElementProperties.transform property is optional. The transform must not have shear components. If you don't specify a transform, the video will be placed at the top left corner of the page.",
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            "The video source's unique identifier for this video. e.g. For YouTube video https://www.youtube.com/watch?v=7U3axjORYZ0, the ID is 7U3axjORYZ0. For a Google Drive video https://drive.google.com/file/d/1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q the ID is 1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q. To access a Google Drive video file, you might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).",
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
          ),
        ),
        source: v.pipe(
          v.picklist(['SOURCE_UNSPECIFIED', 'YOUTUBE', 'DRIVE']),
          v.description('The video source.'),
        ),
      }),
    ),
    v.description(
      'Creates a video. NOTE: Creating a video from Google Drive requires that the requesting app have at least one of the drive, drive.readonly, or drive.file OAuth scopes.',
    ),
  ),
  v.metadata({ ref: 'CreateVideoRequest' }),
)

export type CreateVideoRequest = v.InferOutput<typeof CreateVideoRequestSchema>

export const DeleteObjectRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the page or page element to delete. If after a delete operation a group contains only 1 or no page elements, the group is also deleted. If a placeholder is deleted on a layout, any empty inheriting placeholders are also deleted.',
          ),
        ),
      }),
    ),
    v.description('Deletes an object, either pages or page elements, from the presentation.'),
  ),
  v.metadata({ ref: 'DeleteObjectRequest' }),
)

export type DeleteObjectRequest = v.InferOutput<typeof DeleteObjectRequestSchema>

export const DeleteParagraphBulletsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The optional table cell location if the text to be modified is in a table cell. If present, the object_id must refer to a table.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the shape or table containing the text to delete bullets from.',
          ),
        ),
        textRange: v.pipe(
          RangeSchema,
          v.description('The range of text to delete bullets from, based on TextElement indexes.'),
        ),
      }),
    ),
    v.description(
      'Deletes bullets from all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
    ),
  ),
  v.metadata({ ref: 'DeleteParagraphBulletsRequest' }),
)

export type DeleteParagraphBulletsRequest = v.InferOutput<
  typeof DeleteParagraphBulletsRequestSchema
>

export const DeleteTableColumnRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The reference table cell location from which a column will be deleted. The column this cell spans will be deleted. If this is a merged cell, multiple columns will be deleted. If no columns remain in the table after this deletion, the whole table is deleted.',
          ),
        ),
        tableObjectId: v.pipe(v.string(), v.description('The table to delete columns from.')),
      }),
    ),
    v.description('Deletes a column from a table.'),
  ),
  v.metadata({ ref: 'DeleteTableColumnRequest' }),
)

export type DeleteTableColumnRequest = v.InferOutput<typeof DeleteTableColumnRequestSchema>

export const DeleteTableRowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The reference table cell location from which a row will be deleted. The row this cell spans will be deleted. If this is a merged cell, multiple rows will be deleted. If no rows remain in the table after this deletion, the whole table is deleted.',
          ),
        ),
        tableObjectId: v.pipe(v.string(), v.description('The table to delete rows from.')),
      }),
    ),
    v.description('Deletes a row from a table.'),
  ),
  v.metadata({ ref: 'DeleteTableRowRequest' }),
)

export type DeleteTableRowRequest = v.InferOutput<typeof DeleteTableRowRequestSchema>

export const DeleteTextRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The optional table cell location if the text is to be deleted from a table cell. If present, the object_id must refer to a table.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the shape or table from which the text will be deleted.'),
        ),
        textRange: v.pipe(
          RangeSchema,
          v.description(
            'The range of text to delete, based on TextElement indexes. There is always an implicit newline character at the end of a shape\'s or table cell\'s text that cannot be deleted. `Range.Type.ALL` will use the correct bounds, but care must be taken when specifying explicit bounds for range types `FROM_START_INDEX` and `FIXED_RANGE`. For example, if the text is "ABC", followed by an implicit newline, then the maximum value is 2 for `text_range.start_index` and 3 for `text_range.end_index`. Deleting text that crosses a paragraph boundary may result in changes to paragraph styles and lists as the two paragraphs are merged. Ranges that include only one code unit of a surrogate pair are expanded to include both code units.',
          ),
        ),
      }),
    ),
    v.description('Deletes text from a shape or a table cell.'),
  ),
  v.metadata({ ref: 'DeleteTextRequest' }),
)

export type DeleteTextRequest = v.InferOutput<typeof DeleteTextRequestSchema>

export const DuplicateObjectRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The ID of the object to duplicate.')),
        objectIds: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "The object being duplicated may contain other objects, for example when duplicating a slide or a group page element. This map defines how the IDs of duplicated objects are generated: the keys are the IDs of the original objects and its values are the IDs that will be assigned to the corresponding duplicate object. The ID of the source object's duplicate may be specified in this map as well, using the same value of the `object_id` field as a key and the newly desired ID as the value. All keys must correspond to existing IDs in the presentation. All values must be unique in the presentation and must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the new ID must not be less than 5 or greater than 50. If any IDs of source objects are omitted from the map, a new random ID will be assigned. If the map is empty or unset, all duplicate objects will receive a new random ID.",
          ),
        ),
      }),
    ),
    v.description(
      'Duplicates a slide or page element. When duplicating a slide, the duplicate slide will be created immediately following the specified slide. When duplicating a page element, the duplicate will be placed on the same page at the same position as the original.',
    ),
  ),
  v.metadata({ ref: 'DuplicateObjectRequest' }),
)

export type DuplicateObjectRequest = v.InferOutput<typeof DuplicateObjectRequestSchema>

export const GroupObjectsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        childrenObjectIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The object IDs of the objects to group. Only page elements can be grouped. There should be at least two page elements on the same page that are not already in another group. Some page elements, such as videos, tables and placeholders cannot be grouped.',
          ),
        ),
        groupObjectId: v.pipe(
          v.string(),
          v.description(
            "A user-supplied object ID for the group to be created. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
          ),
        ),
      }),
    ),
    v.description(
      'Groups objects to create an object group. For example, groups PageElements to create a Group on the same page as all the children.',
    ),
  ),
  v.metadata({ ref: 'GroupObjectsRequest' }),
)

export type GroupObjectsRequest = v.InferOutput<typeof GroupObjectsRequestSchema>

export const InsertTableColumnsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The reference table cell location from which columns will be inserted. A new column will be inserted to the left (or right) of the column where the reference cell is. If the reference cell is a merged cell, a new column will be inserted to the left (or right) of the merged cell.',
          ),
        ),
        insertRight: v.pipe(
          v.boolean(),
          v.description(
            'Whether to insert new columns to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
          ),
        ),
        number: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of columns to be inserted. Maximum 20 per request.'),
        ),
        tableObjectId: v.pipe(v.string(), v.description('The table to insert columns into.')),
      }),
    ),
    v.description(
      'Inserts columns into a table. Other columns in the table will be resized to fit the new column.',
    ),
  ),
  v.metadata({ ref: 'InsertTableColumnsRequest' }),
)

export type InsertTableColumnsRequest = v.InferOutput<typeof InsertTableColumnsRequestSchema>

export const InsertTableRowsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The reference table cell location from which rows will be inserted. A new row will be inserted above (or below) the row where the reference cell is. If the reference cell is a merged cell, a new row will be inserted above (or below) the merged cell.',
          ),
        ),
        insertBelow: v.pipe(
          v.boolean(),
          v.description(
            'Whether to insert new rows below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
          ),
        ),
        number: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of rows to be inserted. Maximum 20 per request.'),
        ),
        tableObjectId: v.pipe(v.string(), v.description('The table to insert rows into.')),
      }),
    ),
    v.description('Inserts rows into a table.'),
  ),
  v.metadata({ ref: 'InsertTableRowsRequest' }),
)

export type InsertTableRowsRequest = v.InferOutput<typeof InsertTableRowsRequestSchema>

export const InsertTextRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The optional table cell location if the text is to be inserted into a table cell. If present, the object_id must refer to a table.',
          ),
        ),
        insertionIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index where the text will be inserted, in Unicode code units, based on TextElement indexes. The index is zero-based and is computed from the start of the string. The index may be adjusted to prevent insertions inside Unicode grapheme clusters. In these cases, the text will be inserted immediately after the grapheme cluster.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the shape or table where the text will be inserted.'),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The text to be inserted. Inserting a newline character will implicitly create a new ParagraphMarker at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text will be added to the TextRun that exists at the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
          ),
        ),
      }),
    ),
    v.description('Inserts text into a shape or a table cell.'),
  ),
  v.metadata({ ref: 'InsertTextRequest' }),
)

export type InsertTextRequest = v.InferOutput<typeof InsertTextRequestSchema>

export const TableRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The column span of the table range.'),
        ),
        location: v.pipe(
          TableCellLocationSchema,
          v.description('The starting location of the table range.'),
        ),
        rowSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The row span of the table range.'),
        ),
      }),
    ),
    v.description(
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with location = (0, 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
    ),
  ),
  v.metadata({ ref: 'TableRange' }),
)

export type TableRange = v.InferOutput<typeof TableRangeSchema>

export const MergeTableCellsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the table.')),
        tableRange: v.pipe(
          TableRangeSchema,
          v.description(
            'The table range specifying which cells of the table to merge. Any text in the cells being merged will be concatenated and stored in the upper-left ("head") cell of the range. If the range is non-rectangular (which can occur in some cases where the range covers cells that are already merged), a 400 bad request error is returned.',
          ),
        ),
      }),
    ),
    v.description('Merges cells in a Table.'),
  ),
  v.metadata({ ref: 'MergeTableCellsRequest' }),
)

export type MergeTableCellsRequest = v.InferOutput<typeof MergeTableCellsRequestSchema>

export const RefreshSheetsChartRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the chart to refresh.')),
      }),
    ),
    v.description(
      'Refreshes an embedded Google Sheets chart by replacing it with the latest version of the chart from Google Sheets. NOTE: Refreshing charts requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
    ),
  ),
  v.metadata({ ref: 'RefreshSheetsChartRequest' }),
)

export type RefreshSheetsChartRequest = v.InferOutput<typeof RefreshSheetsChartRequestSchema>

export const SubstringMatchCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        matchCase: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
          ),
        ),
        text: v.pipe(v.string(), v.description('The text to search for in the shape or table.')),
      }),
    ),
    v.description('A criteria that matches a specific string of text in a shape or table.'),
  ),
  v.metadata({ ref: 'SubstringMatchCriteria' }),
)

export type SubstringMatchCriteria = v.InferOutput<typeof SubstringMatchCriteriaSchema>

export const ReplaceAllShapesWithImageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containsText: v.pipe(
          SubstringMatchCriteriaSchema,
          v.description(
            'If set, this request will replace all of the shapes that contain the given text.',
          ),
        ),
        imageReplaceMethod: v.pipe(
          v.picklist(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_INSIDE', 'CENTER_CROP']),
          v.description(
            'The image replace method. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence. If you do not specify a value for `image_replace_method`, but specify a value for `replace_method`, then the specified `replace_method` value is used. If you do not specify either, then CENTER_INSIDE is used.',
          ),
        ),
        imageUrl: v.pipe(
          v.string(),
          v.description(
            'The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length. The URL itself is saved with the image, and exposed via the Image.source_url field.',
          ),
        ),
        pageObjectIds: v.pipe(
          v.array(v.string()),
          v.description(
            "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
          ),
        ),
        replaceMethod: v.pipe(
          v.picklist(['CENTER_INSIDE', 'CENTER_CROP']),
          v.description(
            'The replace method. *Deprecated*: use `image_replace_method` instead. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    v.description(
      'Replaces all shapes that match the given criteria with the provided image. The images replacing the shapes are rectangular after being inserted into the presentation and do not take on the forms of the shapes.',
    ),
  ),
  v.metadata({ ref: 'ReplaceAllShapesWithImageRequest' }),
)

export type ReplaceAllShapesWithImageRequest = v.InferOutput<
  typeof ReplaceAllShapesWithImageRequestSchema
>

export const ReplaceAllShapesWithSheetsChartRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chartId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the specific chart in the Google Sheets spreadsheet.'),
        ),
        containsText: v.pipe(
          SubstringMatchCriteriaSchema,
          v.description(
            'The criteria that the shapes must match in order to be replaced. The request will replace all of the shapes that contain the given text.',
          ),
        ),
        linkingMode: v.pipe(
          v.picklist(['NOT_LINKED_IMAGE', 'LINKED']),
          v.description(
            'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
          ),
        ),
        pageObjectIds: v.pipe(
          v.array(v.string()),
          v.description(
            "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
          ),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The ID of the Google Sheets spreadsheet that contains the chart.'),
        ),
      }),
    ),
    v.description(
      'Replaces all shapes that match the given criteria with the provided Google Sheets chart. The chart will be scaled and centered to fit within the bounds of the original shape. NOTE: Replacing shapes with a chart requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
    ),
  ),
  v.metadata({ ref: 'ReplaceAllShapesWithSheetsChartRequest' }),
)

export type ReplaceAllShapesWithSheetsChartRequest = v.InferOutput<
  typeof ReplaceAllShapesWithSheetsChartRequestSchema
>

export const ReplaceAllTextRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containsText: v.pipe(
          SubstringMatchCriteriaSchema,
          v.description('Finds text in a shape matching this substring.'),
        ),
        pageObjectIds: v.pipe(
          v.array(v.string()),
          v.description(
            "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes master, or if a page with that object ID doesn't exist in the presentation.",
          ),
        ),
        replaceText: v.pipe(
          v.string(),
          v.description('The text that will replace the matched text.'),
        ),
      }),
    ),
    v.description('Replaces all instances of text matching a criteria with replace text.'),
  ),
  v.metadata({ ref: 'ReplaceAllTextRequest' }),
)

export type ReplaceAllTextRequest = v.InferOutput<typeof ReplaceAllTextRequestSchema>

export const ReplaceImageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageObjectId: v.pipe(
          v.string(),
          v.description(
            'The ID of the existing image that will be replaced. The ID can be retrieved from the response of a get request.',
          ),
        ),
        imageReplaceMethod: v.pipe(
          v.picklist(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_INSIDE', 'CENTER_CROP']),
          v.description('The replacement method.'),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URL can't surpass 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
          ),
        ),
      }),
    ),
    v.description(
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image.',
    ),
  ),
  v.metadata({ ref: 'ReplaceImageRequest' }),
)

export type ReplaceImageRequest = v.InferOutput<typeof ReplaceImageRequestSchema>

export const RerouteLineRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the line to reroute. Only a line with a category indicating it is a "connector" can be rerouted. The start and end connections of the line must be on different page elements.',
          ),
        ),
      }),
    ),
    v.description(
      "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
    ),
  ),
  v.metadata({ ref: 'RerouteLineRequest' }),
)

export type RerouteLineRequest = v.InferOutput<typeof RerouteLineRequestSchema>

export const UngroupObjectsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The object IDs of the objects to ungroup. Only groups that are not inside other groups can be ungrouped. All the groups should be on the same page. The group itself is deleted. The visual sizes and positions of all the children are preserved.',
          ),
        ),
      }),
    ),
    v.description('Ungroups objects, such as groups.'),
  ),
  v.metadata({ ref: 'UngroupObjectsRequest' }),
)

export type UngroupObjectsRequest = v.InferOutput<typeof UngroupObjectsRequestSchema>

export const UnmergeTableCellsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the table.')),
        tableRange: v.pipe(
          TableRangeSchema,
          v.description(
            'The table range specifying which cells of the table to unmerge. All merged cells in this range will be unmerged, and cells that are already unmerged will not be affected. If the range has no merged cells, the request will do nothing. If there is text in any of the merged cells, the text will remain in the upper-left ("head") cell of the resulting block of unmerged cells.',
          ),
        ),
      }),
    ),
    v.description('Unmerges cells in a Table.'),
  ),
  v.metadata({ ref: 'UnmergeTableCellsRequest' }),
)

export type UnmergeTableCellsRequest = v.InferOutput<typeof UnmergeTableCellsRequestSchema>

export const CropPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The rotation angle of the crop window around its center, in radians. Rotation angle is applied after the offset.',
          ),
        ),
        bottomOffset: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The offset specifies the bottom edge of the crop rectangle that is located above the original bounding rectangle bottom edge, relative to the object's original height.",
          ),
        ),
        leftOffset: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The offset specifies the left edge of the crop rectangle that is located to the right of the original bounding rectangle left edge, relative to the object's original width.",
          ),
        ),
        rightOffset: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The offset specifies the right edge of the crop rectangle that is located to the left of the original bounding rectangle right edge, relative to the object's original width.",
          ),
        ),
        topOffset: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The offset specifies the top edge of the crop rectangle that is located below the original bounding rectangle top edge, relative to the object's original height.",
          ),
        ),
      }),
    ),
    v.description(
      "The crop properties of an object enclosed in a container. For example, an Image. The crop properties is represented by the offsets of four edges which define a crop rectangle. The offsets are measured in percentage from the corresponding edges of the object's original bounding rectangle towards inside, relative to the object's original dimensions. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the object's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the object's original bounding rectangle. - If the left edge of the crop rectangle is on the right side of its right edge, the object will be flipped horizontally. - If the top edge of the crop rectangle is below its bottom edge, the object will be flipped vertically. - If all offsets and rotation angle is 0, the object is not cropped. After cropping, the content in the crop rectangle will be stretched to fit its container.",
    ),
  ),
  v.metadata({ ref: 'CropProperties' }),
)

export type CropProperties = v.InferOutput<typeof CropPropertiesSchema>

export const SolidFillSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of this `color` that should be applied to the pixel. That is, the final pixel color is defined by the equation: pixel color = alpha * (color) + (1.0 - alpha) * (background color) This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color.',
          ),
        ),
        color: v.pipe(OpaqueColorSchema, v.description('The color value of the solid fill.')),
      }),
    ),
    v.description(
      'A solid color fill. The page or page element is filled entirely with the specified color value. If any field is unset, its value may be inherited from a parent placeholder if it exists.',
    ),
  ),
  v.metadata({ ref: 'SolidFill' }),
)

export type SolidFill = v.InferOutput<typeof SolidFillSchema>

export const OutlineFillSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ solidFill: v.pipe(SolidFillSchema, v.description('Solid color fill.')) })),
    v.description('The fill of the outline.'),
  ),
  v.metadata({ ref: 'OutlineFill' }),
)

export type OutlineFill = v.InferOutput<typeof OutlineFillSchema>

export const OutlineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dashStyle: v.pipe(
          v.picklist([
            'DASH_STYLE_UNSPECIFIED',
            'SOLID',
            'DOT',
            'DASH',
            'DASH_DOT',
            'LONG_DASH',
            'LONG_DASH_DOT',
          ]),
          v.description('The dash style of the outline.'),
        ),
        outlineFill: v.pipe(OutlineFillSchema, v.description('The fill of the outline.')),
        propertyState: v.pipe(
          v.picklist(['RENDERED', 'NOT_RENDERED', 'INHERIT']),
          v.description(
            'The outline property state. Updating the outline on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no outline on a page element, set this field to `NOT_RENDERED`. In this case, any other outline fields set in the same request will be ignored.',
          ),
        ),
        weight: v.pipe(DimensionSchema, v.description('The thickness of the outline.')),
      }),
    ),
    v.description(
      'The outline of a PageElement. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
    ),
  ),
  v.metadata({ ref: 'Outline' }),
)

export type Outline = v.InferOutput<typeof OutlineSchema>

export const ColorStopSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The alpha value of this color in the gradient band. Defaults to 1.0, fully opaque.',
          ),
        ),
        color: v.pipe(OpaqueColorSchema, v.description('The color of the gradient stop.')),
        position: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The relative position of the color stop in the gradient band measured in percentage. The value should be in the interval [0.0, 1.0].',
          ),
        ),
      }),
    ),
    v.description('A color and position in a gradient band.'),
  ),
  v.metadata({ ref: 'ColorStop' }),
)

export type ColorStop = v.InferOutput<typeof ColorStopSchema>

export const RecolorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.picklist([
            'NONE',
            'LIGHT1',
            'LIGHT2',
            'LIGHT3',
            'LIGHT4',
            'LIGHT5',
            'LIGHT6',
            'LIGHT7',
            'LIGHT8',
            'LIGHT9',
            'LIGHT10',
            'DARK1',
            'DARK2',
            'DARK3',
            'DARK4',
            'DARK5',
            'DARK6',
            'DARK7',
            'DARK8',
            'DARK9',
            'DARK10',
            'GRAYSCALE',
            'NEGATIVE',
            'SEPIA',
            'CUSTOM',
          ]),
          v.description(
            "The name of the recolor effect. The name is determined from the `recolor_stops` by matching the gradient against the colors in the page's current color scheme. This property is read-only.",
          ),
        ),
        recolorStops: v.pipe(
          v.array(ColorStopSchema),
          v.description(
            'The recolor effect is represented by a gradient, which is a list of color stops. The colors in the gradient will replace the corresponding colors at the same position in the color palette and apply to the image. This property is read-only.',
          ),
        ),
      }),
    ),
    v.description('A recolor effect applied on an image.'),
  ),
  v.metadata({ ref: 'Recolor' }),
)

export type Recolor = v.InferOutput<typeof RecolorSchema>

export const ShadowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alignment: v.pipe(
          v.picklist([
            'RECTANGLE_POSITION_UNSPECIFIED',
            'TOP_LEFT',
            'TOP_CENTER',
            'TOP_RIGHT',
            'LEFT_CENTER',
            'CENTER',
            'RIGHT_CENTER',
            'BOTTOM_LEFT',
            'BOTTOM_CENTER',
            'BOTTOM_RIGHT',
          ]),
          v.description(
            'The alignment point of the shadow, that sets the origin for translate, scale and skew of the shadow. This property is read-only.',
          ),
        ),
        alpha: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description("The alpha of the shadow's color, from 0.0 to 1.0."),
        ),
        blurRadius: v.pipe(
          DimensionSchema,
          v.description(
            'The radius of the shadow blur. The larger the radius, the more diffuse the shadow becomes.',
          ),
        ),
        color: v.pipe(OpaqueColorSchema, v.description('The shadow color value.')),
        propertyState: v.pipe(
          v.picklist(['RENDERED', 'NOT_RENDERED', 'INHERIT']),
          v.description(
            'The shadow property state. Updating the shadow on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no shadow on a page element, set this field to `NOT_RENDERED`. In this case, any other shadow fields set in the same request will be ignored.',
          ),
        ),
        rotateWithShape: v.pipe(
          v.boolean(),
          v.description(
            'Whether the shadow should rotate with the shape. This property is read-only.',
          ),
        ),
        transform: v.pipe(
          AffineTransformSchema,
          v.description(
            'Transform that encodes the translate, scale, and skew of the shadow, relative to the alignment position.',
          ),
        ),
        type: v.pipe(
          v.picklist(['SHADOW_TYPE_UNSPECIFIED', 'OUTER']),
          v.description('The type of the shadow. This property is read-only.'),
        ),
      }),
    ),
    v.description(
      'The shadow properties of a page element. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
    ),
  ),
  v.metadata({ ref: 'Shadow' }),
)

export type Shadow = v.InferOutput<typeof ShadowSchema>

export const ImagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        brightness: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
          ),
        ),
        contrast: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
          ),
        ),
        cropProperties: v.pipe(
          CropPropertiesSchema,
          v.description(
            'The crop properties of the image. If not set, the image is not cropped. This property is read-only.',
          ),
        ),
        link: v.pipe(
          LinkSchema,
          v.description('The hyperlink destination of the image. If unset, there is no link.'),
        ),
        outline: v.pipe(
          OutlineSchema,
          v.description('The outline of the image. If not set, the image has no outline.'),
        ),
        recolor: v.pipe(
          RecolorSchema,
          v.description(
            'The recolor effect of the image. If not set, the image is not recolored. This property is read-only.',
          ),
        ),
        shadow: v.pipe(
          ShadowSchema,
          v.description(
            'The shadow of the image. If not set, the image has no shadow. This property is read-only.',
          ),
        ),
        transparency: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means completely transparent. This property is read-only.',
          ),
        ),
      }),
    ),
    v.description('The properties of the Image.'),
  ),
  v.metadata({ ref: 'ImageProperties' }),
)

export type ImageProperties = v.InferOutput<typeof ImagePropertiesSchema>

export const UpdateImagePropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `imageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the image outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        imageProperties: v.pipe(
          ImagePropertiesSchema,
          v.description('The image properties to update.'),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the image the updates are applied to.'),
        ),
      }),
    ),
    v.description('Update the properties of an Image.'),
  ),
  v.metadata({ ref: 'UpdateImagePropertiesRequest' }),
)

export type UpdateImagePropertiesRequest = v.InferOutput<typeof UpdateImagePropertiesRequestSchema>

export const UpdateLineCategoryRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lineCategory: v.pipe(
          v.picklist(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED']),
          v.description(
            "The line category to update to. The exact line type is determined based on the category to update to and how it's routed to connect to other page elements.",
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the line the update is applied to. Only a line with a category indicating it is a "connector" can be updated. The line may be rerouted after updating its category.',
          ),
        ),
      }),
    ),
    v.description('Updates the category of a line.'),
  ),
  v.metadata({ ref: 'UpdateLineCategoryRequest' }),
)

export type UpdateLineCategoryRequest = v.InferOutput<typeof UpdateLineCategoryRequestSchema>

export const LineConnectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        connectedObjectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the connected page element. Some page elements, such as groups, tables, and lines do not have connection sites and therefore cannot be connected to a connector line.',
          ),
        ),
        connectionSiteIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index of the connection site on the connected page element. In most cases, it corresponds to the predefined connection site index from the ECMA-376 standard. More information on those connection sites can be found in the description of the "cnx" attribute in section 20.1.9.9 and Annex H. "Predefined DrawingML Shape and Text Geometries" of "Office Open XML File Formats-Fundamentals and Markup Language Reference", part 1 of [ECMA-376 5th edition] (http://www.ecma-international.org/publications/standards/Ecma-376.htm). The position of each connection site can also be viewed from Slides editor.',
          ),
        ),
      }),
    ),
    v.description('The properties for one end of a Line connection.'),
  ),
  v.metadata({ ref: 'LineConnection' }),
)

export type LineConnection = v.InferOutput<typeof LineConnectionSchema>

export const LineFillSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ solidFill: v.pipe(SolidFillSchema, v.description('Solid color fill.')) })),
    v.description('The fill of the line.'),
  ),
  v.metadata({ ref: 'LineFill' }),
)

export type LineFill = v.InferOutput<typeof LineFillSchema>

export const LinePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dashStyle: v.pipe(
          v.picklist([
            'DASH_STYLE_UNSPECIFIED',
            'SOLID',
            'DOT',
            'DASH',
            'DASH_DOT',
            'LONG_DASH',
            'LONG_DASH_DOT',
          ]),
          v.description('The dash style of the line.'),
        ),
        endArrow: v.pipe(
          v.picklist([
            'ARROW_STYLE_UNSPECIFIED',
            'NONE',
            'STEALTH_ARROW',
            'FILL_ARROW',
            'FILL_CIRCLE',
            'FILL_SQUARE',
            'FILL_DIAMOND',
            'OPEN_ARROW',
            'OPEN_CIRCLE',
            'OPEN_SQUARE',
            'OPEN_DIAMOND',
          ]),
          v.description('The style of the arrow at the end of the line.'),
        ),
        endConnection: v.pipe(
          LineConnectionSchema,
          v.description(
            'The connection at the end of the line. If unset, there is no connection. Only lines with a Type indicating it is a "connector" can have an `end_connection`.',
          ),
        ),
        lineFill: v.pipe(
          LineFillSchema,
          v.description(
            'The fill of the line. The default line fill matches the defaults for new lines created in the Slides editor.',
          ),
        ),
        link: v.pipe(
          LinkSchema,
          v.description('The hyperlink destination of the line. If unset, there is no link.'),
        ),
        startArrow: v.pipe(
          v.picklist([
            'ARROW_STYLE_UNSPECIFIED',
            'NONE',
            'STEALTH_ARROW',
            'FILL_ARROW',
            'FILL_CIRCLE',
            'FILL_SQUARE',
            'FILL_DIAMOND',
            'OPEN_ARROW',
            'OPEN_CIRCLE',
            'OPEN_SQUARE',
            'OPEN_DIAMOND',
          ]),
          v.description('The style of the arrow at the beginning of the line.'),
        ),
        startConnection: v.pipe(
          LineConnectionSchema,
          v.description(
            'The connection at the beginning of the line. If unset, there is no connection. Only lines with a Type indicating it is a "connector" can have a `start_connection`.',
          ),
        ),
        weight: v.pipe(DimensionSchema, v.description('The thickness of the line.')),
      }),
    ),
    v.description(
      'The properties of the Line. When unset, these fields default to values that match the appearance of new lines created in the Slides editor.',
    ),
  ),
  v.metadata({ ref: 'LineProperties' }),
)

export type LineProperties = v.InferOutput<typeof LinePropertiesSchema>

export const UpdateLinePropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `lineProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the line solid fill color, set `fields` to `"lineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        lineProperties: v.pipe(
          LinePropertiesSchema,
          v.description('The line properties to update.'),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the line the update is applied to.'),
        ),
      }),
    ),
    v.description('Updates the properties of a Line.'),
  ),
  v.metadata({ ref: 'UpdateLinePropertiesRequest' }),
)

export type UpdateLinePropertiesRequest = v.InferOutput<typeof UpdateLinePropertiesRequestSchema>

export const UpdatePageElementAltTextRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'The updated alt text description of the page element. If unset the existing value will be maintained. The description is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the page element the updates are applied to.'),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'The updated alt text title of the page element. If unset the existing value will be maintained. The title is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
          ),
        ),
      }),
    ),
    v.description('Updates the alt text title and/or description of a page element.'),
  ),
  v.metadata({ ref: 'UpdatePageElementAltTextRequest' }),
)

export type UpdatePageElementAltTextRequest = v.InferOutput<
  typeof UpdatePageElementAltTextRequestSchema
>

export const UpdatePageElementTransformRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applyMode: v.pipe(
          v.picklist(['APPLY_MODE_UNSPECIFIED', 'RELATIVE', 'ABSOLUTE']),
          v.description('The apply mode of the transform update.'),
        ),
        objectId: v.pipe(v.string(), v.description('The object ID of the page element to update.')),
        transform: v.pipe(
          AffineTransformSchema,
          v.description('The input transform matrix used to update the page element.'),
        ),
      }),
    ),
    v.description(
      'Updates the transform of a page element. Updating the transform of a group will change the absolute transform of the page elements in that group, which can change their visual appearance. See the documentation for PageElement.transform for more details.',
    ),
  ),
  v.metadata({ ref: 'UpdatePageElementTransformRequest' }),
)

export type UpdatePageElementTransformRequest = v.InferOutput<
  typeof UpdatePageElementTransformRequestSchema
>

export const UpdatePageElementsZOrderRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operation: v.pipe(
          v.picklist([
            'Z_ORDER_OPERATION_UNSPECIFIED',
            'BRING_TO_FRONT',
            'BRING_FORWARD',
            'SEND_BACKWARD',
            'SEND_TO_BACK',
          ]),
          v.description(
            'The Z-order operation to apply on the page elements. When applying the operation on multiple page elements, the relative Z-orders within these page elements before the operation is maintained.',
          ),
        ),
        pageElementObjectIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The object IDs of the page elements to update. All the page elements must be on the same page and must not be grouped.',
          ),
        ),
      }),
    ),
    v.description(
      'Updates the Z-order of page elements. Z-order is an ordering of the elements on the page from back to front. The page element in the front may cover the elements that are behind it.',
    ),
  ),
  v.metadata({ ref: 'UpdatePageElementsZOrderRequest' }),
)

export type UpdatePageElementsZOrderRequest = v.InferOutput<
  typeof UpdatePageElementsZOrderRequestSchema
>

export const ThemeColorPairSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          RgbColorSchema,
          v.description('The concrete color corresponding to the theme color type above.'),
        ),
        type: v.pipe(
          v.picklist([
            'THEME_COLOR_TYPE_UNSPECIFIED',
            'DARK1',
            'LIGHT1',
            'DARK2',
            'LIGHT2',
            'ACCENT1',
            'ACCENT2',
            'ACCENT3',
            'ACCENT4',
            'ACCENT5',
            'ACCENT6',
            'HYPERLINK',
            'FOLLOWED_HYPERLINK',
            'TEXT1',
            'BACKGROUND1',
            'TEXT2',
            'BACKGROUND2',
          ]),
          v.description('The type of the theme color.'),
        ),
      }),
    ),
    v.description('A pair mapping a theme color type to the concrete color it represents.'),
  ),
  v.metadata({ ref: 'ThemeColorPair' }),
)

export type ThemeColorPair = v.InferOutput<typeof ThemeColorPairSchema>

export const ColorSchemeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colors: v.pipe(
          v.array(ThemeColorPairSchema),
          v.description('The ThemeColorType and corresponding concrete color pairs.'),
        ),
      }),
    ),
    v.description('The palette of predefined colors for a page.'),
  ),
  v.metadata({ ref: 'ColorScheme' }),
)

export type ColorScheme = v.InferOutput<typeof ColorSchemeSchema>

export const StretchedPictureFillSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentUrl: v.pipe(
          v.string(),
          v.description(
            "Reading the content_url: An URL to a picture with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the picture as the original requester. Access to the picture may be lost if the presentation's sharing settings change. Writing the content_url: The picture is fetched once at insertion time and a copy is stored for display inside the presentation. Pictures must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length.",
          ),
        ),
        size: v.pipe(
          SizeSchema,
          v.description('The original size of the picture fill. This field is read-only.'),
        ),
      }),
    ),
    v.description(
      'The stretched picture fill. The page or page element is filled entirely with the specified picture. The picture is stretched to fit its container.',
    ),
  ),
  v.metadata({ ref: 'StretchedPictureFill' }),
)

export type StretchedPictureFill = v.InferOutput<typeof StretchedPictureFillSchema>

export const PageBackgroundFillSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        propertyState: v.pipe(
          v.picklist(['RENDERED', 'NOT_RENDERED', 'INHERIT']),
          v.description(
            'The background fill property state. Updating the fill on a page will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a page, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
          ),
        ),
        solidFill: v.pipe(SolidFillSchema, v.description('Solid color fill.')),
        stretchedPictureFill: v.pipe(
          StretchedPictureFillSchema,
          v.description('Stretched picture fill.'),
        ),
      }),
    ),
    v.description('The page background fill.'),
  ),
  v.metadata({ ref: 'PageBackgroundFill' }),
)

export type PageBackgroundFill = v.InferOutput<typeof PageBackgroundFillSchema>

export const PagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colorScheme: v.pipe(
          ColorSchemeSchema,
          v.description(
            'The color scheme of the page. If unset, the color scheme is inherited from a parent page. If the page has no parent, the color scheme uses a default Slides color scheme, matching the defaults in the Slides editor. Only the concrete colors of the first 12 ThemeColorTypes are editable. In addition, only the color scheme on `Master` pages can be updated. To update the field, a color scheme containing mappings from all the first 12 ThemeColorTypes to their concrete colors must be provided. Colors for the remaining ThemeColorTypes will be ignored.',
          ),
        ),
        pageBackgroundFill: v.pipe(
          PageBackgroundFillSchema,
          v.description(
            'The background fill of the page. If unset, the background fill is inherited from a parent page if it exists. If the page has no parent, then the background fill defaults to the corresponding fill in the Slides editor.',
          ),
        ),
      }),
    ),
    v.description(
      'The properties of the Page. The page will inherit properties from the parent page. Depending on the page type the hierarchy is defined in either SlideProperties or LayoutProperties.',
    ),
  ),
  v.metadata({ ref: 'PageProperties' }),
)

export type PageProperties = v.InferOutput<typeof PagePropertiesSchema>

export const UpdatePagePropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `pageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the page background solid fill color, set `fields` to `"pageBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the page the update is applied to.'),
        ),
        pageProperties: v.pipe(
          PagePropertiesSchema,
          v.description('The page properties to update.'),
        ),
      }),
    ),
    v.description('Updates the properties of a Page.'),
  ),
  v.metadata({ ref: 'UpdatePagePropertiesRequest' }),
)

export type UpdatePagePropertiesRequest = v.InferOutput<typeof UpdatePagePropertiesRequestSchema>

export const ParagraphStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alignment: v.pipe(
          v.picklist(['ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END', 'JUSTIFIED']),
          v.description('The text alignment for this paragraph.'),
        ),
        direction: v.pipe(
          v.picklist(['TEXT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT']),
          v.description(
            'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since text direction is not inherited.',
          ),
        ),
        indentEnd: v.pipe(
          DimensionSchema,
          v.description(
            'The amount indentation for the paragraph on the side that corresponds to the end of the text, based on the current text direction. If unset, the value is inherited from the parent.',
          ),
        ),
        indentFirstLine: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of indentation for the start of the first line of the paragraph. If unset, the value is inherited from the parent.',
          ),
        ),
        indentStart: v.pipe(
          DimensionSchema,
          v.description(
            'The amount indentation for the paragraph on the side that corresponds to the start of the text, based on the current text direction. If unset, the value is inherited from the parent.',
          ),
        ),
        lineSpacing: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
          ),
        ),
        spaceAbove: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of extra space above the paragraph. If unset, the value is inherited from the parent.',
          ),
        ),
        spaceBelow: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of extra space below the paragraph. If unset, the value is inherited from the parent.',
          ),
        ),
        spacingMode: v.pipe(
          v.picklist(['SPACING_MODE_UNSPECIFIED', 'NEVER_COLLAPSE', 'COLLAPSE_LISTS']),
          v.description('The spacing mode for the paragraph.'),
        ),
      }),
    ),
    v.description(
      'Styles that apply to a whole paragraph. If this text is contained in a shape with a parent placeholder, then these paragraph styles may be inherited from the parent. Which paragraph styles are inherited depend on the nesting level of lists: * A paragraph not in a list will inherit its paragraph style from the paragraph at the 0 nesting level of the list inside the parent placeholder. * A paragraph in a list will inherit its paragraph style from the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited paragraph styles are represented as unset fields in this message.',
    ),
  ),
  v.metadata({ ref: 'ParagraphStyle' }),
)

export type ParagraphStyle = v.InferOutput<typeof ParagraphStyleSchema>

export const UpdateParagraphStyleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The location of the cell in the table containing the paragraph(s) to style. If `object_id` refers to a table, `cell_location` must have a value. Otherwise, it must not.',
          ),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph alignment, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the shape or table with the text to be styled.'),
        ),
        style: v.pipe(ParagraphStyleSchema, v.description("The paragraph's style.")),
        textRange: v.pipe(
          RangeSchema,
          v.description('The range of text containing the paragraph(s) to style.'),
        ),
      }),
    ),
    v.description(
      'Updates the styling for all of the paragraphs within a Shape or Table that overlap with the given text index range.',
    ),
  ),
  v.metadata({ ref: 'UpdateParagraphStyleRequest' }),
)

export type UpdateParagraphStyleRequest = v.InferOutput<typeof UpdateParagraphStyleRequestSchema>

export const ShapeBackgroundFillSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        propertyState: v.pipe(
          v.picklist(['RENDERED', 'NOT_RENDERED', 'INHERIT']),
          v.description(
            'The background fill property state. Updating the fill on a shape will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a shape, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
          ),
        ),
        solidFill: v.pipe(SolidFillSchema, v.description('Solid color fill.')),
      }),
    ),
    v.description('The shape background fill.'),
  ),
  v.metadata({ ref: 'ShapeBackgroundFill' }),
)

export type ShapeBackgroundFill = v.InferOutput<typeof ShapeBackgroundFillSchema>

export const ShapePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autofit: v.pipe(
          AutofitSchema,
          v.description(
            'The autofit properties of the shape. This property is only set for shapes that allow text.',
          ),
        ),
        contentAlignment: v.pipe(
          v.picklist([
            'CONTENT_ALIGNMENT_UNSPECIFIED',
            'CONTENT_ALIGNMENT_UNSUPPORTED',
            'TOP',
            'MIDDLE',
            'BOTTOM',
          ]),
          v.description(
            'The alignment of the content in the shape. If unspecified, the alignment is inherited from a parent placeholder if it exists. If the shape has no parent, the default alignment matches the alignment for new shapes created in the Slides editor.',
          ),
        ),
        link: v.pipe(
          LinkSchema,
          v.description(
            'The hyperlink destination of the shape. If unset, there is no link. Links are not inherited from parent placeholders.',
          ),
        ),
        outline: v.pipe(
          OutlineSchema,
          v.description(
            'The outline of the shape. If unset, the outline is inherited from a parent placeholder if it exists. If the shape has no parent, then the default outline depends on the shape type, matching the defaults for new shapes created in the Slides editor.',
          ),
        ),
        shadow: v.pipe(
          ShadowSchema,
          v.description(
            'The shadow properties of the shape. If unset, the shadow is inherited from a parent placeholder if it exists. If the shape has no parent, then the default shadow matches the defaults for new shapes created in the Slides editor. This property is read-only.',
          ),
        ),
        shapeBackgroundFill: v.pipe(
          ShapeBackgroundFillSchema,
          v.description(
            'The background fill of the shape. If unset, the background fill is inherited from a parent placeholder if it exists. If the shape has no parent, then the default background fill depends on the shape type, matching the defaults for new shapes created in the Slides editor.',
          ),
        ),
      }),
    ),
    v.description(
      'The properties of a Shape. If the shape is a placeholder shape as determined by the placeholder field, then these properties may be inherited from a parent placeholder shape. Determining the rendered value of the property depends on the corresponding property_state field value. Any text autofit settings on the shape are automatically deactivated by requests that can impact how text fits in the shape.',
    ),
  ),
  v.metadata({ ref: 'ShapeProperties' }),
)

export type ShapeProperties = v.InferOutput<typeof ShapePropertiesSchema>

export const UpdateShapePropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `shapeProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the shape background solid fill color, set `fields` to `"shapeBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the shape the updates are applied to.'),
        ),
        shapeProperties: v.pipe(
          ShapePropertiesSchema,
          v.description('The shape properties to update.'),
        ),
      }),
    ),
    v.description('Update the properties of a Shape.'),
  ),
  v.metadata({ ref: 'UpdateShapePropertiesRequest' }),
)

export type UpdateShapePropertiesRequest = v.InferOutput<typeof UpdateShapePropertiesRequestSchema>

export const LayoutPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The human-readable name of the layout.')),
        masterObjectId: v.pipe(
          v.string(),
          v.description('The object ID of the master that this layout is based on.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the layout.')),
      }),
    ),
    v.description('The properties of Page are only relevant for pages with page_type LAYOUT.'),
  ),
  v.metadata({ ref: 'LayoutProperties' }),
)

export type LayoutProperties = v.InferOutput<typeof LayoutPropertiesSchema>

export const MasterPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The human-readable name of the master.')),
      }),
    ),
    v.description('The properties of Page that are only relevant for pages with page_type MASTER.'),
  ),
  v.metadata({ ref: 'MasterProperties' }),
)

export type MasterProperties = v.InferOutput<typeof MasterPropertiesSchema>

export const NotesPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        speakerNotesObjectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the shape on this notes page that contains the speaker notes for the corresponding slide. The actual shape may not always exist on the notes page. Inserting text using this object ID will automatically create the shape. In this case, the actual shape may have different object ID. The `GetPresentation` or `GetPage` action will always return the latest object ID.',
          ),
        ),
      }),
    ),
    v.description('The properties of Page that are only relevant for pages with page_type NOTES.'),
  ),
  v.metadata({ ref: 'NotesProperties' }),
)

export type NotesProperties = v.InferOutput<typeof NotesPropertiesSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentUrl: v.pipe(
          v.string(),
          v.description(
            "An URL to an image with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
          ),
        ),
        imageProperties: v.pipe(
          ImagePropertiesSchema,
          v.description('The properties of the image.'),
        ),
        placeholder: v.pipe(
          PlaceholderSchema,
          v.description(
            'Placeholders are page elements that inherit from corresponding placeholders on layouts and masters. If set, the image is a placeholder image and any inherited properties can be resolved by looking at the parent placeholder identified by the Placeholder.parent_object_id field.',
          ),
        ),
        sourceUrl: v.pipe(
          v.string(),
          v.description(
            'The source URL is the URL used to insert the image. The source URL can be empty.',
          ),
        ),
      }),
    ),
    v.description('A PageElement kind representing an image.'),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const LineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lineCategory: v.pipe(
          v.picklist(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED']),
          v.description(
            'The category of the line. It matches the `category` specified in CreateLineRequest, and can be updated with UpdateLineCategoryRequest.',
          ),
        ),
        lineProperties: v.pipe(LinePropertiesSchema, v.description('The properties of the line.')),
        lineType: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'STRAIGHT_CONNECTOR_1',
            'BENT_CONNECTOR_2',
            'BENT_CONNECTOR_3',
            'BENT_CONNECTOR_4',
            'BENT_CONNECTOR_5',
            'CURVED_CONNECTOR_2',
            'CURVED_CONNECTOR_3',
            'CURVED_CONNECTOR_4',
            'CURVED_CONNECTOR_5',
            'STRAIGHT_LINE',
          ]),
          v.description('The type of the line.'),
        ),
      }),
    ),
    v.description(
      'A PageElement kind representing a non-connector line, straight connector, curved connector, or bent connector.',
    ),
  ),
  v.metadata({ ref: 'Line' }),
)

export type Line = v.InferOutput<typeof LineSchema>

export const NestingLevelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bulletStyle: v.pipe(
          TextStyleSchema,
          v.description('The style of a bullet at this level of nesting.'),
        ),
      }),
    ),
    v.description(
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
    ),
  ),
  v.metadata({ ref: 'NestingLevel' }),
)

export type NestingLevel = v.InferOutput<typeof NestingLevelSchema>

export const ListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listId: v.pipe(v.string(), v.description('The ID of the list.')),
        nestingLevel: v.pipe(
          v.record(v.string(), NestingLevelSchema),
          v.description(
            'A map of nesting levels to the properties of bullets at the associated level. A list has at most nine levels of nesting, so the possible values for the keys of this map are 0 through 8, inclusive.',
          ),
        ),
      }),
    ),
    v.description(
      "A List describes the look and feel of bullets belonging to paragraphs associated with a list. A paragraph that is part of a list has an implicit reference to that list's ID.",
    ),
  ),
  v.metadata({ ref: 'List' }),
)

export type List = v.InferOutput<typeof ListSchema>

export const BulletSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bulletStyle: v.pipe(
          TextStyleSchema,
          v.description('The paragraph specific text style applied to this bullet.'),
        ),
        glyph: v.pipe(v.string(), v.description('The rendered bullet glyph for this paragraph.')),
        listId: v.pipe(v.string(), v.description('The ID of the list this paragraph belongs to.')),
        nestingLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The nesting level of this paragraph in the list.'),
        ),
      }),
    ),
    v.description('Describes the bullet of a paragraph.'),
  ),
  v.metadata({ ref: 'Bullet' }),
)

export type Bullet = v.InferOutput<typeof BulletSchema>

export const ParagraphMarkerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bullet: v.pipe(
          BulletSchema,
          v.description(
            'The bullet for this paragraph. If not present, the paragraph does not belong to a list.',
          ),
        ),
        style: v.pipe(ParagraphStyleSchema, v.description("The paragraph's style")),
      }),
    ),
    v.description('A TextElement kind that represents the beginning of a new paragraph.'),
  ),
  v.metadata({ ref: 'ParagraphMarker' }),
)

export type ParagraphMarker = v.InferOutput<typeof ParagraphMarkerSchema>

export const TextRunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('The text of this run.')),
        style: v.pipe(TextStyleSchema, v.description('The styling applied to this run.')),
      }),
    ),
    v.description(
      'A TextElement kind that represents a run of text that all has the same styling.',
    ),
  ),
  v.metadata({ ref: 'TextRun' }),
)

export type TextRun = v.InferOutput<typeof TextRunSchema>

export const TextElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoText: v.pipe(
          AutoTextSchema,
          v.description(
            'A TextElement representing a spot in the text that is dynamically replaced with content that can change over time.',
          ),
        ),
        endIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based end index of this text element, exclusive, in Unicode code units.',
          ),
        ),
        paragraphMarker: v.pipe(
          ParagraphMarkerSchema,
          v.description(
            "A marker representing the beginning of a new paragraph. The `start_index` and `end_index` of this TextElement represent the range of the paragraph. Other TextElements with an index range contained inside this paragraph's range are considered to be part of this paragraph. The range of indices of two separate paragraphs will never overlap.",
          ),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based start index of this text element, in Unicode code units.'),
        ),
        textRun: v.pipe(
          TextRunSchema,
          v.description(
            'A TextElement representing a run of text where all of the characters in the run have the same TextStyle. The `start_index` and `end_index` of TextRuns will always be fully contained in the index range of a single `paragraph_marker` TextElement. In other words, a TextRun will never span multiple paragraphs.',
          ),
        ),
      }),
    ),
    v.description(
      'A TextElement describes the content of a range of indices in the text content of a Shape or TableCell.',
    ),
  ),
  v.metadata({ ref: 'TextElement' }),
)

export type TextElement = v.InferOutput<typeof TextElementSchema>

export const TextContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lists: v.pipe(
          v.record(v.string(), ListSchema),
          v.description('The bulleted lists contained in this text, keyed by list ID.'),
        ),
        textElements: v.pipe(
          v.array(TextElementSchema),
          v.description(
            'The text contents broken down into its component parts, including styling information. This property is read-only.',
          ),
        ),
      }),
    ),
    v.description(
      'The general text content. The text must reside in a compatible shape (e.g. text box or rectangle) or a table cell in a page.',
    ),
  ),
  v.metadata({ ref: 'TextContent' }),
)

export type TextContent = v.InferOutput<typeof TextContentSchema>

export const ShapeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        placeholder: v.pipe(
          PlaceholderSchema,
          v.description(
            'Placeholders are page elements that inherit from corresponding placeholders on layouts and masters. If set, the shape is a placeholder shape and any inherited properties can be resolved by looking at the parent placeholder identified by the Placeholder.parent_object_id field.',
          ),
        ),
        shapeProperties: v.pipe(
          ShapePropertiesSchema,
          v.description('The properties of the shape.'),
        ),
        shapeType: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'TEXT_BOX',
            'RECTANGLE',
            'ROUND_RECTANGLE',
            'ELLIPSE',
            'ARC',
            'BENT_ARROW',
            'BENT_UP_ARROW',
            'BEVEL',
            'BLOCK_ARC',
            'BRACE_PAIR',
            'BRACKET_PAIR',
            'CAN',
            'CHEVRON',
            'CHORD',
            'CLOUD',
            'CORNER',
            'CUBE',
            'CURVED_DOWN_ARROW',
            'CURVED_LEFT_ARROW',
            'CURVED_RIGHT_ARROW',
            'CURVED_UP_ARROW',
            'DECAGON',
            'DIAGONAL_STRIPE',
            'DIAMOND',
            'DODECAGON',
            'DONUT',
            'DOUBLE_WAVE',
            'DOWN_ARROW',
            'DOWN_ARROW_CALLOUT',
            'FOLDED_CORNER',
            'FRAME',
            'HALF_FRAME',
            'HEART',
            'HEPTAGON',
            'HEXAGON',
            'HOME_PLATE',
            'HORIZONTAL_SCROLL',
            'IRREGULAR_SEAL_1',
            'IRREGULAR_SEAL_2',
            'LEFT_ARROW',
            'LEFT_ARROW_CALLOUT',
            'LEFT_BRACE',
            'LEFT_BRACKET',
            'LEFT_RIGHT_ARROW',
            'LEFT_RIGHT_ARROW_CALLOUT',
            'LEFT_RIGHT_UP_ARROW',
            'LEFT_UP_ARROW',
            'LIGHTNING_BOLT',
            'MATH_DIVIDE',
            'MATH_EQUAL',
            'MATH_MINUS',
            'MATH_MULTIPLY',
            'MATH_NOT_EQUAL',
            'MATH_PLUS',
            'MOON',
            'NO_SMOKING',
            'NOTCHED_RIGHT_ARROW',
            'OCTAGON',
            'PARALLELOGRAM',
            'PENTAGON',
            'PIE',
            'PLAQUE',
            'PLUS',
            'QUAD_ARROW',
            'QUAD_ARROW_CALLOUT',
            'RIBBON',
            'RIBBON_2',
            'RIGHT_ARROW',
            'RIGHT_ARROW_CALLOUT',
            'RIGHT_BRACE',
            'RIGHT_BRACKET',
            'ROUND_1_RECTANGLE',
            'ROUND_2_DIAGONAL_RECTANGLE',
            'ROUND_2_SAME_RECTANGLE',
            'RIGHT_TRIANGLE',
            'SMILEY_FACE',
            'SNIP_1_RECTANGLE',
            'SNIP_2_DIAGONAL_RECTANGLE',
            'SNIP_2_SAME_RECTANGLE',
            'SNIP_ROUND_RECTANGLE',
            'STAR_10',
            'STAR_12',
            'STAR_16',
            'STAR_24',
            'STAR_32',
            'STAR_4',
            'STAR_5',
            'STAR_6',
            'STAR_7',
            'STAR_8',
            'STRIPED_RIGHT_ARROW',
            'SUN',
            'TRAPEZOID',
            'TRIANGLE',
            'UP_ARROW',
            'UP_ARROW_CALLOUT',
            'UP_DOWN_ARROW',
            'UTURN_ARROW',
            'VERTICAL_SCROLL',
            'WAVE',
            'WEDGE_ELLIPSE_CALLOUT',
            'WEDGE_RECTANGLE_CALLOUT',
            'WEDGE_ROUND_RECTANGLE_CALLOUT',
            'FLOW_CHART_ALTERNATE_PROCESS',
            'FLOW_CHART_COLLATE',
            'FLOW_CHART_CONNECTOR',
            'FLOW_CHART_DECISION',
            'FLOW_CHART_DELAY',
            'FLOW_CHART_DISPLAY',
            'FLOW_CHART_DOCUMENT',
            'FLOW_CHART_EXTRACT',
            'FLOW_CHART_INPUT_OUTPUT',
            'FLOW_CHART_INTERNAL_STORAGE',
            'FLOW_CHART_MAGNETIC_DISK',
            'FLOW_CHART_MAGNETIC_DRUM',
            'FLOW_CHART_MAGNETIC_TAPE',
            'FLOW_CHART_MANUAL_INPUT',
            'FLOW_CHART_MANUAL_OPERATION',
            'FLOW_CHART_MERGE',
            'FLOW_CHART_MULTIDOCUMENT',
            'FLOW_CHART_OFFLINE_STORAGE',
            'FLOW_CHART_OFFPAGE_CONNECTOR',
            'FLOW_CHART_ONLINE_STORAGE',
            'FLOW_CHART_OR',
            'FLOW_CHART_PREDEFINED_PROCESS',
            'FLOW_CHART_PREPARATION',
            'FLOW_CHART_PROCESS',
            'FLOW_CHART_PUNCHED_CARD',
            'FLOW_CHART_PUNCHED_TAPE',
            'FLOW_CHART_SORT',
            'FLOW_CHART_SUMMING_JUNCTION',
            'FLOW_CHART_TERMINATOR',
            'ARROW_EAST',
            'ARROW_NORTH_EAST',
            'ARROW_NORTH',
            'SPEECH',
            'STARBURST',
            'TEARDROP',
            'ELLIPSE_RIBBON',
            'ELLIPSE_RIBBON_2',
            'CLOUD_CALLOUT',
            'CUSTOM',
          ]),
          v.description('The type of the shape.'),
        ),
        text: v.pipe(TextContentSchema, v.description('The text content of the shape.')),
      }),
    ),
    v.description(
      'A PageElement kind representing a generic shape that does not have a more specific classification.',
    ),
  ),
  v.metadata({ ref: 'Shape' }),
)

export type Shape = v.InferOutput<typeof ShapeSchema>

export const SheetsChartPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chartImageProperties: v.pipe(
          ImagePropertiesSchema,
          v.description('The properties of the embedded chart image.'),
        ),
      }),
    ),
    v.description('The properties of the SheetsChart.'),
  ),
  v.metadata({ ref: 'SheetsChartProperties' }),
)

export type SheetsChartProperties = v.InferOutput<typeof SheetsChartPropertiesSchema>

export const SheetsChartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chartId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The ID of the specific chart in the Google Sheets spreadsheet that is embedded.',
          ),
        ),
        contentUrl: v.pipe(
          v.string(),
          v.description(
            "The URL of an image of the embedded chart, with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
          ),
        ),
        sheetsChartProperties: v.pipe(
          SheetsChartPropertiesSchema,
          v.description('The properties of the Sheets chart.'),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The ID of the Google Sheets spreadsheet that contains the source chart.'),
        ),
      }),
    ),
    v.description('A PageElement kind representing a linked chart embedded from Google Sheets.'),
  ),
  v.metadata({ ref: 'SheetsChart' }),
)

export type SheetsChart = v.InferOutput<typeof SheetsChartSchema>

export const TableBorderFillSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ solidFill: v.pipe(SolidFillSchema, v.description('Solid fill.')) })),
    v.description('The fill of the border.'),
  ),
  v.metadata({ ref: 'TableBorderFill' }),
)

export type TableBorderFill = v.InferOutput<typeof TableBorderFillSchema>

export const TableBorderPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dashStyle: v.pipe(
          v.picklist([
            'DASH_STYLE_UNSPECIFIED',
            'SOLID',
            'DOT',
            'DASH',
            'DASH_DOT',
            'LONG_DASH',
            'LONG_DASH_DOT',
          ]),
          v.description('The dash style of the border.'),
        ),
        tableBorderFill: v.pipe(
          TableBorderFillSchema,
          v.description('The fill of the table border.'),
        ),
        weight: v.pipe(DimensionSchema, v.description('The thickness of the border.')),
      }),
    ),
    v.description('The border styling properties of the TableBorderCell.'),
  ),
  v.metadata({ ref: 'TableBorderProperties' }),
)

export type TableBorderProperties = v.InferOutput<typeof TableBorderPropertiesSchema>

export const TableBorderCellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        location: v.pipe(
          TableCellLocationSchema,
          v.description('The location of the border within the border table.'),
        ),
        tableBorderProperties: v.pipe(
          TableBorderPropertiesSchema,
          v.description('The border properties.'),
        ),
      }),
    ),
    v.description('The properties of each border cell.'),
  ),
  v.metadata({ ref: 'TableBorderCell' }),
)

export type TableBorderCell = v.InferOutput<typeof TableBorderCellSchema>

export const TableBorderRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableBorderCells: v.pipe(
          v.array(TableBorderCellSchema),
          v.description(
            "Properties of each border cell. When a border's adjacent table cells are merged, it is not included in the response.",
          ),
        ),
      }),
    ),
    v.description('Contents of each border row in a table.'),
  ),
  v.metadata({ ref: 'TableBorderRow' }),
)

export type TableBorderRow = v.InferOutput<typeof TableBorderRowSchema>

export const TableColumnPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ columnWidth: v.pipe(DimensionSchema, v.description('Width of a column.')) }),
    ),
    v.description('Properties of each column in a table.'),
  ),
  v.metadata({ ref: 'TableColumnProperties' }),
)

export type TableColumnProperties = v.InferOutput<typeof TableColumnPropertiesSchema>

export const TableCellBackgroundFillSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        propertyState: v.pipe(
          v.picklist(['RENDERED', 'NOT_RENDERED', 'INHERIT']),
          v.description(
            'The background fill property state. Updating the fill on a table cell will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a table cell, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
          ),
        ),
        solidFill: v.pipe(SolidFillSchema, v.description('Solid color fill.')),
      }),
    ),
    v.description('The table cell background fill.'),
  ),
  v.metadata({ ref: 'TableCellBackgroundFill' }),
)

export type TableCellBackgroundFill = v.InferOutput<typeof TableCellBackgroundFillSchema>

export const TableCellPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentAlignment: v.pipe(
          v.picklist([
            'CONTENT_ALIGNMENT_UNSPECIFIED',
            'CONTENT_ALIGNMENT_UNSUPPORTED',
            'TOP',
            'MIDDLE',
            'BOTTOM',
          ]),
          v.description(
            'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Slides editor.',
          ),
        ),
        tableCellBackgroundFill: v.pipe(
          TableCellBackgroundFillSchema,
          v.description(
            'The background fill of the table cell. The default fill matches the fill for newly created table cells in the Slides editor.',
          ),
        ),
      }),
    ),
    v.description('The properties of the TableCell.'),
  ),
  v.metadata({ ref: 'TableCellProperties' }),
)

export type TableCellProperties = v.InferOutput<typeof TableCellPropertiesSchema>

export const TableCellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Column span of the cell.'),
        ),
        location: v.pipe(
          TableCellLocationSchema,
          v.description('The location of the cell within the table.'),
        ),
        rowSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Row span of the cell.'),
        ),
        tableCellProperties: v.pipe(
          TableCellPropertiesSchema,
          v.description('The properties of the table cell.'),
        ),
        text: v.pipe(TextContentSchema, v.description('The text content of the cell.')),
      }),
    ),
    v.description('Properties and contents of each table cell.'),
  ),
  v.metadata({ ref: 'TableCell' }),
)

export type TableCell = v.InferOutput<typeof TableCellSchema>

export const TableRowPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        minRowHeight: v.pipe(
          DimensionSchema,
          v.description(
            "Minimum height of the row. The row will be rendered in the Slides editor at a height equal to or greater than this value in order to show all the text in the row's cell(s).",
          ),
        ),
      }),
    ),
    v.description('Properties of each row in a table.'),
  ),
  v.metadata({ ref: 'TableRowProperties' }),
)

export type TableRowProperties = v.InferOutput<typeof TableRowPropertiesSchema>

export const TableRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rowHeight: v.pipe(DimensionSchema, v.description('Height of a row.')),
        tableCells: v.pipe(
          v.array(TableCellSchema),
          v.description(
            'Properties and contents of each cell. Cells that span multiple columns are represented only once with a column_span greater than 1. As a result, the length of this collection does not always match the number of columns of the entire table.',
          ),
        ),
        tableRowProperties: v.pipe(
          TableRowPropertiesSchema,
          v.description('Properties of the row.'),
        ),
      }),
    ),
    v.description('Properties and contents of each row in a table.'),
  ),
  v.metadata({ ref: 'TableRow' }),
)

export type TableRow = v.InferOutput<typeof TableRowSchema>

export const TableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columns: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of columns in the table.'),
        ),
        horizontalBorderRows: v.pipe(
          v.array(TableBorderRowSchema),
          v.description(
            "Properties of horizontal cell borders. A table's horizontal cell borders are represented as a grid. The grid has one more row than the number of rows in the table and the same number of columns as the table. For example, if the table is 3 x 3, its horizontal borders will be represented as a grid with 4 rows and 3 columns.",
          ),
        ),
        rows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of rows in the table.'),
        ),
        tableColumns: v.pipe(
          v.array(TableColumnPropertiesSchema),
          v.description('Properties of each column.'),
        ),
        tableRows: v.pipe(
          v.array(TableRowSchema),
          v.description(
            'Properties and contents of each row. Cells that span multiple rows are contained in only one of these rows and have a row_span greater than 1.',
          ),
        ),
        verticalBorderRows: v.pipe(
          v.array(TableBorderRowSchema),
          v.description(
            "Properties of vertical cell borders. A table's vertical cell borders are represented as a grid. The grid has the same number of rows as the table and one more column than the number of columns in the table. For example, if the table is 3 x 3, its vertical borders will be represented as a grid with 3 rows and 4 columns.",
          ),
        ),
      }),
    ),
    v.description('A PageElement kind representing a table.'),
  ),
  v.metadata({ ref: 'Table' }),
)

export type Table = v.InferOutput<typeof TableSchema>

export const VideoPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoPlay: v.pipe(
          v.boolean(),
          v.description(
            'Whether to enable video autoplay when the page is displayed in present mode. Defaults to false.',
          ),
        ),
        end: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
          v.description(
            "The time at which to end playback, measured in seconds from the beginning of the video. If set, the end time should be after the start time. If not set or if you set this to a value that exceeds the video's length, the video will be played until its end.",
          ),
        ),
        mute: v.pipe(
          v.boolean(),
          v.description('Whether to mute the audio during video playback. Defaults to false.'),
        ),
        outline: v.pipe(
          OutlineSchema,
          v.description(
            'The outline of the video. The default outline matches the defaults for new videos created in the Slides editor.',
          ),
        ),
        start: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
          v.description(
            "The time at which to start playback, measured in seconds from the beginning of the video. If set, the start time should be before the end time. If you set this to a value that exceeds the video's length in seconds, the video will be played from the last second. If not set, the video will be played from the beginning.",
          ),
        ),
      }),
    ),
    v.description('The properties of the Video.'),
  ),
  v.metadata({ ref: 'VideoProperties' }),
)

export type VideoProperties = v.InferOutput<typeof VideoPropertiesSchema>

export const VideoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description("The video source's unique identifier for this video."),
        ),
        source: v.pipe(
          v.picklist(['SOURCE_UNSPECIFIED', 'YOUTUBE', 'DRIVE']),
          v.description('The video source.'),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'An URL to a video. The URL is valid as long as the source video exists and sharing settings do not change.',
          ),
        ),
        videoProperties: v.pipe(
          VideoPropertiesSchema,
          v.description('The properties of the video.'),
        ),
      }),
    ),
    v.description('A PageElement kind representing a video.'),
  ),
  v.metadata({ ref: 'Video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const WordArtSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        renderedText: v.pipe(v.string(), v.description('The text rendered as word art.')),
      }),
    ),
    v.description('A PageElement kind representing word art.'),
  ),
  v.metadata({ ref: 'WordArt' }),
)

export type WordArt = v.InferOutput<typeof WordArtSchema>

type PageElementType = {
  description?: string | undefined
  elementGroup?: v.InferOutput<typeof GroupSchema> | undefined
  image?: v.InferOutput<typeof ImageSchema> | undefined
  line?: v.InferOutput<typeof LineSchema> | undefined
  objectId?: string | undefined
  shape?: v.InferOutput<typeof ShapeSchema> | undefined
  sheetsChart?: v.InferOutput<typeof SheetsChartSchema> | undefined
  size?: v.InferOutput<typeof SizeSchema> | undefined
  table?: v.InferOutput<typeof TableSchema> | undefined
  title?: string | undefined
  transform?: v.InferOutput<typeof AffineTransformSchema> | undefined
  video?: v.InferOutput<typeof VideoSchema> | undefined
  wordArt?: v.InferOutput<typeof WordArtSchema> | undefined
}

export const PageElementSchema: v.GenericSchema<PageElementType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
          ),
        ),
        elementGroup: v.pipe(
          v.lazy(() => GroupSchema),
          v.description('A collection of page elements joined as a single unit.'),
        ),
        image: v.pipe(ImageSchema, v.description('An image page element.')),
        line: v.pipe(LineSchema, v.description('A line page element.')),
        objectId: v.pipe(
          v.string(),
          v.description(
            'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
          ),
        ),
        shape: v.pipe(ShapeSchema, v.description('A generic shape.')),
        sheetsChart: v.pipe(
          SheetsChartSchema,
          v.description(
            'A linked chart embedded from Google Sheets. Unlinked charts are represented as images.',
          ),
        ),
        size: v.pipe(SizeSchema, v.description('The size of the page element.')),
        table: v.pipe(TableSchema, v.description('A table page element.')),
        title: v.pipe(
          v.string(),
          v.description(
            'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
          ),
        ),
        transform: v.pipe(
          AffineTransformSchema,
          v.description(
            "The transform of the page element. The visual appearance of the page element is determined by its absolute transform. To compute the absolute transform, preconcatenate a page element's transform with the transforms of all of its parent groups. If the page element is not in a group, its absolute transform is the same as the value in this field. The initial transform for the newly created Group is always the identity transform.",
          ),
        ),
        video: v.pipe(VideoSchema, v.description('A video page element.')),
        wordArt: v.pipe(WordArtSchema, v.description('A word art page element.')),
      }),
    ),
    v.description('A visual element rendered on a page.'),
  ),
  v.metadata({ ref: 'PageElement' }),
)

export type PageElement = v.InferOutput<typeof PageElementSchema>

type GroupType = { children?: v.InferOutput<typeof PageElementSchema>[] | undefined }

export const GroupSchema: v.GenericSchema<GroupType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        children: v.pipe(
          v.array(v.lazy(() => PageElementSchema)),
          v.description(
            'The collection of elements in the group. The minimum size of a group is 2.',
          ),
        ),
      }),
    ),
    v.description('A PageElement kind representing a joined collection of PageElements.'),
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

type SlidePropertiesType = {
  isSkipped?: boolean | undefined
  layoutObjectId?: string | undefined
  masterObjectId?: string | undefined
  notesPage?: v.InferOutput<typeof PageSchema> | undefined
}

export const SlidePropertiesSchema: v.GenericSchema<SlidePropertiesType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isSkipped: v.pipe(
          v.boolean(),
          v.description(
            'Whether the slide is skipped in the presentation mode. Defaults to false.',
          ),
        ),
        layoutObjectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the layout that this slide is based on. This property is read-only.',
          ),
        ),
        masterObjectId: v.pipe(
          v.string(),
          v.description(
            'The object ID of the master that this slide is based on. This property is read-only.',
          ),
        ),
        notesPage: v.pipe(
          v.lazy(() => PageSchema),
          v.description(
            'The notes page that this slide is associated with. It defines the visual appearance of a notes page when printing or exporting slides with speaker notes. A notes page inherits properties from the notes master. The placeholder shape with type BODY on the notes page contains the speaker notes for this slide. The ID of this shape is identified by the speakerNotesObjectId field. The notes page is read-only except for the text content and styles of the speaker notes shape. This property is read-only.',
          ),
        ),
      }),
    ),
    v.description('The properties of Page that are only relevant for pages with page_type SLIDE.'),
  ),
  v.metadata({ ref: 'SlideProperties' }),
)

export type SlideProperties = v.InferOutput<typeof SlidePropertiesSchema>

type PageType = {
  layoutProperties?: v.InferOutput<typeof LayoutPropertiesSchema> | undefined
  masterProperties?: v.InferOutput<typeof MasterPropertiesSchema> | undefined
  notesProperties?: v.InferOutput<typeof NotesPropertiesSchema> | undefined
  objectId?: string | undefined
  pageElements?: v.InferOutput<typeof PageElementSchema>[] | undefined
  pageProperties?: v.InferOutput<typeof PagePropertiesSchema> | undefined
  pageType?: 'SLIDE' | 'MASTER' | 'LAYOUT' | 'NOTES' | 'NOTES_MASTER' | undefined
  revisionId?: string | undefined
  slideProperties?: v.InferOutput<typeof SlidePropertiesSchema> | undefined
}

export const PageSchema: v.GenericSchema<PageType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        layoutProperties: v.pipe(
          LayoutPropertiesSchema,
          v.description('Layout specific properties. Only set if page_type = LAYOUT.'),
        ),
        masterProperties: v.pipe(
          MasterPropertiesSchema,
          v.description('Master specific properties. Only set if page_type = MASTER.'),
        ),
        notesProperties: v.pipe(
          NotesPropertiesSchema,
          v.description('Notes specific properties. Only set if page_type = NOTES.'),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            'The object ID for this page. Object IDs used by Page and PageElement share the same namespace.',
          ),
        ),
        pageElements: v.pipe(
          v.array(PageElementSchema),
          v.description('The page elements rendered on the page.'),
        ),
        pageProperties: v.pipe(PagePropertiesSchema, v.description('The properties of the page.')),
        pageType: v.pipe(
          v.picklist(['SLIDE', 'MASTER', 'LAYOUT', 'NOTES', 'NOTES_MASTER']),
          v.description('The type of the page.'),
        ),
        revisionId: v.pipe(
          v.string(),
          v.description(
            "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
          ),
        ),
        slideProperties: v.pipe(
          v.lazy(() => SlidePropertiesSchema),
          v.description('Slide specific properties. Only set if page_type = SLIDE.'),
        ),
      }),
    ),
    v.description('A page in a presentation.'),
  ),
  v.metadata({ ref: 'Page' }),
)

export type Page = v.InferOutput<typeof PageSchema>

export const UpdateSlidePropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root \'slideProperties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update whether a slide is skipped, set `fields` to `"isSkipped"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the slide the update is applied to.'),
        ),
        slideProperties: v.pipe(
          SlidePropertiesSchema,
          v.description('The slide properties to update.'),
        ),
      }),
    ),
    v.description('Updates the properties of a Slide.'),
  ),
  v.metadata({ ref: 'UpdateSlidePropertiesRequest' }),
)

export type UpdateSlidePropertiesRequest = v.InferOutput<typeof UpdateSlidePropertiesRequestSchema>

export const UpdateSlidesPositionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        insertionIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index where the slides should be inserted, based on the slide arrangement before the move takes place. Must be between zero and the number of slides in the presentation, inclusive.',
          ),
        ),
        slideObjectIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The IDs of the slides in the presentation that should be moved. The slides in this list must be in existing presentation order, without duplicates.',
          ),
        ),
      }),
    ),
    v.description('Updates the position of slides in the presentation.'),
  ),
  v.metadata({ ref: 'UpdateSlidesPositionRequest' }),
)

export type UpdateSlidesPositionRequest = v.InferOutput<typeof UpdateSlidesPositionRequestSchema>

export const UpdateTableBorderPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        borderPosition: v.pipe(
          v.picklist([
            'ALL',
            'BOTTOM',
            'INNER',
            'INNER_HORIZONTAL',
            'INNER_VERTICAL',
            'LEFT',
            'OUTER',
            'RIGHT',
            'TOP',
          ]),
          v.description(
            'The border position in the table range the updates should apply to. If a border position is not specified, the updates will apply to all borders in the table range.',
          ),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `tableBorderProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table border solid fill color, set `fields` to `"tableBorderFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        objectId: v.pipe(v.string(), v.description('The object ID of the table.')),
        tableBorderProperties: v.pipe(
          TableBorderPropertiesSchema,
          v.description('The table border properties to update.'),
        ),
        tableRange: v.pipe(
          TableRangeSchema,
          v.description(
            'The table range representing the subset of the table to which the updates are applied. If a table range is not specified, the updates will apply to the entire table.',
          ),
        ),
      }),
    ),
    v.description('Updates the properties of the table borders in a Table.'),
  ),
  v.metadata({ ref: 'UpdateTableBorderPropertiesRequest' }),
)

export type UpdateTableBorderPropertiesRequest = v.InferOutput<
  typeof UpdateTableBorderPropertiesRequestSchema
>

export const UpdateTableCellPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `tableCellProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background solid fill color, set `fields` to `"tableCellBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        objectId: v.pipe(v.string(), v.description('The object ID of the table.')),
        tableCellProperties: v.pipe(
          TableCellPropertiesSchema,
          v.description('The table cell properties to update.'),
        ),
        tableRange: v.pipe(
          TableRangeSchema,
          v.description(
            'The table range representing the subset of the table to which the updates are applied. If a table range is not specified, the updates will apply to the entire table.',
          ),
        ),
      }),
    ),
    v.description('Update the properties of a TableCell.'),
  ),
  v.metadata({ ref: 'UpdateTableCellPropertiesRequest' }),
)

export type UpdateTableCellPropertiesRequest = v.InferOutput<
  typeof UpdateTableCellPropertiesRequestSchema
>

export const UpdateTableColumnPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnIndices: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The list of zero-based indices specifying which columns to update. If no indices are provided, all columns in the table will be updated.',
          ),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"column_width"`. If \'"column_width"\' is included in the field mask but the property is left unset, the column width will default to 406,400 EMU (32 points).',
          ),
        ),
        objectId: v.pipe(v.string(), v.description('The object ID of the table.')),
        tableColumnProperties: v.pipe(
          TableColumnPropertiesSchema,
          v.description(
            'The table column properties to update. If the value of `table_column_properties#column_width` in the request is less than 406,400 EMU (32 points), a 400 bad request error is returned.',
          ),
        ),
      }),
    ),
    v.description('Updates the properties of a Table column.'),
  ),
  v.metadata({ ref: 'UpdateTableColumnPropertiesRequest' }),
)

export type UpdateTableColumnPropertiesRequest = v.InferOutput<
  typeof UpdateTableColumnPropertiesRequestSchema
>

export const UpdateTableRowPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `tableRowProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`. If \'"min_row_height"\' is included in the field mask but the property is left unset, the minimum row height will default to 0.',
          ),
        ),
        objectId: v.pipe(v.string(), v.description('The object ID of the table.')),
        rowIndices: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The list of zero-based indices specifying which rows to update. If no indices are provided, all rows in the table will be updated.',
          ),
        ),
        tableRowProperties: v.pipe(
          TableRowPropertiesSchema,
          v.description('The table row properties to update.'),
        ),
      }),
    ),
    v.description('Updates the properties of a Table row.'),
  ),
  v.metadata({ ref: 'UpdateTableRowPropertiesRequest' }),
)

export type UpdateTableRowPropertiesRequest = v.InferOutput<
  typeof UpdateTableRowPropertiesRequestSchema
>

export const UpdateTextStyleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The location of the cell in the table containing the text to style. If `object_id` refers to a table, `cell_location` must have a value. Otherwise, it must not.',
          ),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the shape or table with the text to be styled.'),
        ),
        style: v.pipe(
          TextStyleSchema,
          v.description(
            'The style(s) to set on the text. If the value for a particular style matches that of the parent, that style will be set to inherit. Certain text style changes may cause other changes meant to mirror the behavior of the Slides editor. See the documentation of TextStyle for more information.',
          ),
        ),
        textRange: v.pipe(
          RangeSchema,
          v.description(
            "The range of text to style. The range may be extended to include adjacent newlines. If the range fully contains a paragraph belonging to a list, the paragraph's bullet is also updated with the matching text style.",
          ),
        ),
      }),
    ),
    v.description('Update the styling of text in a Shape or Table.'),
  ),
  v.metadata({ ref: 'UpdateTextStyleRequest' }),
)

export type UpdateTextStyleRequest = v.InferOutput<typeof UpdateTextStyleRequestSchema>

export const UpdateVideoPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `videoProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the video outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        objectId: v.pipe(
          v.string(),
          v.description('The object ID of the video the updates are applied to.'),
        ),
        videoProperties: v.pipe(
          VideoPropertiesSchema,
          v.description('The video properties to update.'),
        ),
      }),
    ),
    v.description('Update the properties of a Video.'),
  ),
  v.metadata({ ref: 'UpdateVideoPropertiesRequest' }),
)

export type UpdateVideoPropertiesRequest = v.InferOutput<typeof UpdateVideoPropertiesRequestSchema>

export const RequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createImage: v.pipe(CreateImageRequestSchema, v.description('Creates an image.')),
        createLine: v.pipe(CreateLineRequestSchema, v.description('Creates a line.')),
        createParagraphBullets: v.pipe(
          CreateParagraphBulletsRequestSchema,
          v.description('Creates bullets for paragraphs.'),
        ),
        createShape: v.pipe(CreateShapeRequestSchema, v.description('Creates a new shape.')),
        createSheetsChart: v.pipe(
          CreateSheetsChartRequestSchema,
          v.description('Creates an embedded Google Sheets chart.'),
        ),
        createSlide: v.pipe(CreateSlideRequestSchema, v.description('Creates a new slide.')),
        createTable: v.pipe(CreateTableRequestSchema, v.description('Creates a new table.')),
        createVideo: v.pipe(CreateVideoRequestSchema, v.description('Creates a video.')),
        deleteObject: v.pipe(
          DeleteObjectRequestSchema,
          v.description('Deletes a page or page element from the presentation.'),
        ),
        deleteParagraphBullets: v.pipe(
          DeleteParagraphBulletsRequestSchema,
          v.description('Deletes bullets from paragraphs.'),
        ),
        deleteTableColumn: v.pipe(
          DeleteTableColumnRequestSchema,
          v.description('Deletes a column from a table.'),
        ),
        deleteTableRow: v.pipe(
          DeleteTableRowRequestSchema,
          v.description('Deletes a row from a table.'),
        ),
        deleteText: v.pipe(
          DeleteTextRequestSchema,
          v.description('Deletes text from a shape or a table cell.'),
        ),
        duplicateObject: v.pipe(
          DuplicateObjectRequestSchema,
          v.description('Duplicates a slide or page element.'),
        ),
        groupObjects: v.pipe(
          GroupObjectsRequestSchema,
          v.description('Groups objects, such as page elements.'),
        ),
        insertTableColumns: v.pipe(
          InsertTableColumnsRequestSchema,
          v.description('Inserts columns into a table.'),
        ),
        insertTableRows: v.pipe(
          InsertTableRowsRequestSchema,
          v.description('Inserts rows into a table.'),
        ),
        insertText: v.pipe(
          InsertTextRequestSchema,
          v.description('Inserts text into a shape or table cell.'),
        ),
        mergeTableCells: v.pipe(
          MergeTableCellsRequestSchema,
          v.description('Merges cells in a Table.'),
        ),
        refreshSheetsChart: v.pipe(
          RefreshSheetsChartRequestSchema,
          v.description('Refreshes a Google Sheets chart.'),
        ),
        replaceAllShapesWithImage: v.pipe(
          ReplaceAllShapesWithImageRequestSchema,
          v.description('Replaces all shapes matching some criteria with an image.'),
        ),
        replaceAllShapesWithSheetsChart: v.pipe(
          ReplaceAllShapesWithSheetsChartRequestSchema,
          v.description('Replaces all shapes matching some criteria with a Google Sheets chart.'),
        ),
        replaceAllText: v.pipe(
          ReplaceAllTextRequestSchema,
          v.description('Replaces all instances of specified text.'),
        ),
        replaceImage: v.pipe(
          ReplaceImageRequestSchema,
          v.description('Replaces an existing image with a new image.'),
        ),
        rerouteLine: v.pipe(
          RerouteLineRequestSchema,
          v.description(
            "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
          ),
        ),
        ungroupObjects: v.pipe(
          UngroupObjectsRequestSchema,
          v.description('Ungroups objects, such as groups.'),
        ),
        unmergeTableCells: v.pipe(
          UnmergeTableCellsRequestSchema,
          v.description('Unmerges cells in a Table.'),
        ),
        updateImageProperties: v.pipe(
          UpdateImagePropertiesRequestSchema,
          v.description('Updates the properties of an Image.'),
        ),
        updateLineCategory: v.pipe(
          UpdateLineCategoryRequestSchema,
          v.description('Updates the category of a line.'),
        ),
        updateLineProperties: v.pipe(
          UpdateLinePropertiesRequestSchema,
          v.description('Updates the properties of a Line.'),
        ),
        updatePageElementAltText: v.pipe(
          UpdatePageElementAltTextRequestSchema,
          v.description('Updates the alt text title and/or description of a page element.'),
        ),
        updatePageElementTransform: v.pipe(
          UpdatePageElementTransformRequestSchema,
          v.description('Updates the transform of a page element.'),
        ),
        updatePageElementsZOrder: v.pipe(
          UpdatePageElementsZOrderRequestSchema,
          v.description('Updates the Z-order of page elements.'),
        ),
        updatePageProperties: v.pipe(
          UpdatePagePropertiesRequestSchema,
          v.description('Updates the properties of a Page.'),
        ),
        updateParagraphStyle: v.pipe(
          UpdateParagraphStyleRequestSchema,
          v.description('Updates the styling of paragraphs within a Shape or Table.'),
        ),
        updateShapeProperties: v.pipe(
          UpdateShapePropertiesRequestSchema,
          v.description('Updates the properties of a Shape.'),
        ),
        updateSlideProperties: v.pipe(
          UpdateSlidePropertiesRequestSchema,
          v.description('Updates the properties of a Slide'),
        ),
        updateSlidesPosition: v.pipe(
          UpdateSlidesPositionRequestSchema,
          v.description('Updates the position of a set of slides in the presentation.'),
        ),
        updateTableBorderProperties: v.pipe(
          UpdateTableBorderPropertiesRequestSchema,
          v.description('Updates the properties of the table borders in a Table.'),
        ),
        updateTableCellProperties: v.pipe(
          UpdateTableCellPropertiesRequestSchema,
          v.description('Updates the properties of a TableCell.'),
        ),
        updateTableColumnProperties: v.pipe(
          UpdateTableColumnPropertiesRequestSchema,
          v.description('Updates the properties of a Table column.'),
        ),
        updateTableRowProperties: v.pipe(
          UpdateTableRowPropertiesRequestSchema,
          v.description('Updates the properties of a Table row.'),
        ),
        updateTextStyle: v.pipe(
          UpdateTextStyleRequestSchema,
          v.description('Updates the styling of text within a Shape or Table.'),
        ),
        updateVideoProperties: v.pipe(
          UpdateVideoPropertiesRequestSchema,
          v.description('Updates the properties of a Video.'),
        ),
      }),
    ),
    v.description('A single kind of update to apply to a presentation.'),
  ),
  v.metadata({ ref: 'Request' }),
)

export type Request = v.InferOutput<typeof RequestSchema>

export const WriteControlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requiredRevisionId: v.pipe(
          v.string(),
          v.description(
            "The revision ID of the presentation required for the write request. If specified and the required revision ID doesn't match the presentation's current revision ID, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.",
          ),
        ),
      }),
    ),
    v.description('Provides control over how write requests are executed.'),
  ),
  v.metadata({ ref: 'WriteControl' }),
)

export type WriteControl = v.InferOutput<typeof WriteControlSchema>

export const BatchUpdatePresentationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requests: v.pipe(
          v.array(RequestSchema),
          v.description('A list of updates to apply to the presentation.'),
        ),
        writeControl: v.pipe(
          WriteControlSchema,
          v.description('Provides control over how write requests are executed.'),
        ),
      }),
    ),
    v.description('Request message for PresentationsService.BatchUpdatePresentation.'),
  ),
  v.metadata({ ref: 'BatchUpdatePresentationRequest' }),
)

export type BatchUpdatePresentationRequest = v.InferOutput<
  typeof BatchUpdatePresentationRequestSchema
>

export const CreateImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the created image.')),
      }),
    ),
    v.description('The result of creating an image.'),
  ),
  v.metadata({ ref: 'CreateImageResponse' }),
)

export type CreateImageResponse = v.InferOutput<typeof CreateImageResponseSchema>

export const CreateLineResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the created line.')),
      }),
    ),
    v.description('The result of creating a line.'),
  ),
  v.metadata({ ref: 'CreateLineResponse' }),
)

export type CreateLineResponse = v.InferOutput<typeof CreateLineResponseSchema>

export const CreateShapeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the created shape.')),
      }),
    ),
    v.description('The result of creating a shape.'),
  ),
  v.metadata({ ref: 'CreateShapeResponse' }),
)

export type CreateShapeResponse = v.InferOutput<typeof CreateShapeResponseSchema>

export const CreateSheetsChartResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the created chart.')),
      }),
    ),
    v.description('The result of creating an embedded Google Sheets chart.'),
  ),
  v.metadata({ ref: 'CreateSheetsChartResponse' }),
)

export type CreateSheetsChartResponse = v.InferOutput<typeof CreateSheetsChartResponseSchema>

export const CreateSlideResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the created slide.')),
      }),
    ),
    v.description('The result of creating a slide.'),
  ),
  v.metadata({ ref: 'CreateSlideResponse' }),
)

export type CreateSlideResponse = v.InferOutput<typeof CreateSlideResponseSchema>

export const CreateTableResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the created table.')),
      }),
    ),
    v.description('The result of creating a table.'),
  ),
  v.metadata({ ref: 'CreateTableResponse' }),
)

export type CreateTableResponse = v.InferOutput<typeof CreateTableResponseSchema>

export const CreateVideoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the created video.')),
      }),
    ),
    v.description('The result of creating a video.'),
  ),
  v.metadata({ ref: 'CreateVideoResponse' }),
)

export type CreateVideoResponse = v.InferOutput<typeof CreateVideoResponseSchema>

export const DuplicateObjectResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The ID of the new duplicate object.')),
      }),
    ),
    v.description('The response of duplicating an object.'),
  ),
  v.metadata({ ref: 'DuplicateObjectResponse' }),
)

export type DuplicateObjectResponse = v.InferOutput<typeof DuplicateObjectResponseSchema>

export const GroupObjectsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the created group.')),
      }),
    ),
    v.description('The result of grouping objects.'),
  ),
  v.metadata({ ref: 'GroupObjectsResponse' }),
)

export type GroupObjectsResponse = v.InferOutput<typeof GroupObjectsResponseSchema>

export const ReplaceAllShapesWithImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        occurrencesChanged: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of shapes replaced with images.'),
        ),
      }),
    ),
    v.description('The result of replacing shapes with an image.'),
  ),
  v.metadata({ ref: 'ReplaceAllShapesWithImageResponse' }),
)

export type ReplaceAllShapesWithImageResponse = v.InferOutput<
  typeof ReplaceAllShapesWithImageResponseSchema
>

export const ReplaceAllShapesWithSheetsChartResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        occurrencesChanged: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of shapes replaced with charts.'),
        ),
      }),
    ),
    v.description('The result of replacing shapes with a Google Sheets chart.'),
  ),
  v.metadata({ ref: 'ReplaceAllShapesWithSheetsChartResponse' }),
)

export type ReplaceAllShapesWithSheetsChartResponse = v.InferOutput<
  typeof ReplaceAllShapesWithSheetsChartResponseSchema
>

export const ReplaceAllTextResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        occurrencesChanged: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of occurrences changed by replacing all text.'),
        ),
      }),
    ),
    v.description('The result of replacing text.'),
  ),
  v.metadata({ ref: 'ReplaceAllTextResponse' }),
)

export type ReplaceAllTextResponse = v.InferOutput<typeof ReplaceAllTextResponseSchema>

export const ResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createImage: v.pipe(
          CreateImageResponseSchema,
          v.description('The result of creating an image.'),
        ),
        createLine: v.pipe(
          CreateLineResponseSchema,
          v.description('The result of creating a line.'),
        ),
        createShape: v.pipe(
          CreateShapeResponseSchema,
          v.description('The result of creating a shape.'),
        ),
        createSheetsChart: v.pipe(
          CreateSheetsChartResponseSchema,
          v.description('The result of creating a Google Sheets chart.'),
        ),
        createSlide: v.pipe(
          CreateSlideResponseSchema,
          v.description('The result of creating a slide.'),
        ),
        createTable: v.pipe(
          CreateTableResponseSchema,
          v.description('The result of creating a table.'),
        ),
        createVideo: v.pipe(
          CreateVideoResponseSchema,
          v.description('The result of creating a video.'),
        ),
        duplicateObject: v.pipe(
          DuplicateObjectResponseSchema,
          v.description('The result of duplicating an object.'),
        ),
        groupObjects: v.pipe(
          GroupObjectsResponseSchema,
          v.description('The result of grouping objects.'),
        ),
        replaceAllShapesWithImage: v.pipe(
          ReplaceAllShapesWithImageResponseSchema,
          v.description('The result of replacing all shapes matching some criteria with an image.'),
        ),
        replaceAllShapesWithSheetsChart: v.pipe(
          ReplaceAllShapesWithSheetsChartResponseSchema,
          v.description(
            'The result of replacing all shapes matching some criteria with a Google Sheets chart.',
          ),
        ),
        replaceAllText: v.pipe(
          ReplaceAllTextResponseSchema,
          v.description('The result of replacing text.'),
        ),
      }),
    ),
    v.description('A single response from an update.'),
  ),
  v.metadata({ ref: 'Response' }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const BatchUpdatePresentationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        presentationId: v.pipe(
          v.string(),
          v.description('The presentation the updates were applied to.'),
        ),
        replies: v.pipe(
          v.array(ResponseSchema),
          v.description(
            'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
          ),
        ),
        writeControl: v.pipe(
          WriteControlSchema,
          v.description('The updated write control after applying the request.'),
        ),
      }),
    ),
    v.description('Response message from a batch update.'),
  ),
  v.metadata({ ref: 'BatchUpdatePresentationResponse' }),
)

export type BatchUpdatePresentationResponse = v.InferOutput<
  typeof BatchUpdatePresentationResponseSchema
>

export const PresentationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        layouts: v.pipe(
          v.array(PageSchema),
          v.description(
            'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
          ),
        ),
        locale: v.pipe(
          v.string(),
          v.description('The locale of the presentation, as an IETF BCP 47 language tag.'),
        ),
        masters: v.pipe(
          v.array(PageSchema),
          v.description(
            'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
          ),
        ),
        notesMaster: v.pipe(
          PageSchema,
          v.description(
            'The notes master in the presentation. It serves three purposes: - Placeholder shapes on a notes master contain the default text styles and shape properties of all placeholder shapes on notes pages. Specifically, a `SLIDE_IMAGE` placeholder shape contains the slide thumbnail, and a `BODY` placeholder shape contains the speaker notes. - The notes master page properties define the common page properties inherited by all notes pages. - Any other shapes on the notes master appear on all notes pages. The notes master is read-only.',
          ),
        ),
        pageSize: v.pipe(SizeSchema, v.description('The size of pages in the presentation.')),
        presentationId: v.pipe(v.string(), v.description('The ID of the presentation.')),
        revisionId: v.pipe(
          v.string(),
          v.description(
            "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
          ),
        ),
        slides: v.pipe(
          v.array(PageSchema),
          v.description(
            'The slides in the presentation. A slide inherits properties from a slide layout.',
          ),
        ),
        title: v.pipe(v.string(), v.description('The title of the presentation.')),
      }),
    ),
    v.description('A Google Slides presentation.'),
  ),
  v.metadata({ ref: 'Presentation' }),
)

export type Presentation = v.InferOutput<typeof PresentationSchema>

export const ThumbnailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentUrl: v.pipe(
          v.string(),
          v.description(
            "The content URL of the thumbnail image. The URL to the image has a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change. The mime type of the thumbnail image is the same as specified in the `GetPageThumbnailRequest`.",
          ),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The positive height in pixels of the thumbnail image.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The positive width in pixels of the thumbnail image.'),
        ),
      }),
    ),
    v.description('The thumbnail of a page.'),
  ),
  v.metadata({ ref: 'Thumbnail' }),
)

export type Thumbnail = v.InferOutput<typeof ThumbnailSchema>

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
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/presentations':
          'See, edit, create, and delete all your Google Slides presentations',
        'https://www.googleapis.com/auth/presentations.readonly':
          'See all your Google Slides presentations',
        'https://www.googleapis.com/auth/spreadsheets':
          'See, edit, create, and delete all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/spreadsheets.readonly':
          'See all your Google Sheets spreadsheets',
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
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/presentations':
          'See, edit, create, and delete all your Google Slides presentations',
        'https://www.googleapis.com/auth/presentations.readonly':
          'See all your Google Slides presentations',
        'https://www.googleapis.com/auth/spreadsheets':
          'See, edit, create, and delete all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/spreadsheets.readonly':
          'See all your Google Sheets spreadsheets',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
