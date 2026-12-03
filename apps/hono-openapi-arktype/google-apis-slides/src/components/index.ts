import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AffineTransformSchema = type({
  'scaleX?': type('number').describe('The X coordinate scaling element.'),
  'scaleY?': type('number').describe('The Y coordinate scaling element.'),
  'shearX?': type('number').describe('The X coordinate shearing element.'),
  'shearY?': type('number').describe('The Y coordinate shearing element.'),
  'translateX?': type('number').describe('The X coordinate translation element.'),
  'translateY?': type('number').describe('The Y coordinate translation element.'),
  'unit?': type("'UNIT_UNSPECIFIED' | 'EMU' | 'PT'").describe('The units for translate elements.'),
})
  .describe(
    "AffineTransform uses a 3x3 matrix with an implied last row of [ 0 0 1 ] to transform source coordinates (x,y) into destination coordinates (x', y') according to: x' x = shear_y scale_y translate_y 1 [ 1 ] After transformation, x' = scale_x * x + shear_x * y + translate_x; y' = scale_y * y + shear_y * x + translate_y; This message is therefore composed of these six matrix elements.",
  )
  .configure({ ref: 'AffineTransform' })

export type AffineTransform = typeof AffineTransformSchema.infer

export const RgbColorSchema = type({
  'blue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The blue component of the color, from 0.0 to 1.0.'),
  'green?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The green component of the color, from 0.0 to 1.0.'),
  'red?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The red component of the color, from 0.0 to 1.0.'),
})
  .describe('An RGB color.')
  .configure({ ref: 'RgbColor' })

export type RgbColor = typeof RgbColorSchema.infer

export const OpaqueColorSchema = type({
  'rgbColor?': RgbColorSchema.describe('An opaque RGB color.'),
  'themeColor?': type
    .enumerated(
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
    )
    .describe('An opaque theme color.'),
})
  .describe('A themeable solid color value.')
  .configure({ ref: 'OpaqueColor' })

export type OpaqueColor = typeof OpaqueColorSchema.infer

export const OptionalColorSchema = type({
  'opaqueColor?': OpaqueColorSchema.describe(
    'If set, this will be used as an opaque color. If unset, this represents a transparent color.',
  ),
})
  .describe('A color that can either be fully opaque or fully transparent.')
  .configure({ ref: 'OptionalColor' })

export type OptionalColor = typeof OptionalColorSchema.infer

export const DimensionSchema = type({
  'magnitude?': type('number').describe('The magnitude.'),
  'unit?': type("'UNIT_UNSPECIFIED' | 'EMU' | 'PT'").describe('The units for magnitude.'),
})
  .describe('A magnitude in a single direction in the specified units.')
  .configure({ ref: 'Dimension' })

export type Dimension = typeof DimensionSchema.infer

export const LinkSchema = type({
  'pageObjectId?': type('string').describe(
    'If set, indicates this is a link to the specific page in this presentation with this ID. A page with this ID may not exist.',
  ),
  'relativeLink?': type(
    "'RELATIVE_SLIDE_LINK_UNSPECIFIED' | 'NEXT_SLIDE' | 'PREVIOUS_SLIDE' | 'FIRST_SLIDE' | 'LAST_SLIDE'",
  ).describe(
    'If set, indicates this is a link to a slide in this presentation, addressed by its position.',
  ),
  'slideIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If set, indicates this is a link to the slide at this zero-based index in the presentation. There may not be a slide at this index.',
  ),
  'url?': type('string').describe(
    'If set, indicates this is a link to the external web page at this URL.',
  ),
})
  .describe('A hypertext link.')
  .configure({ ref: 'Link' })

export type Link = typeof LinkSchema.infer

export const WeightedFontFamilySchema = type({
  'fontFamily?': type('string').describe(
    'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
  ),
  'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The rendered weight of the text. This field can have any value that is a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. Weights greater than or equal to `700` are considered bold, and weights less than `700`are not bold. The default value is `400` ("normal").',
  ),
})
  .describe('Represents a font family and weight used to style a TextRun.')
  .configure({ ref: 'WeightedFontFamily' })

export type WeightedFontFamily = typeof WeightedFontFamilySchema.infer

export const TextStyleSchema = type({
  'backgroundColor?': OptionalColorSchema.describe(
    'The background color of the text. If set, the color is either opaque or transparent, depending on if the `opaque_color` field in it is set.',
  ),
  'baselineOffset?': type(
    "'BASELINE_OFFSET_UNSPECIFIED' | 'NONE' | 'SUPERSCRIPT' | 'SUBSCRIPT'",
  ).describe(
    "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. The `font_size` itself is not affected by changes in this field.",
  ),
  'bold?': type('boolean').describe('Whether or not the text is rendered as bold.'),
  'fontFamily?': type('string').describe(
    'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`. Some fonts can affect the weight of the text. If an update request specifies values for both `font_family` and `bold`, the explicitly-set `bold` value is used.',
  ),
  'fontSize?': DimensionSchema.describe(
    "The size of the text's font. When read, the `font_size` will specified in points.",
  ),
  'foregroundColor?': OptionalColorSchema.describe(
    'The color of the text itself. If set, the color is either opaque or transparent, depending on if the `opaque_color` field in it is set.',
  ),
  'italic?': type('boolean').describe('Whether or not the text is italicized.'),
  'link?': LinkSchema.describe(
    'The hyperlink destination of the text. If unset, there is no link. Links are not inherited from parent text. Changing the link in an update request causes some other changes to the text style of the range: * When setting a link, the text foreground color will be set to ThemeColorType.HYPERLINK and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults. * Setting a link on a text range that overlaps with an existing link will also update the existing link to point to the new URL. * Links are not settable on newline characters. As a result, setting a link on a text range that crosses a paragraph boundary, such as `"ABC\\n123"`, will separate the newline character(s) into their own text runs. The link will be applied separately to the runs before and after the newline. * Removing a link will update the text style of the range to match the style of the preceding text (or the default text styles if the preceding text is another link) unless different styles are being set in the same request.',
  ),
  'smallCaps?': type('boolean').describe('Whether or not the text is in small capital letters.'),
  'strikethrough?': type('boolean').describe('Whether or not the text is struck through.'),
  'underline?': type('boolean').describe('Whether or not the text is underlined.'),
  'weightedFontFamily?': WeightedFontFamilySchema.describe(
    'The font family and rendered weight of the text. This field is an extension of `font_family` meant to support explicit font weights without breaking backwards compatibility. As such, when reading the style of a range of text, the value of `weighted_font_family#font_family` will always be equal to that of `font_family`. However, when writing, if both fields are included in the field mask (either explicitly or through the wildcard `"*"`), their values are reconciled as follows: * If `font_family` is set and `weighted_font_family` is not, the value of `font_family` is applied with weight `400` ("normal"). * If both fields are set, the value of `font_family` must match that of `weighted_font_family#font_family`. If so, the font family and weight of `weighted_font_family` is applied. Otherwise, a 400 bad request error is returned. * If `weighted_font_family` is set and `font_family` is not, the font family and weight of `weighted_font_family` is applied. * If neither field is set, the font family and weight of the text inherit from the parent. Note that these properties cannot inherit separately from each other. If an update request specifies values for both `weighted_font_family` and `bold`, the `weighted_font_family` is applied first, then `bold`. If `weighted_font_family#weight` is not set, it defaults to `400`. If `weighted_font_family` is set, then `weighted_font_family#font_family` must also be set with a non-empty value. Otherwise, a 400 bad request error is returned.',
  ),
})
  .describe(
    'Represents the styling that can be applied to a TextRun. If this text is contained in a shape with a parent placeholder, then these text styles may be inherited from the parent. Which text styles are inherited depend on the nesting level of lists: * A text run in a paragraph that is not in a list will inherit its text style from the the newline character in the paragraph at the 0 nesting level of the list inside the parent placeholder. * A text run in a paragraph that is in a list will inherit its text style from the newline character in the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited text styles are represented as unset fields in this message. If text is contained in a shape without a parent placeholder, unsetting these fields will revert the style to a value matching the defaults in the Slides editor.',
  )
  .configure({ ref: 'TextStyle' })

export type TextStyle = typeof TextStyleSchema.infer

export const AutoTextSchema = type({
  'content?': type('string').describe('The rendered content of this auto text, if available.'),
  'style?': TextStyleSchema.describe('The styling applied to this auto text.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'SLIDE_NUMBER'").describe('The type of this auto text.'),
})
  .describe('A TextElement kind that represents auto text.')
  .configure({ ref: 'AutoText' })

export type AutoText = typeof AutoTextSchema.infer

export const AutofitSchema = type({
  'autofitType?': type(
    "'AUTOFIT_TYPE_UNSPECIFIED' | 'NONE' | 'TEXT_AUTOFIT' | 'SHAPE_AUTOFIT'",
  ).describe(
    'The autofit type of the shape. If the autofit type is AUTOFIT_TYPE_UNSPECIFIED, the autofit type is inherited from a parent placeholder if it exists. The field is automatically set to NONE if a request is made that might affect text fitting within its bounding text box. In this case the font_scale is applied to the font_size and the line_spacing_reduction is applied to the line_spacing. Both properties are also reset to default values.',
  ),
  'fontScale?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The font scale applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 1. For TEXT_AUTOFIT, this value multiplied by the font_size gives the font size that is rendered in the editor. This property is read-only.',
    ),
  'lineSpacingReduction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The line spacing reduction applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 0. For TEXT_AUTOFIT, this value subtracted from the line_spacing gives the line spacing that is rendered in the editor. This property is read-only.',
    ),
})
  .describe('The autofit properties of a Shape.')
  .configure({ ref: 'Autofit' })

export type Autofit = typeof AutofitSchema.infer

export const SizeSchema = type({
  'height?': DimensionSchema.describe('The height of the object.'),
  'width?': DimensionSchema.describe('The width of the object.'),
})
  .describe('A width and height.')
  .configure({ ref: 'Size' })

export type Size = typeof SizeSchema.infer

export const PageElementPropertiesSchema = type({
  'pageObjectId?': type('string').describe(
    'The object ID of the page where the element is located.',
  ),
  'size?': SizeSchema.describe('The size of the element.'),
  'transform?': AffineTransformSchema.describe('The transform for the element.'),
})
  .describe(
    'Common properties for a page element. Note: When you initially create a PageElement, the API may modify the values of both `size` and `transform`, but the visual size will be unchanged.',
  )
  .configure({ ref: 'PageElementProperties' })

export type PageElementProperties = typeof PageElementPropertiesSchema.infer

export const CreateImageRequestSchema = type({
  'elementProperties?': PageElementPropertiesSchema.describe(
    "The element properties for the image. When the aspect ratio of the provided size does not match the image aspect ratio, the image is scaled and centered with respect to the size in order to maintain the aspect ratio. The provided transform is applied after this operation. The PageElementProperties.size property is optional. If you don't specify the size, the default size of the image is used. The PageElementProperties.transform property is optional. If you don't specify a transform, the image will be placed at the top-left corner of the page.",
  ),
  'objectId?': type('string').describe(
    "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
  ),
  'url?': type('string').describe(
    "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50 MB in size, can't exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF formats. The provided URL must be publicly accessible and up to 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
  ),
})
  .describe('Creates an image.')
  .configure({ ref: 'CreateImageRequest' })

export type CreateImageRequest = typeof CreateImageRequestSchema.infer

export const CreateLineRequestSchema = type({
  'category?': type("'LINE_CATEGORY_UNSPECIFIED' | 'STRAIGHT' | 'BENT' | 'CURVED'").describe(
    "The category of the line to be created. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence. If you do not specify a value for `category`, but specify a value for `line_category`, then the specified `line_category` value is used. If you do not specify either, then STRAIGHT is used.",
  ),
  'elementProperties?': PageElementPropertiesSchema.describe(
    'The element properties for the line.',
  ),
  'lineCategory?': type("'STRAIGHT' | 'BENT' | 'CURVED'").describe(
    "The category of the line to be created. *Deprecated*: use `category` instead. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence.",
  ),
  'objectId?': type('string').describe(
    "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
  ),
})
  .describe('Creates a line.')
  .configure({ ref: 'CreateLineRequest' })

export type CreateLineRequest = typeof CreateLineRequestSchema.infer

export const TableCellLocationSchema = type({
  'columnIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The 0-based column index.',
  ),
  'rowIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The 0-based row index.',
  ),
})
  .describe('A location of a single table cell within a table.')
  .configure({ ref: 'TableCellLocation' })

export type TableCellLocation = typeof TableCellLocationSchema.infer

export const RangeSchema = type({
  'endIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The optional zero-based index of the end of the collection. Required for `FIXED_RANGE` ranges.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The optional zero-based index of the beginning of the collection. Required for `FIXED_RANGE` and `FROM_START_INDEX` ranges.',
  ),
  'type?': type("'RANGE_TYPE_UNSPECIFIED' | 'FIXED_RANGE' | 'FROM_START_INDEX' | 'ALL'").describe(
    'The type of range.',
  ),
})
  .describe('Specifies a contiguous range of an indexed collection, such as characters in text.')
  .configure({ ref: 'Range' })

export type Range = typeof RangeSchema.infer

export const CreateParagraphBulletsRequestSchema = type({
  'bulletPreset?': type(
    "'BULLET_DISC_CIRCLE_SQUARE' | 'BULLET_DIAMONDX_ARROW3D_SQUARE' | 'BULLET_CHECKBOX' | 'BULLET_ARROW_DIAMOND_DISC' | 'BULLET_STAR_CIRCLE_SQUARE' | 'BULLET_ARROW3D_CIRCLE_SQUARE' | 'BULLET_LEFTTRIANGLE_DIAMOND_DISC' | 'BULLET_DIAMONDX_HOLLOWDIAMOND_SQUARE' | 'BULLET_DIAMOND_CIRCLE_SQUARE' | 'NUMBERED_DIGIT_ALPHA_ROMAN' | 'NUMBERED_DIGIT_ALPHA_ROMAN_PARENS' | 'NUMBERED_DIGIT_NESTED' | 'NUMBERED_UPPERALPHA_ALPHA_ROMAN' | 'NUMBERED_UPPERROMAN_UPPERALPHA_DIGIT' | 'NUMBERED_ZERODIGIT_ALPHA_ROMAN'",
  ).describe(
    'The kinds of bullet glyphs to be used. Defaults to the `BULLET_DISC_CIRCLE_SQUARE` preset.',
  ),
  'cellLocation?': TableCellLocationSchema.describe(
    'The optional table cell location if the text to be modified is in a table cell. If present, the object_id must refer to a table.',
  ),
  'objectId?': type('string').describe(
    'The object ID of the shape or table containing the text to add bullets to.',
  ),
  'textRange?': RangeSchema.describe(
    'The range of text to apply the bullet presets to, based on TextElement indexes.',
  ),
})
  .describe(
    'Creates bullets for all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  )
  .configure({ ref: 'CreateParagraphBulletsRequest' })

export type CreateParagraphBulletsRequest = typeof CreateParagraphBulletsRequestSchema.infer

export const CreateShapeRequestSchema = type({
  'elementProperties?': PageElementPropertiesSchema.describe(
    'The element properties for the shape.',
  ),
  'objectId?': type('string').describe(
    'A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
  ),
  'shapeType?': type
    .enumerated(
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
    )
    .describe('The shape type.'),
})
  .describe('Creates a new shape.')
  .configure({ ref: 'CreateShapeRequest' })

export type CreateShapeRequest = typeof CreateShapeRequestSchema.infer

export const CreateSheetsChartRequestSchema = type({
  'chartId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the specific chart in the Google Sheets spreadsheet.',
  ),
  'elementProperties?': PageElementPropertiesSchema.describe(
    'The element properties for the chart. When the aspect ratio of the provided size does not match the chart aspect ratio, the chart is scaled and centered with respect to the size in order to maintain aspect ratio. The provided transform is applied after this operation.',
  ),
  'linkingMode?': type("'NOT_LINKED_IMAGE' | 'LINKED'").describe(
    'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
  ),
  'objectId?': type('string').describe(
    'A user-supplied object ID. If specified, the ID must be unique among all pages and page elements in the presentation. The ID should start with a word character [a-zA-Z0-9_] and then followed by any number of the following characters [a-zA-Z0-9_-:]. The length of the ID should not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
  ),
  'spreadsheetId?': type('string').describe(
    'The ID of the Google Sheets spreadsheet that contains the chart. You might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).',
  ),
})
  .describe(
    'Creates an embedded Google Sheets chart. NOTE: Chart creation requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, drive.file, or drive OAuth scopes.',
  )
  .configure({ ref: 'CreateSheetsChartRequest' })

export type CreateSheetsChartRequest = typeof CreateSheetsChartRequestSchema.infer

export const PlaceholderSchema = type({
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the placeholder. If the same placeholder types are present in the same page, they would have different index values.',
  ),
  'parentObjectId?': type('string').describe(
    "The object ID of this shape's parent placeholder. If unset, the parent placeholder shape does not exist, so the shape does not inherit properties from any other shape.",
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('The type of the placeholder.'),
})
  .describe('The placeholder information that uniquely identifies a placeholder shape.')
  .configure({ ref: 'Placeholder' })

export type Placeholder = typeof PlaceholderSchema.infer

export const LayoutPlaceholderIdMappingSchema = type({
  'layoutPlaceholder?': PlaceholderSchema.describe(
    'The placeholder on a layout that will be applied to a slide. Only type and index are needed. For example, a predefined `TITLE_AND_BODY` layout may usually have a TITLE placeholder with index 0 and a BODY placeholder with index 0.',
  ),
  'layoutPlaceholderObjectId?': type('string').describe(
    'The object ID of the placeholder on a layout that will be applied to a slide.',
  ),
  'objectId?': type('string').describe(
    "A user-supplied object ID for the placeholder identified above that to be created onto a slide. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
  ),
})
  .describe(
    'The user-specified ID mapping for a placeholder that will be created on a slide from a specified layout.',
  )
  .configure({ ref: 'LayoutPlaceholderIdMapping' })

export type LayoutPlaceholderIdMapping = typeof LayoutPlaceholderIdMappingSchema.infer

export const LayoutReferenceSchema = type({
  'layoutId?': type('string').describe(
    'Layout ID: the object ID of one of the layouts in the presentation.',
  ),
  'predefinedLayout?': type(
    "'PREDEFINED_LAYOUT_UNSPECIFIED' | 'BLANK' | 'CAPTION_ONLY' | 'TITLE' | 'TITLE_AND_BODY' | 'TITLE_AND_TWO_COLUMNS' | 'TITLE_ONLY' | 'SECTION_HEADER' | 'SECTION_TITLE_AND_DESCRIPTION' | 'ONE_COLUMN_TEXT' | 'MAIN_POINT' | 'BIG_NUMBER'",
  ).describe('Predefined layout.'),
})
  .describe(
    'Slide layout reference. This may reference either: - A predefined layout - One of the layouts in the presentation.',
  )
  .configure({ ref: 'LayoutReference' })

export type LayoutReference = typeof LayoutReferenceSchema.infer

export const CreateSlideRequestSchema = type({
  'insertionIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The optional zero-based index indicating where to insert the slides. If you don't specify an index, the slide is created at the end.",
  ),
  'objectId?': type('string').describe(
    "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The ID length must be between 5 and 50 characters, inclusive. If you don't specify an ID, a unique one is generated.",
  ),
  'placeholderIdMappings?': type(LayoutPlaceholderIdMappingSchema)
    .array()
    .describe(
      'An optional list of object ID mappings from the placeholder(s) on the layout to the placeholders that are created on the slide from the specified layout. Can only be used when `slide_layout_reference` is specified.',
    ),
  'slideLayoutReference?': LayoutReferenceSchema.describe(
    "Layout reference of the slide to be inserted, based on the *current master*, which is one of the following: - The master of the previous slide index. - The master of the first slide, if the insertion_index is zero. - The first master in the presentation, if there are no slides. If the LayoutReference is not found in the current master, a 400 bad request error is returned. If you don't specify a layout reference, the slide uses the predefined `BLANK` layout.",
  ),
})
  .describe('Creates a slide.')
  .configure({ ref: 'CreateSlideRequest' })

export type CreateSlideRequest = typeof CreateSlideRequestSchema.infer

export const CreateTableRequestSchema = type({
  'columns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of columns in the table.',
  ),
  'elementProperties?': PageElementPropertiesSchema.describe(
    'The element properties for the table. The table will be created at the provided size, subject to a minimum size. If no size is provided, the table will be automatically sized. Table transforms must have a scale of 1 and no shear components. If no transform is provided, the table will be centered on the page.',
  ),
  'objectId?': type('string').describe(
    "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
  ),
  'rows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of rows in the table.',
  ),
})
  .describe('Creates a new table.')
  .configure({ ref: 'CreateTableRequest' })

export type CreateTableRequest = typeof CreateTableRequestSchema.infer

export const CreateVideoRequestSchema = type({
  'elementProperties?': PageElementPropertiesSchema.describe(
    "The element properties for the video. The PageElementProperties.size property is optional. If you don't specify a size, a default size is chosen by the server. The PageElementProperties.transform property is optional. The transform must not have shear components. If you don't specify a transform, the video will be placed at the top left corner of the page.",
  ),
  'id?': type('string').describe(
    "The video source's unique identifier for this video. e.g. For YouTube video https://www.youtube.com/watch?v=7U3axjORYZ0, the ID is 7U3axjORYZ0. For a Google Drive video https://drive.google.com/file/d/1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q the ID is 1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q. To access a Google Drive video file, you might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).",
  ),
  'objectId?': type('string').describe(
    "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
  ),
  'source?': type("'SOURCE_UNSPECIFIED' | 'YOUTUBE' | 'DRIVE'").describe('The video source.'),
})
  .describe(
    'Creates a video. NOTE: Creating a video from Google Drive requires that the requesting app have at least one of the drive, drive.readonly, or drive.file OAuth scopes.',
  )
  .configure({ ref: 'CreateVideoRequest' })

export type CreateVideoRequest = typeof CreateVideoRequestSchema.infer

export const DeleteObjectRequestSchema = type({
  'objectId?': type('string').describe(
    'The object ID of the page or page element to delete. If after a delete operation a group contains only 1 or no page elements, the group is also deleted. If a placeholder is deleted on a layout, any empty inheriting placeholders are also deleted.',
  ),
})
  .describe('Deletes an object, either pages or page elements, from the presentation.')
  .configure({ ref: 'DeleteObjectRequest' })

export type DeleteObjectRequest = typeof DeleteObjectRequestSchema.infer

export const DeleteParagraphBulletsRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The optional table cell location if the text to be modified is in a table cell. If present, the object_id must refer to a table.',
  ),
  'objectId?': type('string').describe(
    'The object ID of the shape or table containing the text to delete bullets from.',
  ),
  'textRange?': RangeSchema.describe(
    'The range of text to delete bullets from, based on TextElement indexes.',
  ),
})
  .describe(
    'Deletes bullets from all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  )
  .configure({ ref: 'DeleteParagraphBulletsRequest' })

export type DeleteParagraphBulletsRequest = typeof DeleteParagraphBulletsRequestSchema.infer

export const DeleteTableColumnRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The reference table cell location from which a column will be deleted. The column this cell spans will be deleted. If this is a merged cell, multiple columns will be deleted. If no columns remain in the table after this deletion, the whole table is deleted.',
  ),
  'tableObjectId?': type('string').describe('The table to delete columns from.'),
})
  .describe('Deletes a column from a table.')
  .configure({ ref: 'DeleteTableColumnRequest' })

export type DeleteTableColumnRequest = typeof DeleteTableColumnRequestSchema.infer

export const DeleteTableRowRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The reference table cell location from which a row will be deleted. The row this cell spans will be deleted. If this is a merged cell, multiple rows will be deleted. If no rows remain in the table after this deletion, the whole table is deleted.',
  ),
  'tableObjectId?': type('string').describe('The table to delete rows from.'),
})
  .describe('Deletes a row from a table.')
  .configure({ ref: 'DeleteTableRowRequest' })

export type DeleteTableRowRequest = typeof DeleteTableRowRequestSchema.infer

export const DeleteTextRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The optional table cell location if the text is to be deleted from a table cell. If present, the object_id must refer to a table.',
  ),
  'objectId?': type('string').describe(
    'The object ID of the shape or table from which the text will be deleted.',
  ),
  'textRange?': RangeSchema.describe(
    'The range of text to delete, based on TextElement indexes. There is always an implicit newline character at the end of a shape\'s or table cell\'s text that cannot be deleted. `Range.Type.ALL` will use the correct bounds, but care must be taken when specifying explicit bounds for range types `FROM_START_INDEX` and `FIXED_RANGE`. For example, if the text is "ABC", followed by an implicit newline, then the maximum value is 2 for `text_range.start_index` and 3 for `text_range.end_index`. Deleting text that crosses a paragraph boundary may result in changes to paragraph styles and lists as the two paragraphs are merged. Ranges that include only one code unit of a surrogate pair are expanded to include both code units.',
  ),
})
  .describe('Deletes text from a shape or a table cell.')
  .configure({ ref: 'DeleteTextRequest' })

export type DeleteTextRequest = typeof DeleteTextRequestSchema.infer

export const DuplicateObjectRequestSchema = type({
  'objectId?': type('string').describe('The ID of the object to duplicate.'),
  'objectIds?': type({ '[string]': 'string' }).describe(
    "The object being duplicated may contain other objects, for example when duplicating a slide or a group page element. This map defines how the IDs of duplicated objects are generated: the keys are the IDs of the original objects and its values are the IDs that will be assigned to the corresponding duplicate object. The ID of the source object's duplicate may be specified in this map as well, using the same value of the `object_id` field as a key and the newly desired ID as the value. All keys must correspond to existing IDs in the presentation. All values must be unique in the presentation and must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the new ID must not be less than 5 or greater than 50. If any IDs of source objects are omitted from the map, a new random ID will be assigned. If the map is empty or unset, all duplicate objects will receive a new random ID.",
  ),
})
  .describe(
    'Duplicates a slide or page element. When duplicating a slide, the duplicate slide will be created immediately following the specified slide. When duplicating a page element, the duplicate will be placed on the same page at the same position as the original.',
  )
  .configure({ ref: 'DuplicateObjectRequest' })

export type DuplicateObjectRequest = typeof DuplicateObjectRequestSchema.infer

export const GroupObjectsRequestSchema = type({
  'childrenObjectIds?': type('string[]').describe(
    'The object IDs of the objects to group. Only page elements can be grouped. There should be at least two page elements on the same page that are not already in another group. Some page elements, such as videos, tables and placeholders cannot be grouped.',
  ),
  'groupObjectId?': type('string').describe(
    "A user-supplied object ID for the group to be created. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
  ),
})
  .describe(
    'Groups objects to create an object group. For example, groups PageElements to create a Group on the same page as all the children.',
  )
  .configure({ ref: 'GroupObjectsRequest' })

export type GroupObjectsRequest = typeof GroupObjectsRequestSchema.infer

export const InsertTableColumnsRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The reference table cell location from which columns will be inserted. A new column will be inserted to the left (or right) of the column where the reference cell is. If the reference cell is a merged cell, a new column will be inserted to the left (or right) of the merged cell.',
  ),
  'insertRight?': type('boolean').describe(
    'Whether to insert new columns to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
  ),
  'number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of columns to be inserted. Maximum 20 per request.',
  ),
  'tableObjectId?': type('string').describe('The table to insert columns into.'),
})
  .describe(
    'Inserts columns into a table. Other columns in the table will be resized to fit the new column.',
  )
  .configure({ ref: 'InsertTableColumnsRequest' })

export type InsertTableColumnsRequest = typeof InsertTableColumnsRequestSchema.infer

export const InsertTableRowsRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The reference table cell location from which rows will be inserted. A new row will be inserted above (or below) the row where the reference cell is. If the reference cell is a merged cell, a new row will be inserted above (or below) the merged cell.',
  ),
  'insertBelow?': type('boolean').describe(
    'Whether to insert new rows below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
  ),
  'number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows to be inserted. Maximum 20 per request.',
  ),
  'tableObjectId?': type('string').describe('The table to insert rows into.'),
})
  .describe('Inserts rows into a table.')
  .configure({ ref: 'InsertTableRowsRequest' })

export type InsertTableRowsRequest = typeof InsertTableRowsRequestSchema.infer

export const InsertTextRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The optional table cell location if the text is to be inserted into a table cell. If present, the object_id must refer to a table.',
  ),
  'insertionIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index where the text will be inserted, in Unicode code units, based on TextElement indexes. The index is zero-based and is computed from the start of the string. The index may be adjusted to prevent insertions inside Unicode grapheme clusters. In these cases, the text will be inserted immediately after the grapheme cluster.',
  ),
  'objectId?': type('string').describe(
    'The object ID of the shape or table where the text will be inserted.',
  ),
  'text?': type('string').describe(
    'The text to be inserted. Inserting a newline character will implicitly create a new ParagraphMarker at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text will be added to the TextRun that exists at the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
  ),
})
  .describe('Inserts text into a shape or a table cell.')
  .configure({ ref: 'InsertTextRequest' })

export type InsertTextRequest = typeof InsertTextRequestSchema.infer

export const TableRangeSchema = type({
  'columnSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The column span of the table range.',
  ),
  'location?': TableCellLocationSchema.describe('The starting location of the table range.'),
  'rowSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The row span of the table range.',
  ),
})
  .describe(
    "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with location = (0, 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  )
  .configure({ ref: 'TableRange' })

export type TableRange = typeof TableRangeSchema.infer

export const MergeTableCellsRequestSchema = type({
  'objectId?': type('string').describe('The object ID of the table.'),
  'tableRange?': TableRangeSchema.describe(
    'The table range specifying which cells of the table to merge. Any text in the cells being merged will be concatenated and stored in the upper-left ("head") cell of the range. If the range is non-rectangular (which can occur in some cases where the range covers cells that are already merged), a 400 bad request error is returned.',
  ),
})
  .describe('Merges cells in a Table.')
  .configure({ ref: 'MergeTableCellsRequest' })

export type MergeTableCellsRequest = typeof MergeTableCellsRequestSchema.infer

export const RefreshSheetsChartRequestSchema = type({
  'objectId?': type('string').describe('The object ID of the chart to refresh.'),
})
  .describe(
    'Refreshes an embedded Google Sheets chart by replacing it with the latest version of the chart from Google Sheets. NOTE: Refreshing charts requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  )
  .configure({ ref: 'RefreshSheetsChartRequest' })

export type RefreshSheetsChartRequest = typeof RefreshSheetsChartRequestSchema.infer

export const SubstringMatchCriteriaSchema = type({
  'matchCase?': type('boolean').describe(
    'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
  ),
  'text?': type('string').describe('The text to search for in the shape or table.'),
})
  .describe('A criteria that matches a specific string of text in a shape or table.')
  .configure({ ref: 'SubstringMatchCriteria' })

export type SubstringMatchCriteria = typeof SubstringMatchCriteriaSchema.infer

export const ReplaceAllShapesWithImageRequestSchema = type({
  'containsText?': SubstringMatchCriteriaSchema.describe(
    'If set, this request will replace all of the shapes that contain the given text.',
  ),
  'imageReplaceMethod?': type(
    "'IMAGE_REPLACE_METHOD_UNSPECIFIED' | 'CENTER_INSIDE' | 'CENTER_CROP'",
  ).describe(
    'The image replace method. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence. If you do not specify a value for `image_replace_method`, but specify a value for `replace_method`, then the specified `replace_method` value is used. If you do not specify either, then CENTER_INSIDE is used.',
  ),
  'imageUrl?': type('string').describe(
    'The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length. The URL itself is saved with the image, and exposed via the Image.source_url field.',
  ),
  'pageObjectIds?': type('string[]').describe(
    "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
  ),
  'replaceMethod?': type("'CENTER_INSIDE' | 'CENTER_CROP'").describe(
    'The replace method. *Deprecated*: use `image_replace_method` instead. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence.',
  ),
})
  .describe(
    'Replaces all shapes that match the given criteria with the provided image. The images replacing the shapes are rectangular after being inserted into the presentation and do not take on the forms of the shapes.',
  )
  .configure({ ref: 'ReplaceAllShapesWithImageRequest' })

export type ReplaceAllShapesWithImageRequest = typeof ReplaceAllShapesWithImageRequestSchema.infer

export const ReplaceAllShapesWithSheetsChartRequestSchema = type({
  'chartId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the specific chart in the Google Sheets spreadsheet.',
  ),
  'containsText?': SubstringMatchCriteriaSchema.describe(
    'The criteria that the shapes must match in order to be replaced. The request will replace all of the shapes that contain the given text.',
  ),
  'linkingMode?': type("'NOT_LINKED_IMAGE' | 'LINKED'").describe(
    'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
  ),
  'pageObjectIds?': type('string[]').describe(
    "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
  ),
  'spreadsheetId?': type('string').describe(
    'The ID of the Google Sheets spreadsheet that contains the chart.',
  ),
})
  .describe(
    'Replaces all shapes that match the given criteria with the provided Google Sheets chart. The chart will be scaled and centered to fit within the bounds of the original shape. NOTE: Replacing shapes with a chart requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  )
  .configure({ ref: 'ReplaceAllShapesWithSheetsChartRequest' })

export type ReplaceAllShapesWithSheetsChartRequest =
  typeof ReplaceAllShapesWithSheetsChartRequestSchema.infer

export const ReplaceAllTextRequestSchema = type({
  'containsText?': SubstringMatchCriteriaSchema.describe(
    'Finds text in a shape matching this substring.',
  ),
  'pageObjectIds?': type('string[]').describe(
    "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes master, or if a page with that object ID doesn't exist in the presentation.",
  ),
  'replaceText?': type('string').describe('The text that will replace the matched text.'),
})
  .describe('Replaces all instances of text matching a criteria with replace text.')
  .configure({ ref: 'ReplaceAllTextRequest' })

export type ReplaceAllTextRequest = typeof ReplaceAllTextRequestSchema.infer

export const ReplaceImageRequestSchema = type({
  'imageObjectId?': type('string').describe(
    'The ID of the existing image that will be replaced. The ID can be retrieved from the response of a get request.',
  ),
  'imageReplaceMethod?': type(
    "'IMAGE_REPLACE_METHOD_UNSPECIFIED' | 'CENTER_INSIDE' | 'CENTER_CROP'",
  ).describe('The replacement method.'),
  'url?': type('string').describe(
    "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URL can't surpass 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
  ),
})
  .describe(
    'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image.',
  )
  .configure({ ref: 'ReplaceImageRequest' })

export type ReplaceImageRequest = typeof ReplaceImageRequestSchema.infer

export const RerouteLineRequestSchema = type({
  'objectId?': type('string').describe(
    'The object ID of the line to reroute. Only a line with a category indicating it is a "connector" can be rerouted. The start and end connections of the line must be on different page elements.',
  ),
})
  .describe(
    "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
  )
  .configure({ ref: 'RerouteLineRequest' })

export type RerouteLineRequest = typeof RerouteLineRequestSchema.infer

export const UngroupObjectsRequestSchema = type({
  'objectIds?': type('string[]').describe(
    'The object IDs of the objects to ungroup. Only groups that are not inside other groups can be ungrouped. All the groups should be on the same page. The group itself is deleted. The visual sizes and positions of all the children are preserved.',
  ),
})
  .describe('Ungroups objects, such as groups.')
  .configure({ ref: 'UngroupObjectsRequest' })

export type UngroupObjectsRequest = typeof UngroupObjectsRequestSchema.infer

export const UnmergeTableCellsRequestSchema = type({
  'objectId?': type('string').describe('The object ID of the table.'),
  'tableRange?': TableRangeSchema.describe(
    'The table range specifying which cells of the table to unmerge. All merged cells in this range will be unmerged, and cells that are already unmerged will not be affected. If the range has no merged cells, the request will do nothing. If there is text in any of the merged cells, the text will remain in the upper-left ("head") cell of the resulting block of unmerged cells.',
  ),
})
  .describe('Unmerges cells in a Table.')
  .configure({ ref: 'UnmergeTableCellsRequest' })

export type UnmergeTableCellsRequest = typeof UnmergeTableCellsRequestSchema.infer

export const CropPropertiesSchema = type({
  'angle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The rotation angle of the crop window around its center, in radians. Rotation angle is applied after the offset.',
    ),
  'bottomOffset?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The offset specifies the bottom edge of the crop rectangle that is located above the original bounding rectangle bottom edge, relative to the object's original height.",
    ),
  'leftOffset?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The offset specifies the left edge of the crop rectangle that is located to the right of the original bounding rectangle left edge, relative to the object's original width.",
    ),
  'rightOffset?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The offset specifies the right edge of the crop rectangle that is located to the left of the original bounding rectangle right edge, relative to the object's original width.",
    ),
  'topOffset?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The offset specifies the top edge of the crop rectangle that is located below the original bounding rectangle top edge, relative to the object's original height.",
    ),
})
  .describe(
    "The crop properties of an object enclosed in a container. For example, an Image. The crop properties is represented by the offsets of four edges which define a crop rectangle. The offsets are measured in percentage from the corresponding edges of the object's original bounding rectangle towards inside, relative to the object's original dimensions. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the object's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the object's original bounding rectangle. - If the left edge of the crop rectangle is on the right side of its right edge, the object will be flipped horizontally. - If the top edge of the crop rectangle is below its bottom edge, the object will be flipped vertically. - If all offsets and rotation angle is 0, the object is not cropped. After cropping, the content in the crop rectangle will be stretched to fit its container.",
  )
  .configure({ ref: 'CropProperties' })

export type CropProperties = typeof CropPropertiesSchema.infer

export const SolidFillSchema = type({
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The fraction of this `color` that should be applied to the pixel. That is, the final pixel color is defined by the equation: pixel color = alpha * (color) + (1.0 - alpha) * (background color) This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color.',
    ),
  'color?': OpaqueColorSchema.describe('The color value of the solid fill.'),
})
  .describe(
    'A solid color fill. The page or page element is filled entirely with the specified color value. If any field is unset, its value may be inherited from a parent placeholder if it exists.',
  )
  .configure({ ref: 'SolidFill' })

export type SolidFill = typeof SolidFillSchema.infer

export const OutlineFillSchema = type({
  'solidFill?': SolidFillSchema.describe('Solid color fill.'),
})
  .describe('The fill of the outline.')
  .configure({ ref: 'OutlineFill' })

export type OutlineFill = typeof OutlineFillSchema.infer

export const OutlineSchema = type({
  'dashStyle?': type(
    "'DASH_STYLE_UNSPECIFIED' | 'SOLID' | 'DOT' | 'DASH' | 'DASH_DOT' | 'LONG_DASH' | 'LONG_DASH_DOT'",
  ).describe('The dash style of the outline.'),
  'outlineFill?': OutlineFillSchema.describe('The fill of the outline.'),
  'propertyState?': type("'RENDERED' | 'NOT_RENDERED' | 'INHERIT'").describe(
    'The outline property state. Updating the outline on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no outline on a page element, set this field to `NOT_RENDERED`. In this case, any other outline fields set in the same request will be ignored.',
  ),
  'weight?': DimensionSchema.describe('The thickness of the outline.'),
})
  .describe(
    'The outline of a PageElement. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  )
  .configure({ ref: 'Outline' })

export type Outline = typeof OutlineSchema.infer

export const ColorStopSchema = type({
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The alpha value of this color in the gradient band. Defaults to 1.0, fully opaque.'),
  'color?': OpaqueColorSchema.describe('The color of the gradient stop.'),
  'position?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The relative position of the color stop in the gradient band measured in percentage. The value should be in the interval [0.0, 1.0].',
    ),
})
  .describe('A color and position in a gradient band.')
  .configure({ ref: 'ColorStop' })

export type ColorStop = typeof ColorStopSchema.infer

export const RecolorSchema = type({
  'name?': type
    .enumerated(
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
    )
    .describe(
      "The name of the recolor effect. The name is determined from the `recolor_stops` by matching the gradient against the colors in the page's current color scheme. This property is read-only.",
    ),
  'recolorStops?': type(ColorStopSchema)
    .array()
    .describe(
      'The recolor effect is represented by a gradient, which is a list of color stops. The colors in the gradient will replace the corresponding colors at the same position in the color palette and apply to the image. This property is read-only.',
    ),
})
  .describe('A recolor effect applied on an image.')
  .configure({ ref: 'Recolor' })

export type Recolor = typeof RecolorSchema.infer

export const ShadowSchema = type({
  'alignment?': type(
    "'RECTANGLE_POSITION_UNSPECIFIED' | 'TOP_LEFT' | 'TOP_CENTER' | 'TOP_RIGHT' | 'LEFT_CENTER' | 'CENTER' | 'RIGHT_CENTER' | 'BOTTOM_LEFT' | 'BOTTOM_CENTER' | 'BOTTOM_RIGHT'",
  ).describe(
    'The alignment point of the shadow, that sets the origin for translate, scale and skew of the shadow. This property is read-only.',
  ),
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("The alpha of the shadow's color, from 0.0 to 1.0."),
  'blurRadius?': DimensionSchema.describe(
    'The radius of the shadow blur. The larger the radius, the more diffuse the shadow becomes.',
  ),
  'color?': OpaqueColorSchema.describe('The shadow color value.'),
  'propertyState?': type("'RENDERED' | 'NOT_RENDERED' | 'INHERIT'").describe(
    'The shadow property state. Updating the shadow on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no shadow on a page element, set this field to `NOT_RENDERED`. In this case, any other shadow fields set in the same request will be ignored.',
  ),
  'rotateWithShape?': type('boolean').describe(
    'Whether the shadow should rotate with the shape. This property is read-only.',
  ),
  'transform?': AffineTransformSchema.describe(
    'Transform that encodes the translate, scale, and skew of the shadow, relative to the alignment position.',
  ),
  'type?': type("'SHADOW_TYPE_UNSPECIFIED' | 'OUTER'").describe(
    'The type of the shadow. This property is read-only.',
  ),
})
  .describe(
    'The shadow properties of a page element. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  )
  .configure({ ref: 'Shadow' })

export type Shadow = typeof ShadowSchema.infer

export const ImagePropertiesSchema = type({
  'brightness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
    ),
  'contrast?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
    ),
  'cropProperties?': CropPropertiesSchema.describe(
    'The crop properties of the image. If not set, the image is not cropped. This property is read-only.',
  ),
  'link?': LinkSchema.describe(
    'The hyperlink destination of the image. If unset, there is no link.',
  ),
  'outline?': OutlineSchema.describe(
    'The outline of the image. If not set, the image has no outline.',
  ),
  'recolor?': RecolorSchema.describe(
    'The recolor effect of the image. If not set, the image is not recolored. This property is read-only.',
  ),
  'shadow?': ShadowSchema.describe(
    'The shadow of the image. If not set, the image has no shadow. This property is read-only.',
  ),
  'transparency?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means completely transparent. This property is read-only.',
    ),
})
  .describe('The properties of the Image.')
  .configure({ ref: 'ImageProperties' })

export type ImageProperties = typeof ImagePropertiesSchema.infer

export const UpdateImagePropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `imageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the image outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'imageProperties?': ImagePropertiesSchema.describe('The image properties to update.'),
  'objectId?': type('string').describe('The object ID of the image the updates are applied to.'),
})
  .describe('Update the properties of an Image.')
  .configure({ ref: 'UpdateImagePropertiesRequest' })

export type UpdateImagePropertiesRequest = typeof UpdateImagePropertiesRequestSchema.infer

export const UpdateLineCategoryRequestSchema = type({
  'lineCategory?': type("'LINE_CATEGORY_UNSPECIFIED' | 'STRAIGHT' | 'BENT' | 'CURVED'").describe(
    "The line category to update to. The exact line type is determined based on the category to update to and how it's routed to connect to other page elements.",
  ),
  'objectId?': type('string').describe(
    'The object ID of the line the update is applied to. Only a line with a category indicating it is a "connector" can be updated. The line may be rerouted after updating its category.',
  ),
})
  .describe('Updates the category of a line.')
  .configure({ ref: 'UpdateLineCategoryRequest' })

export type UpdateLineCategoryRequest = typeof UpdateLineCategoryRequestSchema.infer

export const LineConnectionSchema = type({
  'connectedObjectId?': type('string').describe(
    'The object ID of the connected page element. Some page elements, such as groups, tables, and lines do not have connection sites and therefore cannot be connected to a connector line.',
  ),
  'connectionSiteIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The index of the connection site on the connected page element. In most cases, it corresponds to the predefined connection site index from the ECMA-376 standard. More information on those connection sites can be found in the description of the "cnx" attribute in section 20.1.9.9 and Annex H. "Predefined DrawingML Shape and Text Geometries" of "Office Open XML File Formats-Fundamentals and Markup Language Reference", part 1 of [ECMA-376 5th edition] (http://www.ecma-international.org/publications/standards/Ecma-376.htm). The position of each connection site can also be viewed from Slides editor.',
  ),
})
  .describe('The properties for one end of a Line connection.')
  .configure({ ref: 'LineConnection' })

export type LineConnection = typeof LineConnectionSchema.infer

export const LineFillSchema = type({ 'solidFill?': SolidFillSchema.describe('Solid color fill.') })
  .describe('The fill of the line.')
  .configure({ ref: 'LineFill' })

export type LineFill = typeof LineFillSchema.infer

export const LinePropertiesSchema = type({
  'dashStyle?': type(
    "'DASH_STYLE_UNSPECIFIED' | 'SOLID' | 'DOT' | 'DASH' | 'DASH_DOT' | 'LONG_DASH' | 'LONG_DASH_DOT'",
  ).describe('The dash style of the line.'),
  'endArrow?': type(
    "'ARROW_STYLE_UNSPECIFIED' | 'NONE' | 'STEALTH_ARROW' | 'FILL_ARROW' | 'FILL_CIRCLE' | 'FILL_SQUARE' | 'FILL_DIAMOND' | 'OPEN_ARROW' | 'OPEN_CIRCLE' | 'OPEN_SQUARE' | 'OPEN_DIAMOND'",
  ).describe('The style of the arrow at the end of the line.'),
  'endConnection?': LineConnectionSchema.describe(
    'The connection at the end of the line. If unset, there is no connection. Only lines with a Type indicating it is a "connector" can have an `end_connection`.',
  ),
  'lineFill?': LineFillSchema.describe(
    'The fill of the line. The default line fill matches the defaults for new lines created in the Slides editor.',
  ),
  'link?': LinkSchema.describe(
    'The hyperlink destination of the line. If unset, there is no link.',
  ),
  'startArrow?': type(
    "'ARROW_STYLE_UNSPECIFIED' | 'NONE' | 'STEALTH_ARROW' | 'FILL_ARROW' | 'FILL_CIRCLE' | 'FILL_SQUARE' | 'FILL_DIAMOND' | 'OPEN_ARROW' | 'OPEN_CIRCLE' | 'OPEN_SQUARE' | 'OPEN_DIAMOND'",
  ).describe('The style of the arrow at the beginning of the line.'),
  'startConnection?': LineConnectionSchema.describe(
    'The connection at the beginning of the line. If unset, there is no connection. Only lines with a Type indicating it is a "connector" can have a `start_connection`.',
  ),
  'weight?': DimensionSchema.describe('The thickness of the line.'),
})
  .describe(
    'The properties of the Line. When unset, these fields default to values that match the appearance of new lines created in the Slides editor.',
  )
  .configure({ ref: 'LineProperties' })

export type LineProperties = typeof LinePropertiesSchema.infer

export const UpdateLinePropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `lineProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the line solid fill color, set `fields` to `"lineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'lineProperties?': LinePropertiesSchema.describe('The line properties to update.'),
  'objectId?': type('string').describe('The object ID of the line the update is applied to.'),
})
  .describe('Updates the properties of a Line.')
  .configure({ ref: 'UpdateLinePropertiesRequest' })

export type UpdateLinePropertiesRequest = typeof UpdateLinePropertiesRequestSchema.infer

export const UpdatePageElementAltTextRequestSchema = type({
  'description?': type('string').describe(
    'The updated alt text description of the page element. If unset the existing value will be maintained. The description is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
  ),
  'objectId?': type('string').describe(
    'The object ID of the page element the updates are applied to.',
  ),
  'title?': type('string').describe(
    'The updated alt text title of the page element. If unset the existing value will be maintained. The title is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
  ),
})
  .describe('Updates the alt text title and/or description of a page element.')
  .configure({ ref: 'UpdatePageElementAltTextRequest' })

export type UpdatePageElementAltTextRequest = typeof UpdatePageElementAltTextRequestSchema.infer

export const UpdatePageElementTransformRequestSchema = type({
  'applyMode?': type("'APPLY_MODE_UNSPECIFIED' | 'RELATIVE' | 'ABSOLUTE'").describe(
    'The apply mode of the transform update.',
  ),
  'objectId?': type('string').describe('The object ID of the page element to update.'),
  'transform?': AffineTransformSchema.describe(
    'The input transform matrix used to update the page element.',
  ),
})
  .describe(
    'Updates the transform of a page element. Updating the transform of a group will change the absolute transform of the page elements in that group, which can change their visual appearance. See the documentation for PageElement.transform for more details.',
  )
  .configure({ ref: 'UpdatePageElementTransformRequest' })

export type UpdatePageElementTransformRequest = typeof UpdatePageElementTransformRequestSchema.infer

export const UpdatePageElementsZOrderRequestSchema = type({
  'operation?': type(
    "'Z_ORDER_OPERATION_UNSPECIFIED' | 'BRING_TO_FRONT' | 'BRING_FORWARD' | 'SEND_BACKWARD' | 'SEND_TO_BACK'",
  ).describe(
    'The Z-order operation to apply on the page elements. When applying the operation on multiple page elements, the relative Z-orders within these page elements before the operation is maintained.',
  ),
  'pageElementObjectIds?': type('string[]').describe(
    'The object IDs of the page elements to update. All the page elements must be on the same page and must not be grouped.',
  ),
})
  .describe(
    'Updates the Z-order of page elements. Z-order is an ordering of the elements on the page from back to front. The page element in the front may cover the elements that are behind it.',
  )
  .configure({ ref: 'UpdatePageElementsZOrderRequest' })

export type UpdatePageElementsZOrderRequest = typeof UpdatePageElementsZOrderRequestSchema.infer

export const ThemeColorPairSchema = type({
  'color?': RgbColorSchema.describe(
    'The concrete color corresponding to the theme color type above.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('The type of the theme color.'),
})
  .describe('A pair mapping a theme color type to the concrete color it represents.')
  .configure({ ref: 'ThemeColorPair' })

export type ThemeColorPair = typeof ThemeColorPairSchema.infer

export const ColorSchemeSchema = type({
  'colors?': type(ThemeColorPairSchema)
    .array()
    .describe('The ThemeColorType and corresponding concrete color pairs.'),
})
  .describe('The palette of predefined colors for a page.')
  .configure({ ref: 'ColorScheme' })

export type ColorScheme = typeof ColorSchemeSchema.infer

export const StretchedPictureFillSchema = type({
  'contentUrl?': type('string').describe(
    "Reading the content_url: An URL to a picture with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the picture as the original requester. Access to the picture may be lost if the presentation's sharing settings change. Writing the content_url: The picture is fetched once at insertion time and a copy is stored for display inside the presentation. Pictures must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length.",
  ),
  'size?': SizeSchema.describe('The original size of the picture fill. This field is read-only.'),
})
  .describe(
    'The stretched picture fill. The page or page element is filled entirely with the specified picture. The picture is stretched to fit its container.',
  )
  .configure({ ref: 'StretchedPictureFill' })

export type StretchedPictureFill = typeof StretchedPictureFillSchema.infer

export const PageBackgroundFillSchema = type({
  'propertyState?': type("'RENDERED' | 'NOT_RENDERED' | 'INHERIT'").describe(
    'The background fill property state. Updating the fill on a page will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a page, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
  ),
  'solidFill?': SolidFillSchema.describe('Solid color fill.'),
  'stretchedPictureFill?': StretchedPictureFillSchema.describe('Stretched picture fill.'),
})
  .describe('The page background fill.')
  .configure({ ref: 'PageBackgroundFill' })

export type PageBackgroundFill = typeof PageBackgroundFillSchema.infer

export const PagePropertiesSchema = type({
  'colorScheme?': ColorSchemeSchema.describe(
    'The color scheme of the page. If unset, the color scheme is inherited from a parent page. If the page has no parent, the color scheme uses a default Slides color scheme, matching the defaults in the Slides editor. Only the concrete colors of the first 12 ThemeColorTypes are editable. In addition, only the color scheme on `Master` pages can be updated. To update the field, a color scheme containing mappings from all the first 12 ThemeColorTypes to their concrete colors must be provided. Colors for the remaining ThemeColorTypes will be ignored.',
  ),
  'pageBackgroundFill?': PageBackgroundFillSchema.describe(
    'The background fill of the page. If unset, the background fill is inherited from a parent page if it exists. If the page has no parent, then the background fill defaults to the corresponding fill in the Slides editor.',
  ),
})
  .describe(
    'The properties of the Page. The page will inherit properties from the parent page. Depending on the page type the hierarchy is defined in either SlideProperties or LayoutProperties.',
  )
  .configure({ ref: 'PageProperties' })

export type PageProperties = typeof PagePropertiesSchema.infer

export const UpdatePagePropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `pageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the page background solid fill color, set `fields` to `"pageBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'objectId?': type('string').describe('The object ID of the page the update is applied to.'),
  'pageProperties?': PagePropertiesSchema.describe('The page properties to update.'),
})
  .describe('Updates the properties of a Page.')
  .configure({ ref: 'UpdatePagePropertiesRequest' })

export type UpdatePagePropertiesRequest = typeof UpdatePagePropertiesRequestSchema.infer

export const ParagraphStyleSchema = type({
  'alignment?': type("'ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END' | 'JUSTIFIED'").describe(
    'The text alignment for this paragraph.',
  ),
  'direction?': type("'TEXT_DIRECTION_UNSPECIFIED' | 'LEFT_TO_RIGHT' | 'RIGHT_TO_LEFT'").describe(
    'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since text direction is not inherited.',
  ),
  'indentEnd?': DimensionSchema.describe(
    'The amount indentation for the paragraph on the side that corresponds to the end of the text, based on the current text direction. If unset, the value is inherited from the parent.',
  ),
  'indentFirstLine?': DimensionSchema.describe(
    'The amount of indentation for the start of the first line of the paragraph. If unset, the value is inherited from the parent.',
  ),
  'indentStart?': DimensionSchema.describe(
    'The amount indentation for the paragraph on the side that corresponds to the start of the text, based on the current text direction. If unset, the value is inherited from the parent.',
  ),
  'lineSpacing?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
    ),
  'spaceAbove?': DimensionSchema.describe(
    'The amount of extra space above the paragraph. If unset, the value is inherited from the parent.',
  ),
  'spaceBelow?': DimensionSchema.describe(
    'The amount of extra space below the paragraph. If unset, the value is inherited from the parent.',
  ),
  'spacingMode?': type("'SPACING_MODE_UNSPECIFIED' | 'NEVER_COLLAPSE' | 'COLLAPSE_LISTS'").describe(
    'The spacing mode for the paragraph.',
  ),
})
  .describe(
    'Styles that apply to a whole paragraph. If this text is contained in a shape with a parent placeholder, then these paragraph styles may be inherited from the parent. Which paragraph styles are inherited depend on the nesting level of lists: * A paragraph not in a list will inherit its paragraph style from the paragraph at the 0 nesting level of the list inside the parent placeholder. * A paragraph in a list will inherit its paragraph style from the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited paragraph styles are represented as unset fields in this message.',
  )
  .configure({ ref: 'ParagraphStyle' })

export type ParagraphStyle = typeof ParagraphStyleSchema.infer

export const UpdateParagraphStyleRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The location of the cell in the table containing the paragraph(s) to style. If `object_id` refers to a table, `cell_location` must have a value. Otherwise, it must not.',
  ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph alignment, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'objectId?': type('string').describe(
    'The object ID of the shape or table with the text to be styled.',
  ),
  'style?': ParagraphStyleSchema.describe("The paragraph's style."),
  'textRange?': RangeSchema.describe('The range of text containing the paragraph(s) to style.'),
})
  .describe(
    'Updates the styling for all of the paragraphs within a Shape or Table that overlap with the given text index range.',
  )
  .configure({ ref: 'UpdateParagraphStyleRequest' })

export type UpdateParagraphStyleRequest = typeof UpdateParagraphStyleRequestSchema.infer

export const ShapeBackgroundFillSchema = type({
  'propertyState?': type("'RENDERED' | 'NOT_RENDERED' | 'INHERIT'").describe(
    'The background fill property state. Updating the fill on a shape will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a shape, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
  ),
  'solidFill?': SolidFillSchema.describe('Solid color fill.'),
})
  .describe('The shape background fill.')
  .configure({ ref: 'ShapeBackgroundFill' })

export type ShapeBackgroundFill = typeof ShapeBackgroundFillSchema.infer

export const ShapePropertiesSchema = type({
  'autofit?': AutofitSchema.describe(
    'The autofit properties of the shape. This property is only set for shapes that allow text.',
  ),
  'contentAlignment?': type(
    "'CONTENT_ALIGNMENT_UNSPECIFIED' | 'CONTENT_ALIGNMENT_UNSUPPORTED' | 'TOP' | 'MIDDLE' | 'BOTTOM'",
  ).describe(
    'The alignment of the content in the shape. If unspecified, the alignment is inherited from a parent placeholder if it exists. If the shape has no parent, the default alignment matches the alignment for new shapes created in the Slides editor.',
  ),
  'link?': LinkSchema.describe(
    'The hyperlink destination of the shape. If unset, there is no link. Links are not inherited from parent placeholders.',
  ),
  'outline?': OutlineSchema.describe(
    'The outline of the shape. If unset, the outline is inherited from a parent placeholder if it exists. If the shape has no parent, then the default outline depends on the shape type, matching the defaults for new shapes created in the Slides editor.',
  ),
  'shadow?': ShadowSchema.describe(
    'The shadow properties of the shape. If unset, the shadow is inherited from a parent placeholder if it exists. If the shape has no parent, then the default shadow matches the defaults for new shapes created in the Slides editor. This property is read-only.',
  ),
  'shapeBackgroundFill?': ShapeBackgroundFillSchema.describe(
    'The background fill of the shape. If unset, the background fill is inherited from a parent placeholder if it exists. If the shape has no parent, then the default background fill depends on the shape type, matching the defaults for new shapes created in the Slides editor.',
  ),
})
  .describe(
    'The properties of a Shape. If the shape is a placeholder shape as determined by the placeholder field, then these properties may be inherited from a parent placeholder shape. Determining the rendered value of the property depends on the corresponding property_state field value. Any text autofit settings on the shape are automatically deactivated by requests that can impact how text fits in the shape.',
  )
  .configure({ ref: 'ShapeProperties' })

export type ShapeProperties = typeof ShapePropertiesSchema.infer

export const UpdateShapePropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `shapeProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the shape background solid fill color, set `fields` to `"shapeBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'objectId?': type('string').describe('The object ID of the shape the updates are applied to.'),
  'shapeProperties?': ShapePropertiesSchema.describe('The shape properties to update.'),
})
  .describe('Update the properties of a Shape.')
  .configure({ ref: 'UpdateShapePropertiesRequest' })

export type UpdateShapePropertiesRequest = typeof UpdateShapePropertiesRequestSchema.infer

export const LayoutPropertiesSchema = type({
  'displayName?': type('string').describe('The human-readable name of the layout.'),
  'masterObjectId?': type('string').describe(
    'The object ID of the master that this layout is based on.',
  ),
  'name?': type('string').describe('The name of the layout.'),
})
  .describe('The properties of Page are only relevant for pages with page_type LAYOUT.')
  .configure({ ref: 'LayoutProperties' })

export type LayoutProperties = typeof LayoutPropertiesSchema.infer

export const MasterPropertiesSchema = type({
  'displayName?': type('string').describe('The human-readable name of the master.'),
})
  .describe('The properties of Page that are only relevant for pages with page_type MASTER.')
  .configure({ ref: 'MasterProperties' })

export type MasterProperties = typeof MasterPropertiesSchema.infer

export const NotesPropertiesSchema = type({
  'speakerNotesObjectId?': type('string').describe(
    'The object ID of the shape on this notes page that contains the speaker notes for the corresponding slide. The actual shape may not always exist on the notes page. Inserting text using this object ID will automatically create the shape. In this case, the actual shape may have different object ID. The `GetPresentation` or `GetPage` action will always return the latest object ID.',
  ),
})
  .describe('The properties of Page that are only relevant for pages with page_type NOTES.')
  .configure({ ref: 'NotesProperties' })

export type NotesProperties = typeof NotesPropertiesSchema.infer

export const ImageSchema = type({
  'contentUrl?': type('string').describe(
    "An URL to an image with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
  ),
  'imageProperties?': ImagePropertiesSchema.describe('The properties of the image.'),
  'placeholder?': PlaceholderSchema.describe(
    'Placeholders are page elements that inherit from corresponding placeholders on layouts and masters. If set, the image is a placeholder image and any inherited properties can be resolved by looking at the parent placeholder identified by the Placeholder.parent_object_id field.',
  ),
  'sourceUrl?': type('string').describe(
    'The source URL is the URL used to insert the image. The source URL can be empty.',
  ),
})
  .describe('A PageElement kind representing an image.')
  .configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const LineSchema = type({
  'lineCategory?': type("'LINE_CATEGORY_UNSPECIFIED' | 'STRAIGHT' | 'BENT' | 'CURVED'").describe(
    'The category of the line. It matches the `category` specified in CreateLineRequest, and can be updated with UpdateLineCategoryRequest.',
  ),
  'lineProperties?': LinePropertiesSchema.describe('The properties of the line.'),
  'lineType?': type(
    "'TYPE_UNSPECIFIED' | 'STRAIGHT_CONNECTOR_1' | 'BENT_CONNECTOR_2' | 'BENT_CONNECTOR_3' | 'BENT_CONNECTOR_4' | 'BENT_CONNECTOR_5' | 'CURVED_CONNECTOR_2' | 'CURVED_CONNECTOR_3' | 'CURVED_CONNECTOR_4' | 'CURVED_CONNECTOR_5' | 'STRAIGHT_LINE'",
  ).describe('The type of the line.'),
})
  .describe(
    'A PageElement kind representing a non-connector line, straight connector, curved connector, or bent connector.',
  )
  .configure({ ref: 'Line' })

export type Line = typeof LineSchema.infer

export const NestingLevelSchema = type({
  'bulletStyle?': TextStyleSchema.describe('The style of a bullet at this level of nesting.'),
})
  .describe(
    'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  )
  .configure({ ref: 'NestingLevel' })

export type NestingLevel = typeof NestingLevelSchema.infer

export const ListSchema = type({
  'listId?': type('string').describe('The ID of the list.'),
  'nestingLevel?': type({ '[string]': NestingLevelSchema }).describe(
    'A map of nesting levels to the properties of bullets at the associated level. A list has at most nine levels of nesting, so the possible values for the keys of this map are 0 through 8, inclusive.',
  ),
})
  .describe(
    "A List describes the look and feel of bullets belonging to paragraphs associated with a list. A paragraph that is part of a list has an implicit reference to that list's ID.",
  )
  .configure({ ref: 'List' })

export type List = typeof ListSchema.infer

export const BulletSchema = type({
  'bulletStyle?': TextStyleSchema.describe(
    'The paragraph specific text style applied to this bullet.',
  ),
  'glyph?': type('string').describe('The rendered bullet glyph for this paragraph.'),
  'listId?': type('string').describe('The ID of the list this paragraph belongs to.'),
  'nestingLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The nesting level of this paragraph in the list.',
  ),
})
  .describe('Describes the bullet of a paragraph.')
  .configure({ ref: 'Bullet' })

export type Bullet = typeof BulletSchema.infer

export const ParagraphMarkerSchema = type({
  'bullet?': BulletSchema.describe(
    'The bullet for this paragraph. If not present, the paragraph does not belong to a list.',
  ),
  'style?': ParagraphStyleSchema.describe("The paragraph's style"),
})
  .describe('A TextElement kind that represents the beginning of a new paragraph.')
  .configure({ ref: 'ParagraphMarker' })

export type ParagraphMarker = typeof ParagraphMarkerSchema.infer

export const TextRunSchema = type({
  'content?': type('string').describe('The text of this run.'),
  'style?': TextStyleSchema.describe('The styling applied to this run.'),
})
  .describe('A TextElement kind that represents a run of text that all has the same styling.')
  .configure({ ref: 'TextRun' })

export type TextRun = typeof TextRunSchema.infer

export const TextElementSchema = type({
  'autoText?': AutoTextSchema.describe(
    'A TextElement representing a spot in the text that is dynamically replaced with content that can change over time.',
  ),
  'endIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based end index of this text element, exclusive, in Unicode code units.',
  ),
  'paragraphMarker?': ParagraphMarkerSchema.describe(
    "A marker representing the beginning of a new paragraph. The `start_index` and `end_index` of this TextElement represent the range of the paragraph. Other TextElements with an index range contained inside this paragraph's range are considered to be part of this paragraph. The range of indices of two separate paragraphs will never overlap.",
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based start index of this text element, in Unicode code units.',
  ),
  'textRun?': TextRunSchema.describe(
    'A TextElement representing a run of text where all of the characters in the run have the same TextStyle. The `start_index` and `end_index` of TextRuns will always be fully contained in the index range of a single `paragraph_marker` TextElement. In other words, a TextRun will never span multiple paragraphs.',
  ),
})
  .describe(
    'A TextElement describes the content of a range of indices in the text content of a Shape or TableCell.',
  )
  .configure({ ref: 'TextElement' })

export type TextElement = typeof TextElementSchema.infer

export const TextContentSchema = type({
  'lists?': type({ '[string]': ListSchema }).describe(
    'The bulleted lists contained in this text, keyed by list ID.',
  ),
  'textElements?': type(TextElementSchema)
    .array()
    .describe(
      'The text contents broken down into its component parts, including styling information. This property is read-only.',
    ),
})
  .describe(
    'The general text content. The text must reside in a compatible shape (e.g. text box or rectangle) or a table cell in a page.',
  )
  .configure({ ref: 'TextContent' })

export type TextContent = typeof TextContentSchema.infer

export const ShapeSchema = type({
  'placeholder?': PlaceholderSchema.describe(
    'Placeholders are page elements that inherit from corresponding placeholders on layouts and masters. If set, the shape is a placeholder shape and any inherited properties can be resolved by looking at the parent placeholder identified by the Placeholder.parent_object_id field.',
  ),
  'shapeProperties?': ShapePropertiesSchema.describe('The properties of the shape.'),
  'shapeType?': type
    .enumerated(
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
    )
    .describe('The type of the shape.'),
  'text?': TextContentSchema.describe('The text content of the shape.'),
})
  .describe(
    'A PageElement kind representing a generic shape that does not have a more specific classification.',
  )
  .configure({ ref: 'Shape' })

export type Shape = typeof ShapeSchema.infer

export const SheetsChartPropertiesSchema = type({
  'chartImageProperties?': ImagePropertiesSchema.describe(
    'The properties of the embedded chart image.',
  ),
})
  .describe('The properties of the SheetsChart.')
  .configure({ ref: 'SheetsChartProperties' })

export type SheetsChartProperties = typeof SheetsChartPropertiesSchema.infer

export const SheetsChartSchema = type({
  'chartId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the specific chart in the Google Sheets spreadsheet that is embedded.',
  ),
  'contentUrl?': type('string').describe(
    "The URL of an image of the embedded chart, with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
  ),
  'sheetsChartProperties?': SheetsChartPropertiesSchema.describe(
    'The properties of the Sheets chart.',
  ),
  'spreadsheetId?': type('string').describe(
    'The ID of the Google Sheets spreadsheet that contains the source chart.',
  ),
})
  .describe('A PageElement kind representing a linked chart embedded from Google Sheets.')
  .configure({ ref: 'SheetsChart' })

export type SheetsChart = typeof SheetsChartSchema.infer

export const TableBorderFillSchema = type({ 'solidFill?': SolidFillSchema.describe('Solid fill.') })
  .describe('The fill of the border.')
  .configure({ ref: 'TableBorderFill' })

export type TableBorderFill = typeof TableBorderFillSchema.infer

export const TableBorderPropertiesSchema = type({
  'dashStyle?': type(
    "'DASH_STYLE_UNSPECIFIED' | 'SOLID' | 'DOT' | 'DASH' | 'DASH_DOT' | 'LONG_DASH' | 'LONG_DASH_DOT'",
  ).describe('The dash style of the border.'),
  'tableBorderFill?': TableBorderFillSchema.describe('The fill of the table border.'),
  'weight?': DimensionSchema.describe('The thickness of the border.'),
})
  .describe('The border styling properties of the TableBorderCell.')
  .configure({ ref: 'TableBorderProperties' })

export type TableBorderProperties = typeof TableBorderPropertiesSchema.infer

export const TableBorderCellSchema = type({
  'location?': TableCellLocationSchema.describe(
    'The location of the border within the border table.',
  ),
  'tableBorderProperties?': TableBorderPropertiesSchema.describe('The border properties.'),
})
  .describe('The properties of each border cell.')
  .configure({ ref: 'TableBorderCell' })

export type TableBorderCell = typeof TableBorderCellSchema.infer

export const TableBorderRowSchema = type({
  'tableBorderCells?': type(TableBorderCellSchema)
    .array()
    .describe(
      "Properties of each border cell. When a border's adjacent table cells are merged, it is not included in the response.",
    ),
})
  .describe('Contents of each border row in a table.')
  .configure({ ref: 'TableBorderRow' })

export type TableBorderRow = typeof TableBorderRowSchema.infer

export const TableColumnPropertiesSchema = type({
  'columnWidth?': DimensionSchema.describe('Width of a column.'),
})
  .describe('Properties of each column in a table.')
  .configure({ ref: 'TableColumnProperties' })

export type TableColumnProperties = typeof TableColumnPropertiesSchema.infer

export const TableCellBackgroundFillSchema = type({
  'propertyState?': type("'RENDERED' | 'NOT_RENDERED' | 'INHERIT'").describe(
    'The background fill property state. Updating the fill on a table cell will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a table cell, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
  ),
  'solidFill?': SolidFillSchema.describe('Solid color fill.'),
})
  .describe('The table cell background fill.')
  .configure({ ref: 'TableCellBackgroundFill' })

export type TableCellBackgroundFill = typeof TableCellBackgroundFillSchema.infer

export const TableCellPropertiesSchema = type({
  'contentAlignment?': type(
    "'CONTENT_ALIGNMENT_UNSPECIFIED' | 'CONTENT_ALIGNMENT_UNSUPPORTED' | 'TOP' | 'MIDDLE' | 'BOTTOM'",
  ).describe(
    'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Slides editor.',
  ),
  'tableCellBackgroundFill?': TableCellBackgroundFillSchema.describe(
    'The background fill of the table cell. The default fill matches the fill for newly created table cells in the Slides editor.',
  ),
})
  .describe('The properties of the TableCell.')
  .configure({ ref: 'TableCellProperties' })

export type TableCellProperties = typeof TableCellPropertiesSchema.infer

export const TableCellSchema = type({
  'columnSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column span of the cell.',
  ),
  'location?': TableCellLocationSchema.describe('The location of the cell within the table.'),
  'rowSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Row span of the cell.',
  ),
  'tableCellProperties?': TableCellPropertiesSchema.describe('The properties of the table cell.'),
  'text?': TextContentSchema.describe('The text content of the cell.'),
})
  .describe('Properties and contents of each table cell.')
  .configure({ ref: 'TableCell' })

export type TableCell = typeof TableCellSchema.infer

export const TableRowPropertiesSchema = type({
  'minRowHeight?': DimensionSchema.describe(
    "Minimum height of the row. The row will be rendered in the Slides editor at a height equal to or greater than this value in order to show all the text in the row's cell(s).",
  ),
})
  .describe('Properties of each row in a table.')
  .configure({ ref: 'TableRowProperties' })

export type TableRowProperties = typeof TableRowPropertiesSchema.infer

export const TableRowSchema = type({
  'rowHeight?': DimensionSchema.describe('Height of a row.'),
  'tableCells?': type(TableCellSchema)
    .array()
    .describe(
      'Properties and contents of each cell. Cells that span multiple columns are represented only once with a column_span greater than 1. As a result, the length of this collection does not always match the number of columns of the entire table.',
    ),
  'tableRowProperties?': TableRowPropertiesSchema.describe('Properties of the row.'),
})
  .describe('Properties and contents of each row in a table.')
  .configure({ ref: 'TableRow' })

export type TableRow = typeof TableRowSchema.infer

export const TableSchema = type({
  'columns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of columns in the table.',
  ),
  'horizontalBorderRows?': type(TableBorderRowSchema)
    .array()
    .describe(
      "Properties of horizontal cell borders. A table's horizontal cell borders are represented as a grid. The grid has one more row than the number of rows in the table and the same number of columns as the table. For example, if the table is 3 x 3, its horizontal borders will be represented as a grid with 4 rows and 3 columns.",
    ),
  'rows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of rows in the table.',
  ),
  'tableColumns?': type(TableColumnPropertiesSchema).array().describe('Properties of each column.'),
  'tableRows?': type(TableRowSchema)
    .array()
    .describe(
      'Properties and contents of each row. Cells that span multiple rows are contained in only one of these rows and have a row_span greater than 1.',
    ),
  'verticalBorderRows?': type(TableBorderRowSchema)
    .array()
    .describe(
      "Properties of vertical cell borders. A table's vertical cell borders are represented as a grid. The grid has the same number of rows as the table and one more column than the number of columns in the table. For example, if the table is 3 x 3, its vertical borders will be represented as a grid with 3 rows and 4 columns.",
    ),
})
  .describe('A PageElement kind representing a table.')
  .configure({ ref: 'Table' })

export type Table = typeof TableSchema.infer

export const VideoPropertiesSchema = type({
  'autoPlay?': type('boolean').describe(
    'Whether to enable video autoplay when the page is displayed in present mode. Defaults to false.',
  ),
  'end?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    "The time at which to end playback, measured in seconds from the beginning of the video. If set, the end time should be after the start time. If not set or if you set this to a value that exceeds the video's length, the video will be played until its end.",
  ),
  'mute?': type('boolean').describe(
    'Whether to mute the audio during video playback. Defaults to false.',
  ),
  'outline?': OutlineSchema.describe(
    'The outline of the video. The default outline matches the defaults for new videos created in the Slides editor.',
  ),
  'start?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    "The time at which to start playback, measured in seconds from the beginning of the video. If set, the start time should be before the end time. If you set this to a value that exceeds the video's length in seconds, the video will be played from the last second. If not set, the video will be played from the beginning.",
  ),
})
  .describe('The properties of the Video.')
  .configure({ ref: 'VideoProperties' })

export type VideoProperties = typeof VideoPropertiesSchema.infer

export const VideoSchema = type({
  'id?': type('string').describe("The video source's unique identifier for this video."),
  'source?': type("'SOURCE_UNSPECIFIED' | 'YOUTUBE' | 'DRIVE'").describe('The video source.'),
  'url?': type('string').describe(
    'An URL to a video. The URL is valid as long as the source video exists and sharing settings do not change.',
  ),
  'videoProperties?': VideoPropertiesSchema.describe('The properties of the video.'),
})
  .describe('A PageElement kind representing a video.')
  .configure({ ref: 'Video' })

export type Video = typeof VideoSchema.infer

export const WordArtSchema = type({
  'renderedText?': type('string').describe('The text rendered as word art.'),
})
  .describe('A PageElement kind representing word art.')
  .configure({ ref: 'WordArt' })

export type WordArt = typeof WordArtSchema.infer

export const PageElementSchema = scope({
  ImageSchema: ImageSchema,
  LineSchema: LineSchema,
  ShapeSchema: ShapeSchema,
  SheetsChartSchema: SheetsChartSchema,
  SizeSchema: SizeSchema,
  TableSchema: TableSchema,
  AffineTransformSchema: AffineTransformSchema,
  VideoSchema: VideoSchema,
  WordArtSchema: WordArtSchema,
  PageElementSchema: [
    {
      'description?': [
        'string',
        '@',
        'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
      ],
      'elementGroup?': [
        'GroupSchema',
        '@',
        'A collection of page elements joined as a single unit.',
      ],
      'image?': ['ImageSchema', '@', 'An image page element.'],
      'line?': ['LineSchema', '@', 'A line page element.'],
      'objectId?': [
        'string',
        '@',
        'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
      ],
      'shape?': ['ShapeSchema', '@', 'A generic shape.'],
      'sheetsChart?': [
        'SheetsChartSchema',
        '@',
        'A linked chart embedded from Google Sheets. Unlinked charts are represented as images.',
      ],
      'size?': ['SizeSchema', '@', 'The size of the page element.'],
      'table?': ['TableSchema', '@', 'A table page element.'],
      'title?': [
        'string',
        '@',
        'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
      ],
      'transform?': [
        'AffineTransformSchema',
        '@',
        "The transform of the page element. The visual appearance of the page element is determined by its absolute transform. To compute the absolute transform, preconcatenate a page element's transform with the transforms of all of its parent groups. If the page element is not in a group, its absolute transform is the same as the value in this field. The initial transform for the newly created Group is always the identity transform.",
      ],
      'video?': ['VideoSchema', '@', 'A video page element.'],
      'wordArt?': ['WordArtSchema', '@', 'A word art page element.'],
    },
    '@',
    'A visual element rendered on a page.',
  ],
  GroupSchema: [
    {
      'children?': [
        'PageElementSchema[]',
        '@',
        'The collection of elements in the group. The minimum size of a group is 2.',
      ],
    },
    '@',
    'A PageElement kind representing a joined collection of PageElements.',
  ],
})
  .export()
  .PageElementSchema.configure({ ref: 'PageElement' })

export type PageElement = typeof PageElementSchema.infer

export const GroupSchema = scope({
  ImageSchema: ImageSchema,
  LineSchema: LineSchema,
  ShapeSchema: ShapeSchema,
  SheetsChartSchema: SheetsChartSchema,
  SizeSchema: SizeSchema,
  TableSchema: TableSchema,
  AffineTransformSchema: AffineTransformSchema,
  VideoSchema: VideoSchema,
  WordArtSchema: WordArtSchema,
  PageElementSchema: [
    {
      'description?': [
        'string',
        '@',
        'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
      ],
      'elementGroup?': [
        'GroupSchema',
        '@',
        'A collection of page elements joined as a single unit.',
      ],
      'image?': ['ImageSchema', '@', 'An image page element.'],
      'line?': ['LineSchema', '@', 'A line page element.'],
      'objectId?': [
        'string',
        '@',
        'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
      ],
      'shape?': ['ShapeSchema', '@', 'A generic shape.'],
      'sheetsChart?': [
        'SheetsChartSchema',
        '@',
        'A linked chart embedded from Google Sheets. Unlinked charts are represented as images.',
      ],
      'size?': ['SizeSchema', '@', 'The size of the page element.'],
      'table?': ['TableSchema', '@', 'A table page element.'],
      'title?': [
        'string',
        '@',
        'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
      ],
      'transform?': [
        'AffineTransformSchema',
        '@',
        "The transform of the page element. The visual appearance of the page element is determined by its absolute transform. To compute the absolute transform, preconcatenate a page element's transform with the transforms of all of its parent groups. If the page element is not in a group, its absolute transform is the same as the value in this field. The initial transform for the newly created Group is always the identity transform.",
      ],
      'video?': ['VideoSchema', '@', 'A video page element.'],
      'wordArt?': ['WordArtSchema', '@', 'A word art page element.'],
    },
    '@',
    'A visual element rendered on a page.',
  ],
  GroupSchema: [
    {
      'children?': [
        'PageElementSchema[]',
        '@',
        'The collection of elements in the group. The minimum size of a group is 2.',
      ],
    },
    '@',
    'A PageElement kind representing a joined collection of PageElements.',
  ],
})
  .export()
  .GroupSchema.configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const SlidePropertiesSchema = scope({
  LayoutPropertiesSchema: LayoutPropertiesSchema,
  MasterPropertiesSchema: MasterPropertiesSchema,
  NotesPropertiesSchema: NotesPropertiesSchema,
  PageElementSchema: PageElementSchema,
  PagePropertiesSchema: PagePropertiesSchema,
  SlidePropertiesSchema: [
    {
      'isSkipped?': [
        'boolean',
        '@',
        'Whether the slide is skipped in the presentation mode. Defaults to false.',
      ],
      'layoutObjectId?': [
        'string',
        '@',
        'The object ID of the layout that this slide is based on. This property is read-only.',
      ],
      'masterObjectId?': [
        'string',
        '@',
        'The object ID of the master that this slide is based on. This property is read-only.',
      ],
      'notesPage?': [
        'PageSchema',
        '@',
        'The notes page that this slide is associated with. It defines the visual appearance of a notes page when printing or exporting slides with speaker notes. A notes page inherits properties from the notes master. The placeholder shape with type BODY on the notes page contains the speaker notes for this slide. The ID of this shape is identified by the speakerNotesObjectId field. The notes page is read-only except for the text content and styles of the speaker notes shape. This property is read-only.',
      ],
    },
    '@',
    'The properties of Page that are only relevant for pages with page_type SLIDE.',
  ],
  PageSchema: [
    {
      'layoutProperties?': [
        'LayoutPropertiesSchema',
        '@',
        'Layout specific properties. Only set if page_type = LAYOUT.',
      ],
      'masterProperties?': [
        'MasterPropertiesSchema',
        '@',
        'Master specific properties. Only set if page_type = MASTER.',
      ],
      'notesProperties?': [
        'NotesPropertiesSchema',
        '@',
        'Notes specific properties. Only set if page_type = NOTES.',
      ],
      'objectId?': [
        'string',
        '@',
        'The object ID for this page. Object IDs used by Page and PageElement share the same namespace.',
      ],
      'pageElements?': ['PageElementSchema[]', '@', 'The page elements rendered on the page.'],
      'pageProperties?': ['PagePropertiesSchema', '@', 'The properties of the page.'],
      'pageType?': [
        "'SLIDE' | 'MASTER' | 'LAYOUT' | 'NOTES' | 'NOTES_MASTER'",
        '@',
        'The type of the page.',
      ],
      'revisionId?': [
        'string',
        '@',
        "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
      ],
      'slideProperties?': [
        'SlidePropertiesSchema',
        '@',
        'Slide specific properties. Only set if page_type = SLIDE.',
      ],
    },
    '@',
    'A page in a presentation.',
  ],
})
  .export()
  .SlidePropertiesSchema.configure({ ref: 'SlideProperties' })

export type SlideProperties = typeof SlidePropertiesSchema.infer

export const PageSchema = scope({
  LayoutPropertiesSchema: LayoutPropertiesSchema,
  MasterPropertiesSchema: MasterPropertiesSchema,
  NotesPropertiesSchema: NotesPropertiesSchema,
  PageElementSchema: PageElementSchema,
  PagePropertiesSchema: PagePropertiesSchema,
  SlidePropertiesSchema: [
    {
      'isSkipped?': [
        'boolean',
        '@',
        'Whether the slide is skipped in the presentation mode. Defaults to false.',
      ],
      'layoutObjectId?': [
        'string',
        '@',
        'The object ID of the layout that this slide is based on. This property is read-only.',
      ],
      'masterObjectId?': [
        'string',
        '@',
        'The object ID of the master that this slide is based on. This property is read-only.',
      ],
      'notesPage?': [
        'PageSchema',
        '@',
        'The notes page that this slide is associated with. It defines the visual appearance of a notes page when printing or exporting slides with speaker notes. A notes page inherits properties from the notes master. The placeholder shape with type BODY on the notes page contains the speaker notes for this slide. The ID of this shape is identified by the speakerNotesObjectId field. The notes page is read-only except for the text content and styles of the speaker notes shape. This property is read-only.',
      ],
    },
    '@',
    'The properties of Page that are only relevant for pages with page_type SLIDE.',
  ],
  PageSchema: [
    {
      'layoutProperties?': [
        'LayoutPropertiesSchema',
        '@',
        'Layout specific properties. Only set if page_type = LAYOUT.',
      ],
      'masterProperties?': [
        'MasterPropertiesSchema',
        '@',
        'Master specific properties. Only set if page_type = MASTER.',
      ],
      'notesProperties?': [
        'NotesPropertiesSchema',
        '@',
        'Notes specific properties. Only set if page_type = NOTES.',
      ],
      'objectId?': [
        'string',
        '@',
        'The object ID for this page. Object IDs used by Page and PageElement share the same namespace.',
      ],
      'pageElements?': ['PageElementSchema[]', '@', 'The page elements rendered on the page.'],
      'pageProperties?': ['PagePropertiesSchema', '@', 'The properties of the page.'],
      'pageType?': [
        "'SLIDE' | 'MASTER' | 'LAYOUT' | 'NOTES' | 'NOTES_MASTER'",
        '@',
        'The type of the page.',
      ],
      'revisionId?': [
        'string',
        '@',
        "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
      ],
      'slideProperties?': [
        'SlidePropertiesSchema',
        '@',
        'Slide specific properties. Only set if page_type = SLIDE.',
      ],
    },
    '@',
    'A page in a presentation.',
  ],
})
  .export()
  .PageSchema.configure({ ref: 'Page' })

export type Page = typeof PageSchema.infer

export const UpdateSlidePropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root \'slideProperties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update whether a slide is skipped, set `fields` to `"isSkipped"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'objectId?': type('string').describe('The object ID of the slide the update is applied to.'),
  'slideProperties?': SlidePropertiesSchema.describe('The slide properties to update.'),
})
  .describe('Updates the properties of a Slide.')
  .configure({ ref: 'UpdateSlidePropertiesRequest' })

export type UpdateSlidePropertiesRequest = typeof UpdateSlidePropertiesRequestSchema.infer

export const UpdateSlidesPositionRequestSchema = type({
  'insertionIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index where the slides should be inserted, based on the slide arrangement before the move takes place. Must be between zero and the number of slides in the presentation, inclusive.',
  ),
  'slideObjectIds?': type('string[]').describe(
    'The IDs of the slides in the presentation that should be moved. The slides in this list must be in existing presentation order, without duplicates.',
  ),
})
  .describe('Updates the position of slides in the presentation.')
  .configure({ ref: 'UpdateSlidesPositionRequest' })

export type UpdateSlidesPositionRequest = typeof UpdateSlidesPositionRequestSchema.infer

export const UpdateTableBorderPropertiesRequestSchema = type({
  'borderPosition?': type(
    "'ALL' | 'BOTTOM' | 'INNER' | 'INNER_HORIZONTAL' | 'INNER_VERTICAL' | 'LEFT' | 'OUTER' | 'RIGHT' | 'TOP'",
  ).describe(
    'The border position in the table range the updates should apply to. If a border position is not specified, the updates will apply to all borders in the table range.',
  ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `tableBorderProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table border solid fill color, set `fields` to `"tableBorderFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'objectId?': type('string').describe('The object ID of the table.'),
  'tableBorderProperties?': TableBorderPropertiesSchema.describe(
    'The table border properties to update.',
  ),
  'tableRange?': TableRangeSchema.describe(
    'The table range representing the subset of the table to which the updates are applied. If a table range is not specified, the updates will apply to the entire table.',
  ),
})
  .describe('Updates the properties of the table borders in a Table.')
  .configure({ ref: 'UpdateTableBorderPropertiesRequest' })

export type UpdateTableBorderPropertiesRequest =
  typeof UpdateTableBorderPropertiesRequestSchema.infer

export const UpdateTableCellPropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `tableCellProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background solid fill color, set `fields` to `"tableCellBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'objectId?': type('string').describe('The object ID of the table.'),
  'tableCellProperties?': TableCellPropertiesSchema.describe(
    'The table cell properties to update.',
  ),
  'tableRange?': TableRangeSchema.describe(
    'The table range representing the subset of the table to which the updates are applied. If a table range is not specified, the updates will apply to the entire table.',
  ),
})
  .describe('Update the properties of a TableCell.')
  .configure({ ref: 'UpdateTableCellPropertiesRequest' })

export type UpdateTableCellPropertiesRequest = typeof UpdateTableCellPropertiesRequestSchema.infer

export const UpdateTableColumnPropertiesRequestSchema = type({
  'columnIndices?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The list of zero-based indices specifying which columns to update. If no indices are provided, all columns in the table will be updated.',
    ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"column_width"`. If \'"column_width"\' is included in the field mask but the property is left unset, the column width will default to 406,400 EMU (32 points).',
  ),
  'objectId?': type('string').describe('The object ID of the table.'),
  'tableColumnProperties?': TableColumnPropertiesSchema.describe(
    'The table column properties to update. If the value of `table_column_properties#column_width` in the request is less than 406,400 EMU (32 points), a 400 bad request error is returned.',
  ),
})
  .describe('Updates the properties of a Table column.')
  .configure({ ref: 'UpdateTableColumnPropertiesRequest' })

export type UpdateTableColumnPropertiesRequest =
  typeof UpdateTableColumnPropertiesRequestSchema.infer

export const UpdateTableRowPropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `tableRowProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`. If \'"min_row_height"\' is included in the field mask but the property is left unset, the minimum row height will default to 0.',
  ),
  'objectId?': type('string').describe('The object ID of the table.'),
  'rowIndices?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The list of zero-based indices specifying which rows to update. If no indices are provided, all rows in the table will be updated.',
    ),
  'tableRowProperties?': TableRowPropertiesSchema.describe('The table row properties to update.'),
})
  .describe('Updates the properties of a Table row.')
  .configure({ ref: 'UpdateTableRowPropertiesRequest' })

export type UpdateTableRowPropertiesRequest = typeof UpdateTableRowPropertiesRequestSchema.infer

export const UpdateTextStyleRequestSchema = type({
  'cellLocation?': TableCellLocationSchema.describe(
    'The location of the cell in the table containing the text to style. If `object_id` refers to a table, `cell_location` must have a value. Otherwise, it must not.',
  ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'objectId?': type('string').describe(
    'The object ID of the shape or table with the text to be styled.',
  ),
  'style?': TextStyleSchema.describe(
    'The style(s) to set on the text. If the value for a particular style matches that of the parent, that style will be set to inherit. Certain text style changes may cause other changes meant to mirror the behavior of the Slides editor. See the documentation of TextStyle for more information.',
  ),
  'textRange?': RangeSchema.describe(
    "The range of text to style. The range may be extended to include adjacent newlines. If the range fully contains a paragraph belonging to a list, the paragraph's bullet is also updated with the matching text style.",
  ),
})
  .describe('Update the styling of text in a Shape or Table.')
  .configure({ ref: 'UpdateTextStyleRequest' })

export type UpdateTextStyleRequest = typeof UpdateTextStyleRequestSchema.infer

export const UpdateVideoPropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `videoProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the video outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'objectId?': type('string').describe('The object ID of the video the updates are applied to.'),
  'videoProperties?': VideoPropertiesSchema.describe('The video properties to update.'),
})
  .describe('Update the properties of a Video.')
  .configure({ ref: 'UpdateVideoPropertiesRequest' })

export type UpdateVideoPropertiesRequest = typeof UpdateVideoPropertiesRequestSchema.infer

export const RequestSchema = type({
  'createImage?': CreateImageRequestSchema.describe('Creates an image.'),
  'createLine?': CreateLineRequestSchema.describe('Creates a line.'),
  'createParagraphBullets?': CreateParagraphBulletsRequestSchema.describe(
    'Creates bullets for paragraphs.',
  ),
  'createShape?': CreateShapeRequestSchema.describe('Creates a new shape.'),
  'createSheetsChart?': CreateSheetsChartRequestSchema.describe(
    'Creates an embedded Google Sheets chart.',
  ),
  'createSlide?': CreateSlideRequestSchema.describe('Creates a new slide.'),
  'createTable?': CreateTableRequestSchema.describe('Creates a new table.'),
  'createVideo?': CreateVideoRequestSchema.describe('Creates a video.'),
  'deleteObject?': DeleteObjectRequestSchema.describe(
    'Deletes a page or page element from the presentation.',
  ),
  'deleteParagraphBullets?': DeleteParagraphBulletsRequestSchema.describe(
    'Deletes bullets from paragraphs.',
  ),
  'deleteTableColumn?': DeleteTableColumnRequestSchema.describe('Deletes a column from a table.'),
  'deleteTableRow?': DeleteTableRowRequestSchema.describe('Deletes a row from a table.'),
  'deleteText?': DeleteTextRequestSchema.describe('Deletes text from a shape or a table cell.'),
  'duplicateObject?': DuplicateObjectRequestSchema.describe('Duplicates a slide or page element.'),
  'groupObjects?': GroupObjectsRequestSchema.describe('Groups objects, such as page elements.'),
  'insertTableColumns?': InsertTableColumnsRequestSchema.describe('Inserts columns into a table.'),
  'insertTableRows?': InsertTableRowsRequestSchema.describe('Inserts rows into a table.'),
  'insertText?': InsertTextRequestSchema.describe('Inserts text into a shape or table cell.'),
  'mergeTableCells?': MergeTableCellsRequestSchema.describe('Merges cells in a Table.'),
  'refreshSheetsChart?': RefreshSheetsChartRequestSchema.describe(
    'Refreshes a Google Sheets chart.',
  ),
  'replaceAllShapesWithImage?': ReplaceAllShapesWithImageRequestSchema.describe(
    'Replaces all shapes matching some criteria with an image.',
  ),
  'replaceAllShapesWithSheetsChart?': ReplaceAllShapesWithSheetsChartRequestSchema.describe(
    'Replaces all shapes matching some criteria with a Google Sheets chart.',
  ),
  'replaceAllText?': ReplaceAllTextRequestSchema.describe(
    'Replaces all instances of specified text.',
  ),
  'replaceImage?': ReplaceImageRequestSchema.describe(
    'Replaces an existing image with a new image.',
  ),
  'rerouteLine?': RerouteLineRequestSchema.describe(
    "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
  ),
  'ungroupObjects?': UngroupObjectsRequestSchema.describe('Ungroups objects, such as groups.'),
  'unmergeTableCells?': UnmergeTableCellsRequestSchema.describe('Unmerges cells in a Table.'),
  'updateImageProperties?': UpdateImagePropertiesRequestSchema.describe(
    'Updates the properties of an Image.',
  ),
  'updateLineCategory?': UpdateLineCategoryRequestSchema.describe(
    'Updates the category of a line.',
  ),
  'updateLineProperties?': UpdateLinePropertiesRequestSchema.describe(
    'Updates the properties of a Line.',
  ),
  'updatePageElementAltText?': UpdatePageElementAltTextRequestSchema.describe(
    'Updates the alt text title and/or description of a page element.',
  ),
  'updatePageElementTransform?': UpdatePageElementTransformRequestSchema.describe(
    'Updates the transform of a page element.',
  ),
  'updatePageElementsZOrder?': UpdatePageElementsZOrderRequestSchema.describe(
    'Updates the Z-order of page elements.',
  ),
  'updatePageProperties?': UpdatePagePropertiesRequestSchema.describe(
    'Updates the properties of a Page.',
  ),
  'updateParagraphStyle?': UpdateParagraphStyleRequestSchema.describe(
    'Updates the styling of paragraphs within a Shape or Table.',
  ),
  'updateShapeProperties?': UpdateShapePropertiesRequestSchema.describe(
    'Updates the properties of a Shape.',
  ),
  'updateSlideProperties?': UpdateSlidePropertiesRequestSchema.describe(
    'Updates the properties of a Slide',
  ),
  'updateSlidesPosition?': UpdateSlidesPositionRequestSchema.describe(
    'Updates the position of a set of slides in the presentation.',
  ),
  'updateTableBorderProperties?': UpdateTableBorderPropertiesRequestSchema.describe(
    'Updates the properties of the table borders in a Table.',
  ),
  'updateTableCellProperties?': UpdateTableCellPropertiesRequestSchema.describe(
    'Updates the properties of a TableCell.',
  ),
  'updateTableColumnProperties?': UpdateTableColumnPropertiesRequestSchema.describe(
    'Updates the properties of a Table column.',
  ),
  'updateTableRowProperties?': UpdateTableRowPropertiesRequestSchema.describe(
    'Updates the properties of a Table row.',
  ),
  'updateTextStyle?': UpdateTextStyleRequestSchema.describe(
    'Updates the styling of text within a Shape or Table.',
  ),
  'updateVideoProperties?': UpdateVideoPropertiesRequestSchema.describe(
    'Updates the properties of a Video.',
  ),
})
  .describe('A single kind of update to apply to a presentation.')
  .configure({ ref: 'Request' })

export type Request = typeof RequestSchema.infer

export const WriteControlSchema = type({
  'requiredRevisionId?': type('string').describe(
    "The revision ID of the presentation required for the write request. If specified and the required revision ID doesn't match the presentation's current revision ID, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.",
  ),
})
  .describe('Provides control over how write requests are executed.')
  .configure({ ref: 'WriteControl' })

export type WriteControl = typeof WriteControlSchema.infer

export const BatchUpdatePresentationRequestSchema = type({
  'requests?': type(RequestSchema)
    .array()
    .describe('A list of updates to apply to the presentation.'),
  'writeControl?': WriteControlSchema.describe(
    'Provides control over how write requests are executed.',
  ),
})
  .describe('Request message for PresentationsService.BatchUpdatePresentation.')
  .configure({ ref: 'BatchUpdatePresentationRequest' })

export type BatchUpdatePresentationRequest = typeof BatchUpdatePresentationRequestSchema.infer

export const CreateImageResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the created image.'),
})
  .describe('The result of creating an image.')
  .configure({ ref: 'CreateImageResponse' })

export type CreateImageResponse = typeof CreateImageResponseSchema.infer

export const CreateLineResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the created line.'),
})
  .describe('The result of creating a line.')
  .configure({ ref: 'CreateLineResponse' })

export type CreateLineResponse = typeof CreateLineResponseSchema.infer

export const CreateShapeResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the created shape.'),
})
  .describe('The result of creating a shape.')
  .configure({ ref: 'CreateShapeResponse' })

export type CreateShapeResponse = typeof CreateShapeResponseSchema.infer

export const CreateSheetsChartResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the created chart.'),
})
  .describe('The result of creating an embedded Google Sheets chart.')
  .configure({ ref: 'CreateSheetsChartResponse' })

export type CreateSheetsChartResponse = typeof CreateSheetsChartResponseSchema.infer

export const CreateSlideResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the created slide.'),
})
  .describe('The result of creating a slide.')
  .configure({ ref: 'CreateSlideResponse' })

export type CreateSlideResponse = typeof CreateSlideResponseSchema.infer

export const CreateTableResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the created table.'),
})
  .describe('The result of creating a table.')
  .configure({ ref: 'CreateTableResponse' })

export type CreateTableResponse = typeof CreateTableResponseSchema.infer

export const CreateVideoResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the created video.'),
})
  .describe('The result of creating a video.')
  .configure({ ref: 'CreateVideoResponse' })

export type CreateVideoResponse = typeof CreateVideoResponseSchema.infer

export const DuplicateObjectResponseSchema = type({
  'objectId?': type('string').describe('The ID of the new duplicate object.'),
})
  .describe('The response of duplicating an object.')
  .configure({ ref: 'DuplicateObjectResponse' })

export type DuplicateObjectResponse = typeof DuplicateObjectResponseSchema.infer

export const GroupObjectsResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the created group.'),
})
  .describe('The result of grouping objects.')
  .configure({ ref: 'GroupObjectsResponse' })

export type GroupObjectsResponse = typeof GroupObjectsResponseSchema.infer

export const ReplaceAllShapesWithImageResponseSchema = type({
  'occurrencesChanged?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of shapes replaced with images.'),
})
  .describe('The result of replacing shapes with an image.')
  .configure({ ref: 'ReplaceAllShapesWithImageResponse' })

export type ReplaceAllShapesWithImageResponse = typeof ReplaceAllShapesWithImageResponseSchema.infer

export const ReplaceAllShapesWithSheetsChartResponseSchema = type({
  'occurrencesChanged?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of shapes replaced with charts.'),
})
  .describe('The result of replacing shapes with a Google Sheets chart.')
  .configure({ ref: 'ReplaceAllShapesWithSheetsChartResponse' })

export type ReplaceAllShapesWithSheetsChartResponse =
  typeof ReplaceAllShapesWithSheetsChartResponseSchema.infer

export const ReplaceAllTextResponseSchema = type({
  'occurrencesChanged?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of occurrences changed by replacing all text.'),
})
  .describe('The result of replacing text.')
  .configure({ ref: 'ReplaceAllTextResponse' })

export type ReplaceAllTextResponse = typeof ReplaceAllTextResponseSchema.infer

export const ResponseSchema = type({
  'createImage?': CreateImageResponseSchema.describe('The result of creating an image.'),
  'createLine?': CreateLineResponseSchema.describe('The result of creating a line.'),
  'createShape?': CreateShapeResponseSchema.describe('The result of creating a shape.'),
  'createSheetsChart?': CreateSheetsChartResponseSchema.describe(
    'The result of creating a Google Sheets chart.',
  ),
  'createSlide?': CreateSlideResponseSchema.describe('The result of creating a slide.'),
  'createTable?': CreateTableResponseSchema.describe('The result of creating a table.'),
  'createVideo?': CreateVideoResponseSchema.describe('The result of creating a video.'),
  'duplicateObject?': DuplicateObjectResponseSchema.describe(
    'The result of duplicating an object.',
  ),
  'groupObjects?': GroupObjectsResponseSchema.describe('The result of grouping objects.'),
  'replaceAllShapesWithImage?': ReplaceAllShapesWithImageResponseSchema.describe(
    'The result of replacing all shapes matching some criteria with an image.',
  ),
  'replaceAllShapesWithSheetsChart?': ReplaceAllShapesWithSheetsChartResponseSchema.describe(
    'The result of replacing all shapes matching some criteria with a Google Sheets chart.',
  ),
  'replaceAllText?': ReplaceAllTextResponseSchema.describe('The result of replacing text.'),
})
  .describe('A single response from an update.')
  .configure({ ref: 'Response' })

export type Response = typeof ResponseSchema.infer

export const BatchUpdatePresentationResponseSchema = type({
  'presentationId?': type('string').describe('The presentation the updates were applied to.'),
  'replies?': type(ResponseSchema)
    .array()
    .describe(
      'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
    ),
  'writeControl?': WriteControlSchema.describe(
    'The updated write control after applying the request.',
  ),
})
  .describe('Response message from a batch update.')
  .configure({ ref: 'BatchUpdatePresentationResponse' })

export type BatchUpdatePresentationResponse = typeof BatchUpdatePresentationResponseSchema.infer

export const PresentationSchema = type({
  'layouts?': type(PageSchema)
    .array()
    .describe(
      'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
    ),
  'locale?': type('string').describe(
    'The locale of the presentation, as an IETF BCP 47 language tag.',
  ),
  'masters?': type(PageSchema)
    .array()
    .describe(
      'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
    ),
  'notesMaster?': PageSchema.describe(
    'The notes master in the presentation. It serves three purposes: - Placeholder shapes on a notes master contain the default text styles and shape properties of all placeholder shapes on notes pages. Specifically, a `SLIDE_IMAGE` placeholder shape contains the slide thumbnail, and a `BODY` placeholder shape contains the speaker notes. - The notes master page properties define the common page properties inherited by all notes pages. - Any other shapes on the notes master appear on all notes pages. The notes master is read-only.',
  ),
  'pageSize?': SizeSchema.describe('The size of pages in the presentation.'),
  'presentationId?': type('string').describe('The ID of the presentation.'),
  'revisionId?': type('string').describe(
    "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
  ),
  'slides?': type(PageSchema)
    .array()
    .describe('The slides in the presentation. A slide inherits properties from a slide layout.'),
  'title?': type('string').describe('The title of the presentation.'),
})
  .describe('A Google Slides presentation.')
  .configure({ ref: 'Presentation' })

export type Presentation = typeof PresentationSchema.infer

export const ThumbnailSchema = type({
  'contentUrl?': type('string').describe(
    "The content URL of the thumbnail image. The URL to the image has a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change. The mime type of the thumbnail image is the same as specified in the `GetPageThumbnailRequest`.",
  ),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The positive height in pixels of the thumbnail image.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The positive width in pixels of the thumbnail image.',
  ),
})
  .describe('The thumbnail of a page.')
  .configure({ ref: 'Thumbnail' })

export type Thumbnail = typeof ThumbnailSchema.infer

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
