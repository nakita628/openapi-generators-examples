import { t } from 'elysia'

export const AffineTransformSchema = t.Object(
  {
    scaleX: t.Optional(
      t.Number({ format: 'double', description: 'The X coordinate scaling element.' }),
    ),
    scaleY: t.Optional(
      t.Number({ format: 'double', description: 'The Y coordinate scaling element.' }),
    ),
    shearX: t.Optional(
      t.Number({ format: 'double', description: 'The X coordinate shearing element.' }),
    ),
    shearY: t.Optional(
      t.Number({ format: 'double', description: 'The Y coordinate shearing element.' }),
    ),
    translateX: t.Optional(
      t.Number({ format: 'double', description: 'The X coordinate translation element.' }),
    ),
    translateY: t.Optional(
      t.Number({ format: 'double', description: 'The Y coordinate translation element.' }),
    ),
    unit: t.Optional(
      t.UnionEnum(['UNIT_UNSPECIFIED', 'EMU', 'PT'], {
        description: 'The units for translate elements.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "AffineTransform uses a 3x3 matrix with an implied last row of [ 0 0 1 ] to transform source coordinates (x,y) into destination coordinates (x', y') according to: x' x = shear_y scale_y translate_y 1 [ 1 ] After transformation, x' = scale_x * x + shear_x * y + translate_x; y' = scale_y * y + shear_y * x + translate_y; This message is therefore composed of these six matrix elements.",
  },
)

export const RgbColorSchema = t.Object(
  {
    blue: t.Optional(
      t.Number({
        format: 'float',
        description: 'The blue component of the color, from 0.0 to 1.0.',
      }),
    ),
    green: t.Optional(
      t.Number({
        format: 'float',
        description: 'The green component of the color, from 0.0 to 1.0.',
      }),
    ),
    red: t.Optional(
      t.Number({
        format: 'float',
        description: 'The red component of the color, from 0.0 to 1.0.',
      }),
    ),
  },
  { description: 'An RGB color.' },
)

export const OpaqueColorSchema = t.Object(
  {
    rgbColor: t.Optional(RgbColorSchema),
    themeColor: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'An opaque theme color.', default: undefined },
      ),
    ),
  },
  { description: 'A themeable solid color value.' },
)

export const OptionalColorSchema = t.Object(
  { opaqueColor: t.Optional(OpaqueColorSchema) },
  { description: 'A color that can either be fully opaque or fully transparent.' },
)

export const DimensionSchema = t.Object(
  {
    magnitude: t.Optional(t.Number({ format: 'double', description: 'The magnitude.' })),
    unit: t.Optional(
      t.UnionEnum(['UNIT_UNSPECIFIED', 'EMU', 'PT'], {
        description: 'The units for magnitude.',
        default: undefined,
      }),
    ),
  },
  { description: 'A magnitude in a single direction in the specified units.' },
)

export const LinkSchema = t.Object(
  {
    pageObjectId: t.Optional(
      t.String({
        description:
          'If set, indicates this is a link to the specific page in this presentation with this ID. A page with this ID may not exist.',
      }),
    ),
    relativeLink: t.Optional(
      t.UnionEnum(
        [
          'RELATIVE_SLIDE_LINK_UNSPECIFIED',
          'NEXT_SLIDE',
          'PREVIOUS_SLIDE',
          'FIRST_SLIDE',
          'LAST_SLIDE',
        ],
        {
          description:
            'If set, indicates this is a link to a slide in this presentation, addressed by its position.',
          default: undefined,
        },
      ),
    ),
    slideIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If set, indicates this is a link to the slide at this zero-based index in the presentation. There may not be a slide at this index.',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'If set, indicates this is a link to the external web page at this URL.',
      }),
    ),
  },
  { description: 'A hypertext link.' },
)

export const WeightedFontFamilySchema = t.Object(
  {
    fontFamily: t.Optional(
      t.String({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
      }),
    ),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The rendered weight of the text. This field can have any value that is a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. Weights greater than or equal to `700` are considered bold, and weights less than `700`are not bold. The default value is `400` ("normal").',
      }),
    ),
  },
  { description: 'Represents a font family and weight used to style a TextRun.' },
)

export const TextStyleSchema = t.Object(
  {
    backgroundColor: t.Optional(OptionalColorSchema),
    baselineOffset: t.Optional(
      t.UnionEnum(['BASELINE_OFFSET_UNSPECIFIED', 'NONE', 'SUPERSCRIPT', 'SUBSCRIPT'], {
        description:
          "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. The `font_size` itself is not affected by changes in this field.",
        default: undefined,
      }),
    ),
    bold: t.Optional(t.Boolean({ description: 'Whether or not the text is rendered as bold.' })),
    fontFamily: t.Optional(
      t.String({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`. Some fonts can affect the weight of the text. If an update request specifies values for both `font_family` and `bold`, the explicitly-set `bold` value is used.',
      }),
    ),
    fontSize: t.Optional(DimensionSchema),
    foregroundColor: t.Optional(OptionalColorSchema),
    italic: t.Optional(t.Boolean({ description: 'Whether or not the text is italicized.' })),
    link: t.Optional(LinkSchema),
    smallCaps: t.Optional(
      t.Boolean({ description: 'Whether or not the text is in small capital letters.' }),
    ),
    strikethrough: t.Optional(
      t.Boolean({ description: 'Whether or not the text is struck through.' }),
    ),
    underline: t.Optional(t.Boolean({ description: 'Whether or not the text is underlined.' })),
    weightedFontFamily: t.Optional(WeightedFontFamilySchema),
  },
  {
    description:
      'Represents the styling that can be applied to a TextRun. If this text is contained in a shape with a parent placeholder, then these text styles may be inherited from the parent. Which text styles are inherited depend on the nesting level of lists: * A text run in a paragraph that is not in a list will inherit its text style from the the newline character in the paragraph at the 0 nesting level of the list inside the parent placeholder. * A text run in a paragraph that is in a list will inherit its text style from the newline character in the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited text styles are represented as unset fields in this message. If text is contained in a shape without a parent placeholder, unsetting these fields will revert the style to a value matching the defaults in the Slides editor.',
  },
)

export const AutoTextSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'The rendered content of this auto text, if available.' }),
    ),
    style: t.Optional(TextStyleSchema),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'SLIDE_NUMBER'], {
        description: 'The type of this auto text.',
        default: undefined,
      }),
    ),
  },
  { description: 'A TextElement kind that represents auto text.' },
)

export const AutofitSchema = t.Object(
  {
    autofitType: t.Optional(
      t.UnionEnum(['AUTOFIT_TYPE_UNSPECIFIED', 'NONE', 'TEXT_AUTOFIT', 'SHAPE_AUTOFIT'], {
        description:
          'The autofit type of the shape. If the autofit type is AUTOFIT_TYPE_UNSPECIFIED, the autofit type is inherited from a parent placeholder if it exists. The field is automatically set to NONE if a request is made that might affect text fitting within its bounding text box. In this case the font_scale is applied to the font_size and the line_spacing_reduction is applied to the line_spacing. Both properties are also reset to default values.',
        default: undefined,
      }),
    ),
    fontScale: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The font scale applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 1. For TEXT_AUTOFIT, this value multiplied by the font_size gives the font size that is rendered in the editor. This property is read-only.',
      }),
    ),
    lineSpacingReduction: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The line spacing reduction applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 0. For TEXT_AUTOFIT, this value subtracted from the line_spacing gives the line spacing that is rendered in the editor. This property is read-only.',
      }),
    ),
  },
  { description: 'The autofit properties of a Shape.' },
)

export const SizeSchema = t.Object(
  { height: t.Optional(DimensionSchema), width: t.Optional(DimensionSchema) },
  { description: 'A width and height.' },
)

export const PageElementPropertiesSchema = t.Object(
  {
    pageObjectId: t.Optional(
      t.String({ description: 'The object ID of the page where the element is located.' }),
    ),
    size: t.Optional(SizeSchema),
    transform: t.Optional(AffineTransformSchema),
  },
  {
    description:
      'Common properties for a page element. Note: When you initially create a PageElement, the API may modify the values of both `size` and `transform`, but the visual size will be unchanged.',
  },
)

export const CreateImageRequestSchema = t.Object(
  {
    elementProperties: t.Optional(PageElementPropertiesSchema),
    objectId: t.Optional(
      t.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50 MB in size, can't exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF formats. The provided URL must be publicly accessible and up to 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
      }),
    ),
  },
  { description: 'Creates an image.' },
)

export const CreateLineRequestSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED'], {
        description:
          "The category of the line to be created. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence. If you do not specify a value for `category`, but specify a value for `line_category`, then the specified `line_category` value is used. If you do not specify either, then STRAIGHT is used.",
        default: undefined,
      }),
    ),
    elementProperties: t.Optional(PageElementPropertiesSchema),
    lineCategory: t.Optional(
      t.UnionEnum(['STRAIGHT', 'BENT', 'CURVED'], {
        description:
          "The category of the line to be created. *Deprecated*: use `category` instead. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence.",
        deprecated: true,
        default: undefined,
      }),
    ),
    objectId: t.Optional(
      t.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
  },
  { description: 'Creates a line.' },
)

export const TableCellLocationSchema = t.Object(
  {
    columnIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The 0-based column index.',
      }),
    ),
    rowIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The 0-based row index.',
      }),
    ),
  },
  { description: 'A location of a single table cell within a table.' },
)

export const RangeSchema = t.Object(
  {
    endIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The optional zero-based index of the end of the collection. Required for `FIXED_RANGE` ranges.',
      }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The optional zero-based index of the beginning of the collection. Required for `FIXED_RANGE` and `FROM_START_INDEX` ranges.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['RANGE_TYPE_UNSPECIFIED', 'FIXED_RANGE', 'FROM_START_INDEX', 'ALL'], {
        description: 'The type of range.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Specifies a contiguous range of an indexed collection, such as characters in text.',
  },
)

export const CreateParagraphBulletsRequestSchema = t.Object(
  {
    bulletPreset: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The kinds of bullet glyphs to be used. Defaults to the `BULLET_DISC_CIRCLE_SQUARE` preset.',
          default: undefined,
        },
      ),
    ),
    cellLocation: t.Optional(TableCellLocationSchema),
    objectId: t.Optional(
      t.String({
        description: 'The object ID of the shape or table containing the text to add bullets to.',
      }),
    ),
    textRange: t.Optional(RangeSchema),
  },
  {
    description:
      'Creates bullets for all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  },
)

export const CreateShapeRequestSchema = t.Object(
  {
    elementProperties: t.Optional(PageElementPropertiesSchema),
    objectId: t.Optional(
      t.String({
        description:
          'A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
      }),
    ),
    shapeType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The shape type.', default: undefined },
      ),
    ),
  },
  { description: 'Creates a new shape.' },
)

export const CreateSheetsChartRequestSchema = t.Object(
  {
    chartId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the specific chart in the Google Sheets spreadsheet.',
      }),
    ),
    elementProperties: t.Optional(PageElementPropertiesSchema),
    linkingMode: t.Optional(
      t.UnionEnum(['NOT_LINKED_IMAGE', 'LINKED'], {
        description:
          'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
        default: undefined,
      }),
    ),
    objectId: t.Optional(
      t.String({
        description:
          'A user-supplied object ID. If specified, the ID must be unique among all pages and page elements in the presentation. The ID should start with a word character [a-zA-Z0-9_] and then followed by any number of the following characters [a-zA-Z0-9_-:]. The length of the ID should not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({
        description:
          'The ID of the Google Sheets spreadsheet that contains the chart. You might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).',
      }),
    ),
  },
  {
    description:
      'Creates an embedded Google Sheets chart. NOTE: Chart creation requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, drive.file, or drive OAuth scopes.',
  },
)

export const PlaceholderSchema = t.Object(
  {
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the placeholder. If the same placeholder types are present in the same page, they would have different index values.',
      }),
    ),
    parentObjectId: t.Optional(
      t.String({
        description:
          "The object ID of this shape's parent placeholder. If unset, the parent placeholder shape does not exist, so the shape does not inherit properties from any other shape.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of the placeholder.', default: undefined },
      ),
    ),
  },
  { description: 'The placeholder information that uniquely identifies a placeholder shape.' },
)

export const LayoutPlaceholderIdMappingSchema = t.Object(
  {
    layoutPlaceholder: t.Optional(PlaceholderSchema),
    layoutPlaceholderObjectId: t.Optional(
      t.String({
        description:
          'The object ID of the placeholder on a layout that will be applied to a slide.',
      }),
    ),
    objectId: t.Optional(
      t.String({
        description:
          "A user-supplied object ID for the placeholder identified above that to be created onto a slide. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
  },
  {
    description:
      'The user-specified ID mapping for a placeholder that will be created on a slide from a specified layout.',
  },
)

export const LayoutReferenceSchema = t.Object(
  {
    layoutId: t.Optional(
      t.String({
        description: 'Layout ID: the object ID of one of the layouts in the presentation.',
      }),
    ),
    predefinedLayout: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Predefined layout.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Slide layout reference. This may reference either: - A predefined layout - One of the layouts in the presentation.',
  },
)

export const CreateSlideRequestSchema = t.Object(
  {
    insertionIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The optional zero-based index indicating where to insert the slides. If you don't specify an index, the slide is created at the end.",
      }),
    ),
    objectId: t.Optional(
      t.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The ID length must be between 5 and 50 characters, inclusive. If you don't specify an ID, a unique one is generated.",
      }),
    ),
    placeholderIdMappings: t.Optional(
      t.Array(LayoutPlaceholderIdMappingSchema, {
        description:
          'An optional list of object ID mappings from the placeholder(s) on the layout to the placeholders that are created on the slide from the specified layout. Can only be used when `slide_layout_reference` is specified.',
      }),
    ),
    slideLayoutReference: t.Optional(LayoutReferenceSchema),
  },
  { description: 'Creates a slide.' },
)

export const CreateTableRequestSchema = t.Object(
  {
    columns: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of columns in the table.',
      }),
    ),
    elementProperties: t.Optional(PageElementPropertiesSchema),
    objectId: t.Optional(
      t.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
    rows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of rows in the table.',
      }),
    ),
  },
  { description: 'Creates a new table.' },
)

export const CreateVideoRequestSchema = t.Object(
  {
    elementProperties: t.Optional(PageElementPropertiesSchema),
    id: t.Optional(
      t.String({
        description:
          "The video source's unique identifier for this video. e.g. For YouTube video https://www.youtube.com/watch?v=7U3axjORYZ0, the ID is 7U3axjORYZ0. For a Google Drive video https://drive.google.com/file/d/1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q the ID is 1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q. To access a Google Drive video file, you might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).",
      }),
    ),
    objectId: t.Optional(
      t.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
    source: t.Optional(
      t.UnionEnum(['SOURCE_UNSPECIFIED', 'YOUTUBE', 'DRIVE'], {
        description: 'The video source.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Creates a video. NOTE: Creating a video from Google Drive requires that the requesting app have at least one of the drive, drive.readonly, or drive.file OAuth scopes.',
  },
)

export const DeleteObjectRequestSchema = t.Object(
  {
    objectId: t.Optional(
      t.String({
        description:
          'The object ID of the page or page element to delete. If after a delete operation a group contains only 1 or no page elements, the group is also deleted. If a placeholder is deleted on a layout, any empty inheriting placeholders are also deleted.',
      }),
    ),
  },
  { description: 'Deletes an object, either pages or page elements, from the presentation.' },
)

export const DeleteParagraphBulletsRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    objectId: t.Optional(
      t.String({
        description:
          'The object ID of the shape or table containing the text to delete bullets from.',
      }),
    ),
    textRange: t.Optional(RangeSchema),
  },
  {
    description:
      'Deletes bullets from all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  },
)

export const DeleteTableColumnRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    tableObjectId: t.Optional(t.String({ description: 'The table to delete columns from.' })),
  },
  { description: 'Deletes a column from a table.' },
)

export const DeleteTableRowRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    tableObjectId: t.Optional(t.String({ description: 'The table to delete rows from.' })),
  },
  { description: 'Deletes a row from a table.' },
)

export const DeleteTextRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    objectId: t.Optional(
      t.String({
        description: 'The object ID of the shape or table from which the text will be deleted.',
      }),
    ),
    textRange: t.Optional(RangeSchema),
  },
  { description: 'Deletes text from a shape or a table cell.' },
)

export const DuplicateObjectRequestSchema = t.Object(
  {
    objectId: t.Optional(t.String({ description: 'The ID of the object to duplicate.' })),
    objectIds: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "The object being duplicated may contain other objects, for example when duplicating a slide or a group page element. This map defines how the IDs of duplicated objects are generated: the keys are the IDs of the original objects and its values are the IDs that will be assigned to the corresponding duplicate object. The ID of the source object's duplicate may be specified in this map as well, using the same value of the `object_id` field as a key and the newly desired ID as the value. All keys must correspond to existing IDs in the presentation. All values must be unique in the presentation and must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the new ID must not be less than 5 or greater than 50. If any IDs of source objects are omitted from the map, a new random ID will be assigned. If the map is empty or unset, all duplicate objects will receive a new random ID.",
      }),
    ),
  },
  {
    description:
      'Duplicates a slide or page element. When duplicating a slide, the duplicate slide will be created immediately following the specified slide. When duplicating a page element, the duplicate will be placed on the same page at the same position as the original.',
  },
)

export const GroupObjectsRequestSchema = t.Object(
  {
    childrenObjectIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The object IDs of the objects to group. Only page elements can be grouped. There should be at least two page elements on the same page that are not already in another group. Some page elements, such as videos, tables and placeholders cannot be grouped.',
      }),
    ),
    groupObjectId: t.Optional(
      t.String({
        description:
          "A user-supplied object ID for the group to be created. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
  },
  {
    description:
      'Groups objects to create an object group. For example, groups PageElements to create a Group on the same page as all the children.',
  },
)

export const InsertTableColumnsRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    insertRight: t.Optional(
      t.Boolean({
        description:
          'Whether to insert new columns to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
      }),
    ),
    number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of columns to be inserted. Maximum 20 per request.',
      }),
    ),
    tableObjectId: t.Optional(t.String({ description: 'The table to insert columns into.' })),
  },
  {
    description:
      'Inserts columns into a table. Other columns in the table will be resized to fit the new column.',
  },
)

export const InsertTableRowsRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    insertBelow: t.Optional(
      t.Boolean({
        description:
          'Whether to insert new rows below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
      }),
    ),
    number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of rows to be inserted. Maximum 20 per request.',
      }),
    ),
    tableObjectId: t.Optional(t.String({ description: 'The table to insert rows into.' })),
  },
  { description: 'Inserts rows into a table.' },
)

export const InsertTextRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    insertionIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index where the text will be inserted, in Unicode code units, based on TextElement indexes. The index is zero-based and is computed from the start of the string. The index may be adjusted to prevent insertions inside Unicode grapheme clusters. In these cases, the text will be inserted immediately after the grapheme cluster.',
      }),
    ),
    objectId: t.Optional(
      t.String({
        description: 'The object ID of the shape or table where the text will be inserted.',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'The text to be inserted. Inserting a newline character will implicitly create a new ParagraphMarker at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text will be added to the TextRun that exists at the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
      }),
    ),
  },
  { description: 'Inserts text into a shape or a table cell.' },
)

export const TableRangeSchema = t.Object(
  {
    columnSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The column span of the table range.',
      }),
    ),
    location: t.Optional(TableCellLocationSchema),
    rowSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The row span of the table range.',
      }),
    ),
  },
  {
    description:
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with location = (0, 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  },
)

export const MergeTableCellsRequestSchema = t.Object(
  {
    objectId: t.Optional(t.String({ description: 'The object ID of the table.' })),
    tableRange: t.Optional(TableRangeSchema),
  },
  { description: 'Merges cells in a Table.' },
)

export const RefreshSheetsChartRequestSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the chart to refresh.' })) },
  {
    description:
      'Refreshes an embedded Google Sheets chart by replacing it with the latest version of the chart from Google Sheets. NOTE: Refreshing charts requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  },
)

export const SubstringMatchCriteriaSchema = t.Object(
  {
    matchCase: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The text to search for in the shape or table.' })),
  },
  { description: 'A criteria that matches a specific string of text in a shape or table.' },
)

export const ReplaceAllShapesWithImageRequestSchema = t.Object(
  {
    containsText: t.Optional(SubstringMatchCriteriaSchema),
    imageReplaceMethod: t.Optional(
      t.UnionEnum(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_INSIDE', 'CENTER_CROP'], {
        description:
          'The image replace method. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence. If you do not specify a value for `image_replace_method`, but specify a value for `replace_method`, then the specified `replace_method` value is used. If you do not specify either, then CENTER_INSIDE is used.',
        default: undefined,
      }),
    ),
    imageUrl: t.Optional(
      t.String({
        description:
          'The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length. The URL itself is saved with the image, and exposed via the Image.source_url field.',
      }),
    ),
    pageObjectIds: t.Optional(
      t.Array(t.String(), {
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
      }),
    ),
    replaceMethod: t.Optional(
      t.UnionEnum(['CENTER_INSIDE', 'CENTER_CROP'], {
        description:
          'The replace method. *Deprecated*: use `image_replace_method` instead. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence.',
        deprecated: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Replaces all shapes that match the given criteria with the provided image. The images replacing the shapes are rectangular after being inserted into the presentation and do not take on the forms of the shapes.',
  },
)

export const ReplaceAllShapesWithSheetsChartRequestSchema = t.Object(
  {
    chartId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the specific chart in the Google Sheets spreadsheet.',
      }),
    ),
    containsText: t.Optional(SubstringMatchCriteriaSchema),
    linkingMode: t.Optional(
      t.UnionEnum(['NOT_LINKED_IMAGE', 'LINKED'], {
        description:
          'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
        default: undefined,
      }),
    ),
    pageObjectIds: t.Optional(
      t.Array(t.String(), {
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({ description: 'The ID of the Google Sheets spreadsheet that contains the chart.' }),
    ),
  },
  {
    description:
      'Replaces all shapes that match the given criteria with the provided Google Sheets chart. The chart will be scaled and centered to fit within the bounds of the original shape. NOTE: Replacing shapes with a chart requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  },
)

export const ReplaceAllTextRequestSchema = t.Object(
  {
    containsText: t.Optional(SubstringMatchCriteriaSchema),
    pageObjectIds: t.Optional(
      t.Array(t.String(), {
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes master, or if a page with that object ID doesn't exist in the presentation.",
      }),
    ),
    replaceText: t.Optional(
      t.String({ description: 'The text that will replace the matched text.' }),
    ),
  },
  { description: 'Replaces all instances of text matching a criteria with replace text.' },
)

export const ReplaceImageRequestSchema = t.Object(
  {
    imageObjectId: t.Optional(
      t.String({
        description:
          'The ID of the existing image that will be replaced. The ID can be retrieved from the response of a get request.',
      }),
    ),
    imageReplaceMethod: t.Optional(
      t.UnionEnum(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_INSIDE', 'CENTER_CROP'], {
        description: 'The replacement method.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URL can't surpass 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
      }),
    ),
  },
  {
    description:
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image.',
  },
)

export const RerouteLineRequestSchema = t.Object(
  {
    objectId: t.Optional(
      t.String({
        description:
          'The object ID of the line to reroute. Only a line with a category indicating it is a "connector" can be rerouted. The start and end connections of the line must be on different page elements.',
      }),
    ),
  },
  {
    description:
      "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
  },
)

export const UngroupObjectsRequestSchema = t.Object(
  {
    objectIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The object IDs of the objects to ungroup. Only groups that are not inside other groups can be ungrouped. All the groups should be on the same page. The group itself is deleted. The visual sizes and positions of all the children are preserved.',
      }),
    ),
  },
  { description: 'Ungroups objects, such as groups.' },
)

export const UnmergeTableCellsRequestSchema = t.Object(
  {
    objectId: t.Optional(t.String({ description: 'The object ID of the table.' })),
    tableRange: t.Optional(TableRangeSchema),
  },
  { description: 'Unmerges cells in a Table.' },
)

export const CropPropertiesSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The rotation angle of the crop window around its center, in radians. Rotation angle is applied after the offset.',
      }),
    ),
    bottomOffset: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The offset specifies the bottom edge of the crop rectangle that is located above the original bounding rectangle bottom edge, relative to the object's original height.",
      }),
    ),
    leftOffset: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The offset specifies the left edge of the crop rectangle that is located to the right of the original bounding rectangle left edge, relative to the object's original width.",
      }),
    ),
    rightOffset: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The offset specifies the right edge of the crop rectangle that is located to the left of the original bounding rectangle right edge, relative to the object's original width.",
      }),
    ),
    topOffset: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The offset specifies the top edge of the crop rectangle that is located below the original bounding rectangle top edge, relative to the object's original height.",
      }),
    ),
  },
  {
    description:
      "The crop properties of an object enclosed in a container. For example, an Image. The crop properties is represented by the offsets of four edges which define a crop rectangle. The offsets are measured in percentage from the corresponding edges of the object's original bounding rectangle towards inside, relative to the object's original dimensions. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the object's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the object's original bounding rectangle. - If the left edge of the crop rectangle is on the right side of its right edge, the object will be flipped horizontally. - If the top edge of the crop rectangle is below its bottom edge, the object will be flipped vertically. - If all offsets and rotation angle is 0, the object is not cropped. After cropping, the content in the crop rectangle will be stretched to fit its container.",
  },
)

export const SolidFillSchema = t.Object(
  {
    alpha: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of this `color` that should be applied to the pixel. That is, the final pixel color is defined by the equation: pixel color = alpha * (color) + (1.0 - alpha) * (background color) This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color.',
      }),
    ),
    color: t.Optional(OpaqueColorSchema),
  },
  {
    description:
      'A solid color fill. The page or page element is filled entirely with the specified color value. If any field is unset, its value may be inherited from a parent placeholder if it exists.',
  },
)

export const OutlineFillSchema = t.Object(
  { solidFill: t.Optional(SolidFillSchema) },
  { description: 'The fill of the outline.' },
)

export const OutlineSchema = t.Object(
  {
    dashStyle: t.Optional(
      t.UnionEnum(
        [
          'DASH_STYLE_UNSPECIFIED',
          'SOLID',
          'DOT',
          'DASH',
          'DASH_DOT',
          'LONG_DASH',
          'LONG_DASH_DOT',
        ],
        { description: 'The dash style of the outline.', default: undefined },
      ),
    ),
    outlineFill: t.Optional(OutlineFillSchema),
    propertyState: t.Optional(
      t.UnionEnum(['RENDERED', 'NOT_RENDERED', 'INHERIT'], {
        description:
          'The outline property state. Updating the outline on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no outline on a page element, set this field to `NOT_RENDERED`. In this case, any other outline fields set in the same request will be ignored.',
        default: undefined,
      }),
    ),
    weight: t.Optional(DimensionSchema),
  },
  {
    description:
      'The outline of a PageElement. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  },
)

export const ColorStopSchema = t.Object(
  {
    alpha: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The alpha value of this color in the gradient band. Defaults to 1.0, fully opaque.',
      }),
    ),
    color: t.Optional(OpaqueColorSchema),
    position: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The relative position of the color stop in the gradient band measured in percentage. The value should be in the interval [0.0, 1.0].',
      }),
    ),
  },
  { description: 'A color and position in a gradient band.' },
)

export const RecolorSchema = t.Object(
  {
    name: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "The name of the recolor effect. The name is determined from the `recolor_stops` by matching the gradient against the colors in the page's current color scheme. This property is read-only.",
          default: undefined,
        },
      ),
    ),
    recolorStops: t.Optional(
      t.Array(ColorStopSchema, {
        description:
          'The recolor effect is represented by a gradient, which is a list of color stops. The colors in the gradient will replace the corresponding colors at the same position in the color palette and apply to the image. This property is read-only.',
      }),
    ),
  },
  { description: 'A recolor effect applied on an image.' },
)

export const ShadowSchema = t.Object(
  {
    alignment: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The alignment point of the shadow, that sets the origin for translate, scale and skew of the shadow. This property is read-only.',
          default: undefined,
        },
      ),
    ),
    alpha: t.Optional(
      t.Number({
        format: 'float',
        description: "The alpha of the shadow's color, from 0.0 to 1.0.",
      }),
    ),
    blurRadius: t.Optional(DimensionSchema),
    color: t.Optional(OpaqueColorSchema),
    propertyState: t.Optional(
      t.UnionEnum(['RENDERED', 'NOT_RENDERED', 'INHERIT'], {
        description:
          'The shadow property state. Updating the shadow on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no shadow on a page element, set this field to `NOT_RENDERED`. In this case, any other shadow fields set in the same request will be ignored.',
        default: undefined,
      }),
    ),
    rotateWithShape: t.Optional(
      t.Boolean({
        description: 'Whether the shadow should rotate with the shape. This property is read-only.',
      }),
    ),
    transform: t.Optional(AffineTransformSchema),
    type: t.Optional(
      t.UnionEnum(['SHADOW_TYPE_UNSPECIFIED', 'OUTER'], {
        description: 'The type of the shadow. This property is read-only.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The shadow properties of a page element. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  },
)

export const ImagePropertiesSchema = t.Object(
  {
    brightness: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
      }),
    ),
    contrast: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
      }),
    ),
    cropProperties: t.Optional(CropPropertiesSchema),
    link: t.Optional(LinkSchema),
    outline: t.Optional(OutlineSchema),
    recolor: t.Optional(RecolorSchema),
    shadow: t.Optional(ShadowSchema),
    transparency: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means completely transparent. This property is read-only.',
      }),
    ),
  },
  { description: 'The properties of the Image.' },
)

export const UpdateImagePropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `imageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the image outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    imageProperties: t.Optional(ImagePropertiesSchema),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the image the updates are applied to.' }),
    ),
  },
  { description: 'Update the properties of an Image.' },
)

export const UpdateLineCategoryRequestSchema = t.Object(
  {
    lineCategory: t.Optional(
      t.UnionEnum(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED'], {
        description:
          "The line category to update to. The exact line type is determined based on the category to update to and how it's routed to connect to other page elements.",
        default: undefined,
      }),
    ),
    objectId: t.Optional(
      t.String({
        description:
          'The object ID of the line the update is applied to. Only a line with a category indicating it is a "connector" can be updated. The line may be rerouted after updating its category.',
      }),
    ),
  },
  { description: 'Updates the category of a line.' },
)

export const LineConnectionSchema = t.Object(
  {
    connectedObjectId: t.Optional(
      t.String({
        description:
          'The object ID of the connected page element. Some page elements, such as groups, tables, and lines do not have connection sites and therefore cannot be connected to a connector line.',
      }),
    ),
    connectionSiteIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the connection site on the connected page element. In most cases, it corresponds to the predefined connection site index from the ECMA-376 standard. More information on those connection sites can be found in the description of the "cnx" attribute in section 20.1.9.9 and Annex H. "Predefined DrawingML Shape and Text Geometries" of "Office Open XML File Formats-Fundamentals and Markup Language Reference", part 1 of [ECMA-376 5th edition] (http://www.ecma-international.org/publications/standards/Ecma-376.htm). The position of each connection site can also be viewed from Slides editor.',
      }),
    ),
  },
  { description: 'The properties for one end of a Line connection.' },
)

export const LineFillSchema = t.Object(
  { solidFill: t.Optional(SolidFillSchema) },
  { description: 'The fill of the line.' },
)

export const LinePropertiesSchema = t.Object(
  {
    dashStyle: t.Optional(
      t.UnionEnum(
        [
          'DASH_STYLE_UNSPECIFIED',
          'SOLID',
          'DOT',
          'DASH',
          'DASH_DOT',
          'LONG_DASH',
          'LONG_DASH_DOT',
        ],
        { description: 'The dash style of the line.', default: undefined },
      ),
    ),
    endArrow: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The style of the arrow at the end of the line.', default: undefined },
      ),
    ),
    endConnection: t.Optional(LineConnectionSchema),
    lineFill: t.Optional(LineFillSchema),
    link: t.Optional(LinkSchema),
    startArrow: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The style of the arrow at the beginning of the line.', default: undefined },
      ),
    ),
    startConnection: t.Optional(LineConnectionSchema),
    weight: t.Optional(DimensionSchema),
  },
  {
    description:
      'The properties of the Line. When unset, these fields default to values that match the appearance of new lines created in the Slides editor.',
  },
)

export const UpdateLinePropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `lineProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the line solid fill color, set `fields` to `"lineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    lineProperties: t.Optional(LinePropertiesSchema),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the line the update is applied to.' }),
    ),
  },
  { description: 'Updates the properties of a Line.' },
)

export const UpdatePageElementAltTextRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The updated alt text description of the page element. If unset the existing value will be maintained. The description is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
      }),
    ),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the page element the updates are applied to.' }),
    ),
    title: t.Optional(
      t.String({
        description:
          'The updated alt text title of the page element. If unset the existing value will be maintained. The title is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
      }),
    ),
  },
  { description: 'Updates the alt text title and/or description of a page element.' },
)

export const UpdatePageElementTransformRequestSchema = t.Object(
  {
    applyMode: t.Optional(
      t.UnionEnum(['APPLY_MODE_UNSPECIFIED', 'RELATIVE', 'ABSOLUTE'], {
        description: 'The apply mode of the transform update.',
        default: undefined,
      }),
    ),
    objectId: t.Optional(t.String({ description: 'The object ID of the page element to update.' })),
    transform: t.Optional(AffineTransformSchema),
  },
  {
    description:
      'Updates the transform of a page element. Updating the transform of a group will change the absolute transform of the page elements in that group, which can change their visual appearance. See the documentation for PageElement.transform for more details.',
  },
)

export const UpdatePageElementsZOrderRequestSchema = t.Object(
  {
    operation: t.Optional(
      t.UnionEnum(
        [
          'Z_ORDER_OPERATION_UNSPECIFIED',
          'BRING_TO_FRONT',
          'BRING_FORWARD',
          'SEND_BACKWARD',
          'SEND_TO_BACK',
        ],
        {
          description:
            'The Z-order operation to apply on the page elements. When applying the operation on multiple page elements, the relative Z-orders within these page elements before the operation is maintained.',
          default: undefined,
        },
      ),
    ),
    pageElementObjectIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The object IDs of the page elements to update. All the page elements must be on the same page and must not be grouped.',
      }),
    ),
  },
  {
    description:
      'Updates the Z-order of page elements. Z-order is an ordering of the elements on the page from back to front. The page element in the front may cover the elements that are behind it.',
  },
)

export const ThemeColorPairSchema = t.Object(
  {
    color: t.Optional(RgbColorSchema),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of the theme color.', default: undefined },
      ),
    ),
  },
  { description: 'A pair mapping a theme color type to the concrete color it represents.' },
)

export const ColorSchemeSchema = t.Object(
  {
    colors: t.Optional(
      t.Array(ThemeColorPairSchema, {
        description: 'The ThemeColorType and corresponding concrete color pairs.',
      }),
    ),
  },
  { description: 'The palette of predefined colors for a page.' },
)

export const StretchedPictureFillSchema = t.Object(
  {
    contentUrl: t.Optional(
      t.String({
        description:
          "Reading the content_url: An URL to a picture with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the picture as the original requester. Access to the picture may be lost if the presentation's sharing settings change. Writing the content_url: The picture is fetched once at insertion time and a copy is stored for display inside the presentation. Pictures must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length.",
      }),
    ),
    size: t.Optional(SizeSchema),
  },
  {
    description:
      'The stretched picture fill. The page or page element is filled entirely with the specified picture. The picture is stretched to fit its container.',
  },
)

export const PageBackgroundFillSchema = t.Object(
  {
    propertyState: t.Optional(
      t.UnionEnum(['RENDERED', 'NOT_RENDERED', 'INHERIT'], {
        description:
          'The background fill property state. Updating the fill on a page will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a page, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
        default: undefined,
      }),
    ),
    solidFill: t.Optional(SolidFillSchema),
    stretchedPictureFill: t.Optional(StretchedPictureFillSchema),
  },
  { description: 'The page background fill.' },
)

export const PagePropertiesSchema = t.Object(
  {
    colorScheme: t.Optional(ColorSchemeSchema),
    pageBackgroundFill: t.Optional(PageBackgroundFillSchema),
  },
  {
    description:
      'The properties of the Page. The page will inherit properties from the parent page. Depending on the page type the hierarchy is defined in either SlideProperties or LayoutProperties.',
  },
)

export const UpdatePagePropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `pageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the page background solid fill color, set `fields` to `"pageBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the page the update is applied to.' }),
    ),
    pageProperties: t.Optional(PagePropertiesSchema),
  },
  { description: 'Updates the properties of a Page.' },
)

export const ParagraphStyleSchema = t.Object(
  {
    alignment: t.Optional(
      t.UnionEnum(['ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END', 'JUSTIFIED'], {
        description: 'The text alignment for this paragraph.',
        default: undefined,
      }),
    ),
    direction: t.Optional(
      t.UnionEnum(['TEXT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT'], {
        description:
          'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since text direction is not inherited.',
        default: undefined,
      }),
    ),
    indentEnd: t.Optional(DimensionSchema),
    indentFirstLine: t.Optional(DimensionSchema),
    indentStart: t.Optional(DimensionSchema),
    lineSpacing: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
      }),
    ),
    spaceAbove: t.Optional(DimensionSchema),
    spaceBelow: t.Optional(DimensionSchema),
    spacingMode: t.Optional(
      t.UnionEnum(['SPACING_MODE_UNSPECIFIED', 'NEVER_COLLAPSE', 'COLLAPSE_LISTS'], {
        description: 'The spacing mode for the paragraph.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Styles that apply to a whole paragraph. If this text is contained in a shape with a parent placeholder, then these paragraph styles may be inherited from the parent. Which paragraph styles are inherited depend on the nesting level of lists: * A paragraph not in a list will inherit its paragraph style from the paragraph at the 0 nesting level of the list inside the parent placeholder. * A paragraph in a list will inherit its paragraph style from the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited paragraph styles are represented as unset fields in this message.',
  },
)

export const UpdateParagraphStyleRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph alignment, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the shape or table with the text to be styled.' }),
    ),
    style: t.Optional(ParagraphStyleSchema),
    textRange: t.Optional(RangeSchema),
  },
  {
    description:
      'Updates the styling for all of the paragraphs within a Shape or Table that overlap with the given text index range.',
  },
)

export const ShapeBackgroundFillSchema = t.Object(
  {
    propertyState: t.Optional(
      t.UnionEnum(['RENDERED', 'NOT_RENDERED', 'INHERIT'], {
        description:
          'The background fill property state. Updating the fill on a shape will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a shape, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
        default: undefined,
      }),
    ),
    solidFill: t.Optional(SolidFillSchema),
  },
  { description: 'The shape background fill.' },
)

export const ShapePropertiesSchema = t.Object(
  {
    autofit: t.Optional(AutofitSchema),
    contentAlignment: t.Optional(
      t.UnionEnum(
        [
          'CONTENT_ALIGNMENT_UNSPECIFIED',
          'CONTENT_ALIGNMENT_UNSUPPORTED',
          'TOP',
          'MIDDLE',
          'BOTTOM',
        ],
        {
          description:
            'The alignment of the content in the shape. If unspecified, the alignment is inherited from a parent placeholder if it exists. If the shape has no parent, the default alignment matches the alignment for new shapes created in the Slides editor.',
          default: undefined,
        },
      ),
    ),
    link: t.Optional(LinkSchema),
    outline: t.Optional(OutlineSchema),
    shadow: t.Optional(ShadowSchema),
    shapeBackgroundFill: t.Optional(ShapeBackgroundFillSchema),
  },
  {
    description:
      'The properties of a Shape. If the shape is a placeholder shape as determined by the placeholder field, then these properties may be inherited from a parent placeholder shape. Determining the rendered value of the property depends on the corresponding property_state field value. Any text autofit settings on the shape are automatically deactivated by requests that can impact how text fits in the shape.',
  },
)

export const UpdateShapePropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `shapeProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the shape background solid fill color, set `fields` to `"shapeBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the shape the updates are applied to.' }),
    ),
    shapeProperties: t.Optional(ShapePropertiesSchema),
  },
  { description: 'Update the properties of a Shape.' },
)

export const LayoutPropertiesSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The human-readable name of the layout.' })),
    masterObjectId: t.Optional(
      t.String({ description: 'The object ID of the master that this layout is based on.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the layout.' })),
  },
  { description: 'The properties of Page are only relevant for pages with page_type LAYOUT.' },
)

export const MasterPropertiesSchema = t.Object(
  { displayName: t.Optional(t.String({ description: 'The human-readable name of the master.' })) },
  { description: 'The properties of Page that are only relevant for pages with page_type MASTER.' },
)

export const NotesPropertiesSchema = t.Object(
  {
    speakerNotesObjectId: t.Optional(
      t.String({
        description:
          'The object ID of the shape on this notes page that contains the speaker notes for the corresponding slide. The actual shape may not always exist on the notes page. Inserting text using this object ID will automatically create the shape. In this case, the actual shape may have different object ID. The `GetPresentation` or `GetPage` action will always return the latest object ID.',
      }),
    ),
  },
  { description: 'The properties of Page that are only relevant for pages with page_type NOTES.' },
)

export const ImageSchema = t.Object(
  {
    contentUrl: t.Optional(
      t.String({
        description:
          "An URL to an image with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
      }),
    ),
    imageProperties: t.Optional(ImagePropertiesSchema),
    placeholder: t.Optional(PlaceholderSchema),
    sourceUrl: t.Optional(
      t.String({
        description:
          'The source URL is the URL used to insert the image. The source URL can be empty.',
      }),
    ),
  },
  { description: 'A PageElement kind representing an image.' },
)

export const LineSchema = t.Object(
  {
    lineCategory: t.Optional(
      t.UnionEnum(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED'], {
        description:
          'The category of the line. It matches the `category` specified in CreateLineRequest, and can be updated with UpdateLineCategoryRequest.',
        default: undefined,
      }),
    ),
    lineProperties: t.Optional(LinePropertiesSchema),
    lineType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of the line.', default: undefined },
      ),
    ),
  },
  {
    description:
      'A PageElement kind representing a non-connector line, straight connector, curved connector, or bent connector.',
  },
)

export const NestingLevelSchema = t.Object(
  { bulletStyle: t.Optional(TextStyleSchema) },
  {
    description:
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  },
)

export const ListSchema = t.Object(
  {
    listId: t.Optional(t.String({ description: 'The ID of the list.' })),
    nestingLevel: t.Optional(
      t.Record(t.String(), NestingLevelSchema, {
        description:
          'A map of nesting levels to the properties of bullets at the associated level. A list has at most nine levels of nesting, so the possible values for the keys of this map are 0 through 8, inclusive.',
      }),
    ),
  },
  {
    description:
      "A List describes the look and feel of bullets belonging to paragraphs associated with a list. A paragraph that is part of a list has an implicit reference to that list's ID.",
  },
)

export const BulletSchema = t.Object(
  {
    bulletStyle: t.Optional(TextStyleSchema),
    glyph: t.Optional(t.String({ description: 'The rendered bullet glyph for this paragraph.' })),
    listId: t.Optional(t.String({ description: 'The ID of the list this paragraph belongs to.' })),
    nestingLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The nesting level of this paragraph in the list.',
      }),
    ),
  },
  { description: 'Describes the bullet of a paragraph.' },
)

export const ParagraphMarkerSchema = t.Object(
  { bullet: t.Optional(BulletSchema), style: t.Optional(ParagraphStyleSchema) },
  { description: 'A TextElement kind that represents the beginning of a new paragraph.' },
)

export const TextRunSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'The text of this run.' })),
    style: t.Optional(TextStyleSchema),
  },
  {
    description: 'A TextElement kind that represents a run of text that all has the same styling.',
  },
)

export const TextElementSchema = t.Object(
  {
    autoText: t.Optional(AutoTextSchema),
    endIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based end index of this text element, exclusive, in Unicode code units.',
      }),
    ),
    paragraphMarker: t.Optional(ParagraphMarkerSchema),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based start index of this text element, in Unicode code units.',
      }),
    ),
    textRun: t.Optional(TextRunSchema),
  },
  {
    description:
      'A TextElement describes the content of a range of indices in the text content of a Shape or TableCell.',
  },
)

export const TextContentSchema = t.Object(
  {
    lists: t.Optional(
      t.Record(t.String(), ListSchema, {
        description: 'The bulleted lists contained in this text, keyed by list ID.',
      }),
    ),
    textElements: t.Optional(
      t.Array(TextElementSchema, {
        description:
          'The text contents broken down into its component parts, including styling information. This property is read-only.',
      }),
    ),
  },
  {
    description:
      'The general text content. The text must reside in a compatible shape (e.g. text box or rectangle) or a table cell in a page.',
  },
)

export const ShapeSchema = t.Object(
  {
    placeholder: t.Optional(PlaceholderSchema),
    shapeProperties: t.Optional(ShapePropertiesSchema),
    shapeType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of the shape.', default: undefined },
      ),
    ),
    text: t.Optional(TextContentSchema),
  },
  {
    description:
      'A PageElement kind representing a generic shape that does not have a more specific classification.',
  },
)

export const SheetsChartPropertiesSchema = t.Object(
  { chartImageProperties: t.Optional(ImagePropertiesSchema) },
  { description: 'The properties of the SheetsChart.' },
)

export const SheetsChartSchema = t.Object(
  {
    chartId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The ID of the specific chart in the Google Sheets spreadsheet that is embedded.',
      }),
    ),
    contentUrl: t.Optional(
      t.String({
        description:
          "The URL of an image of the embedded chart, with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
      }),
    ),
    sheetsChartProperties: t.Optional(SheetsChartPropertiesSchema),
    spreadsheetId: t.Optional(
      t.String({
        description: 'The ID of the Google Sheets spreadsheet that contains the source chart.',
      }),
    ),
  },
  { description: 'A PageElement kind representing a linked chart embedded from Google Sheets.' },
)

export const TableBorderFillSchema = t.Object(
  { solidFill: t.Optional(SolidFillSchema) },
  { description: 'The fill of the border.' },
)

export const TableBorderPropertiesSchema = t.Object(
  {
    dashStyle: t.Optional(
      t.UnionEnum(
        [
          'DASH_STYLE_UNSPECIFIED',
          'SOLID',
          'DOT',
          'DASH',
          'DASH_DOT',
          'LONG_DASH',
          'LONG_DASH_DOT',
        ],
        { description: 'The dash style of the border.', default: undefined },
      ),
    ),
    tableBorderFill: t.Optional(TableBorderFillSchema),
    weight: t.Optional(DimensionSchema),
  },
  { description: 'The border styling properties of the TableBorderCell.' },
)

export const TableBorderCellSchema = t.Object(
  {
    location: t.Optional(TableCellLocationSchema),
    tableBorderProperties: t.Optional(TableBorderPropertiesSchema),
  },
  { description: 'The properties of each border cell.' },
)

export const TableBorderRowSchema = t.Object(
  {
    tableBorderCells: t.Optional(
      t.Array(TableBorderCellSchema, {
        description:
          "Properties of each border cell. When a border's adjacent table cells are merged, it is not included in the response.",
      }),
    ),
  },
  { description: 'Contents of each border row in a table.' },
)

export const TableColumnPropertiesSchema = t.Object(
  { columnWidth: t.Optional(DimensionSchema) },
  { description: 'Properties of each column in a table.' },
)

export const TableCellBackgroundFillSchema = t.Object(
  {
    propertyState: t.Optional(
      t.UnionEnum(['RENDERED', 'NOT_RENDERED', 'INHERIT'], {
        description:
          'The background fill property state. Updating the fill on a table cell will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a table cell, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
        default: undefined,
      }),
    ),
    solidFill: t.Optional(SolidFillSchema),
  },
  { description: 'The table cell background fill.' },
)

export const TableCellPropertiesSchema = t.Object(
  {
    contentAlignment: t.Optional(
      t.UnionEnum(
        [
          'CONTENT_ALIGNMENT_UNSPECIFIED',
          'CONTENT_ALIGNMENT_UNSUPPORTED',
          'TOP',
          'MIDDLE',
          'BOTTOM',
        ],
        {
          description:
            'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Slides editor.',
          default: undefined,
        },
      ),
    ),
    tableCellBackgroundFill: t.Optional(TableCellBackgroundFillSchema),
  },
  { description: 'The properties of the TableCell.' },
)

export const TableCellSchema = t.Object(
  {
    columnSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column span of the cell.',
      }),
    ),
    location: t.Optional(TableCellLocationSchema),
    rowSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Row span of the cell.',
      }),
    ),
    tableCellProperties: t.Optional(TableCellPropertiesSchema),
    text: t.Optional(TextContentSchema),
  },
  { description: 'Properties and contents of each table cell.' },
)

export const TableRowPropertiesSchema = t.Object(
  { minRowHeight: t.Optional(DimensionSchema) },
  { description: 'Properties of each row in a table.' },
)

export const TableRowSchema = t.Object(
  {
    rowHeight: t.Optional(DimensionSchema),
    tableCells: t.Optional(
      t.Array(TableCellSchema, {
        description:
          'Properties and contents of each cell. Cells that span multiple columns are represented only once with a column_span greater than 1. As a result, the length of this collection does not always match the number of columns of the entire table.',
      }),
    ),
    tableRowProperties: t.Optional(TableRowPropertiesSchema),
  },
  { description: 'Properties and contents of each row in a table.' },
)

export const TableSchema = t.Object(
  {
    columns: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of columns in the table.',
      }),
    ),
    horizontalBorderRows: t.Optional(
      t.Array(TableBorderRowSchema, {
        description:
          "Properties of horizontal cell borders. A table's horizontal cell borders are represented as a grid. The grid has one more row than the number of rows in the table and the same number of columns as the table. For example, if the table is 3 x 3, its horizontal borders will be represented as a grid with 4 rows and 3 columns.",
      }),
    ),
    rows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of rows in the table.',
      }),
    ),
    tableColumns: t.Optional(
      t.Array(TableColumnPropertiesSchema, { description: 'Properties of each column.' }),
    ),
    tableRows: t.Optional(
      t.Array(TableRowSchema, {
        description:
          'Properties and contents of each row. Cells that span multiple rows are contained in only one of these rows and have a row_span greater than 1.',
      }),
    ),
    verticalBorderRows: t.Optional(
      t.Array(TableBorderRowSchema, {
        description:
          "Properties of vertical cell borders. A table's vertical cell borders are represented as a grid. The grid has the same number of rows as the table and one more column than the number of columns in the table. For example, if the table is 3 x 3, its vertical borders will be represented as a grid with 3 rows and 4 columns.",
      }),
    ),
  },
  { description: 'A PageElement kind representing a table.' },
)

export const VideoPropertiesSchema = t.Object(
  {
    autoPlay: t.Optional(
      t.Boolean({
        description:
          'Whether to enable video autoplay when the page is displayed in present mode. Defaults to false.',
      }),
    ),
    end: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The time at which to end playback, measured in seconds from the beginning of the video. If set, the end time should be after the start time. If not set or if you set this to a value that exceeds the video's length, the video will be played until its end.",
      }),
    ),
    mute: t.Optional(
      t.Boolean({
        description: 'Whether to mute the audio during video playback. Defaults to false.',
      }),
    ),
    outline: t.Optional(OutlineSchema),
    start: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The time at which to start playback, measured in seconds from the beginning of the video. If set, the start time should be before the end time. If you set this to a value that exceeds the video's length in seconds, the video will be played from the last second. If not set, the video will be played from the beginning.",
      }),
    ),
  },
  { description: 'The properties of the Video.' },
)

export const VideoSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: "The video source's unique identifier for this video." }),
    ),
    source: t.Optional(
      t.UnionEnum(['SOURCE_UNSPECIFIED', 'YOUTUBE', 'DRIVE'], {
        description: 'The video source.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'An URL to a video. The URL is valid as long as the source video exists and sharing settings do not change.',
      }),
    ),
    videoProperties: t.Optional(VideoPropertiesSchema),
  },
  { description: 'A PageElement kind representing a video.' },
)

export const WordArtSchema = t.Object(
  { renderedText: t.Optional(t.String({ description: 'The text rendered as word art.' })) },
  { description: 'A PageElement kind representing word art.' },
)

export const GroupSchema = t.Recursive((Self) =>
  t.Object(
    {
      children: t.Optional(
        t.Array(
          t.Object(
            {
              description: t.Optional(
                t.String({
                  description:
                    'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
                }),
              ),
              elementGroup: t.Optional(Self),
              image: t.Optional(ImageSchema),
              line: t.Optional(LineSchema),
              objectId: t.Optional(
                t.String({
                  description:
                    'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
                }),
              ),
              shape: t.Optional(ShapeSchema),
              sheetsChart: t.Optional(SheetsChartSchema),
              size: t.Optional(SizeSchema),
              table: t.Optional(TableSchema),
              title: t.Optional(
                t.String({
                  description:
                    'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
                }),
              ),
              transform: t.Optional(AffineTransformSchema),
              video: t.Optional(VideoSchema),
              wordArt: t.Optional(WordArtSchema),
            },
            { description: 'A visual element rendered on a page.' },
          ),
          {
            description:
              'The collection of elements in the group. The minimum size of a group is 2.',
          },
        ),
      ),
    },
    { description: 'A PageElement kind representing a joined collection of PageElements.' },
  ),
)

export const PageElementSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
      }),
    ),
    elementGroup: t.Optional(GroupSchema),
    image: t.Optional(ImageSchema),
    line: t.Optional(LineSchema),
    objectId: t.Optional(
      t.String({
        description:
          'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
      }),
    ),
    shape: t.Optional(ShapeSchema),
    sheetsChart: t.Optional(SheetsChartSchema),
    size: t.Optional(SizeSchema),
    table: t.Optional(TableSchema),
    title: t.Optional(
      t.String({
        description:
          'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
      }),
    ),
    transform: t.Optional(AffineTransformSchema),
    video: t.Optional(VideoSchema),
    wordArt: t.Optional(WordArtSchema),
  },
  { description: 'A visual element rendered on a page.' },
)

export const PageSchema = t.Recursive((Self) =>
  t.Object(
    {
      layoutProperties: t.Optional(LayoutPropertiesSchema),
      masterProperties: t.Optional(MasterPropertiesSchema),
      notesProperties: t.Optional(NotesPropertiesSchema),
      objectId: t.Optional(
        t.String({
          description:
            'The object ID for this page. Object IDs used by Page and PageElement share the same namespace.',
        }),
      ),
      pageElements: t.Optional(
        t.Array(PageElementSchema, { description: 'The page elements rendered on the page.' }),
      ),
      pageProperties: t.Optional(PagePropertiesSchema),
      pageType: t.Optional(
        t.UnionEnum(['SLIDE', 'MASTER', 'LAYOUT', 'NOTES', 'NOTES_MASTER'], {
          description: 'The type of the page.',
          default: undefined,
        }),
      ),
      revisionId: t.Optional(
        t.String({
          description:
            "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
        }),
      ),
      slideProperties: t.Optional(
        t.Object(
          {
            isSkipped: t.Optional(
              t.Boolean({
                description:
                  'Whether the slide is skipped in the presentation mode. Defaults to false.',
              }),
            ),
            layoutObjectId: t.Optional(
              t.String({
                description:
                  'The object ID of the layout that this slide is based on. This property is read-only.',
              }),
            ),
            masterObjectId: t.Optional(
              t.String({
                description:
                  'The object ID of the master that this slide is based on. This property is read-only.',
              }),
            ),
            notesPage: t.Optional(Self),
          },
          {
            description:
              'The properties of Page that are only relevant for pages with page_type SLIDE.',
          },
        ),
      ),
    },
    { description: 'A page in a presentation.' },
  ),
)

export const SlidePropertiesSchema = t.Object(
  {
    isSkipped: t.Optional(
      t.Boolean({
        description: 'Whether the slide is skipped in the presentation mode. Defaults to false.',
      }),
    ),
    layoutObjectId: t.Optional(
      t.String({
        description:
          'The object ID of the layout that this slide is based on. This property is read-only.',
      }),
    ),
    masterObjectId: t.Optional(
      t.String({
        description:
          'The object ID of the master that this slide is based on. This property is read-only.',
      }),
    ),
    notesPage: t.Optional(PageSchema),
  },
  { description: 'The properties of Page that are only relevant for pages with page_type SLIDE.' },
)

export const UpdateSlidePropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root \'slideProperties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update whether a slide is skipped, set `fields` to `"isSkipped"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the slide the update is applied to.' }),
    ),
    slideProperties: t.Optional(SlidePropertiesSchema),
  },
  { description: 'Updates the properties of a Slide.' },
)

export const UpdateSlidesPositionRequestSchema = t.Object(
  {
    insertionIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index where the slides should be inserted, based on the slide arrangement before the move takes place. Must be between zero and the number of slides in the presentation, inclusive.',
      }),
    ),
    slideObjectIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of the slides in the presentation that should be moved. The slides in this list must be in existing presentation order, without duplicates.',
      }),
    ),
  },
  { description: 'Updates the position of slides in the presentation.' },
)

export const UpdateTableBorderPropertiesRequestSchema = t.Object(
  {
    borderPosition: t.Optional(
      t.UnionEnum(
        [
          'ALL',
          'BOTTOM',
          'INNER',
          'INNER_HORIZONTAL',
          'INNER_VERTICAL',
          'LEFT',
          'OUTER',
          'RIGHT',
          'TOP',
        ],
        {
          description:
            'The border position in the table range the updates should apply to. If a border position is not specified, the updates will apply to all borders in the table range.',
          default: undefined,
        },
      ),
    ),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableBorderProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table border solid fill color, set `fields` to `"tableBorderFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: t.Optional(t.String({ description: 'The object ID of the table.' })),
    tableBorderProperties: t.Optional(TableBorderPropertiesSchema),
    tableRange: t.Optional(TableRangeSchema),
  },
  { description: 'Updates the properties of the table borders in a Table.' },
)

export const UpdateTableCellPropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableCellProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background solid fill color, set `fields` to `"tableCellBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: t.Optional(t.String({ description: 'The object ID of the table.' })),
    tableCellProperties: t.Optional(TableCellPropertiesSchema),
    tableRange: t.Optional(TableRangeSchema),
  },
  { description: 'Update the properties of a TableCell.' },
)

export const UpdateTableColumnPropertiesRequestSchema = t.Object(
  {
    columnIndices: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The list of zero-based indices specifying which columns to update. If no indices are provided, all columns in the table will be updated.',
      }),
    ),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"column_width"`. If \'"column_width"\' is included in the field mask but the property is left unset, the column width will default to 406,400 EMU (32 points).',
      }),
    ),
    objectId: t.Optional(t.String({ description: 'The object ID of the table.' })),
    tableColumnProperties: t.Optional(TableColumnPropertiesSchema),
  },
  { description: 'Updates the properties of a Table column.' },
)

export const UpdateTableRowPropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableRowProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`. If \'"min_row_height"\' is included in the field mask but the property is left unset, the minimum row height will default to 0.',
      }),
    ),
    objectId: t.Optional(t.String({ description: 'The object ID of the table.' })),
    rowIndices: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The list of zero-based indices specifying which rows to update. If no indices are provided, all rows in the table will be updated.',
      }),
    ),
    tableRowProperties: t.Optional(TableRowPropertiesSchema),
  },
  { description: 'Updates the properties of a Table row.' },
)

export const UpdateTextStyleRequestSchema = t.Object(
  {
    cellLocation: t.Optional(TableCellLocationSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the shape or table with the text to be styled.' }),
    ),
    style: t.Optional(TextStyleSchema),
    textRange: t.Optional(RangeSchema),
  },
  { description: 'Update the styling of text in a Shape or Table.' },
)

export const UpdateVideoPropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `videoProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the video outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: t.Optional(
      t.String({ description: 'The object ID of the video the updates are applied to.' }),
    ),
    videoProperties: t.Optional(VideoPropertiesSchema),
  },
  { description: 'Update the properties of a Video.' },
)

export const RequestSchema = t.Object(
  {
    createImage: t.Optional(CreateImageRequestSchema),
    createLine: t.Optional(CreateLineRequestSchema),
    createParagraphBullets: t.Optional(CreateParagraphBulletsRequestSchema),
    createShape: t.Optional(CreateShapeRequestSchema),
    createSheetsChart: t.Optional(CreateSheetsChartRequestSchema),
    createSlide: t.Optional(CreateSlideRequestSchema),
    createTable: t.Optional(CreateTableRequestSchema),
    createVideo: t.Optional(CreateVideoRequestSchema),
    deleteObject: t.Optional(DeleteObjectRequestSchema),
    deleteParagraphBullets: t.Optional(DeleteParagraphBulletsRequestSchema),
    deleteTableColumn: t.Optional(DeleteTableColumnRequestSchema),
    deleteTableRow: t.Optional(DeleteTableRowRequestSchema),
    deleteText: t.Optional(DeleteTextRequestSchema),
    duplicateObject: t.Optional(DuplicateObjectRequestSchema),
    groupObjects: t.Optional(GroupObjectsRequestSchema),
    insertTableColumns: t.Optional(InsertTableColumnsRequestSchema),
    insertTableRows: t.Optional(InsertTableRowsRequestSchema),
    insertText: t.Optional(InsertTextRequestSchema),
    mergeTableCells: t.Optional(MergeTableCellsRequestSchema),
    refreshSheetsChart: t.Optional(RefreshSheetsChartRequestSchema),
    replaceAllShapesWithImage: t.Optional(ReplaceAllShapesWithImageRequestSchema),
    replaceAllShapesWithSheetsChart: t.Optional(ReplaceAllShapesWithSheetsChartRequestSchema),
    replaceAllText: t.Optional(ReplaceAllTextRequestSchema),
    replaceImage: t.Optional(ReplaceImageRequestSchema),
    rerouteLine: t.Optional(RerouteLineRequestSchema),
    ungroupObjects: t.Optional(UngroupObjectsRequestSchema),
    unmergeTableCells: t.Optional(UnmergeTableCellsRequestSchema),
    updateImageProperties: t.Optional(UpdateImagePropertiesRequestSchema),
    updateLineCategory: t.Optional(UpdateLineCategoryRequestSchema),
    updateLineProperties: t.Optional(UpdateLinePropertiesRequestSchema),
    updatePageElementAltText: t.Optional(UpdatePageElementAltTextRequestSchema),
    updatePageElementTransform: t.Optional(UpdatePageElementTransformRequestSchema),
    updatePageElementsZOrder: t.Optional(UpdatePageElementsZOrderRequestSchema),
    updatePageProperties: t.Optional(UpdatePagePropertiesRequestSchema),
    updateParagraphStyle: t.Optional(UpdateParagraphStyleRequestSchema),
    updateShapeProperties: t.Optional(UpdateShapePropertiesRequestSchema),
    updateSlideProperties: t.Optional(UpdateSlidePropertiesRequestSchema),
    updateSlidesPosition: t.Optional(UpdateSlidesPositionRequestSchema),
    updateTableBorderProperties: t.Optional(UpdateTableBorderPropertiesRequestSchema),
    updateTableCellProperties: t.Optional(UpdateTableCellPropertiesRequestSchema),
    updateTableColumnProperties: t.Optional(UpdateTableColumnPropertiesRequestSchema),
    updateTableRowProperties: t.Optional(UpdateTableRowPropertiesRequestSchema),
    updateTextStyle: t.Optional(UpdateTextStyleRequestSchema),
    updateVideoProperties: t.Optional(UpdateVideoPropertiesRequestSchema),
  },
  { description: 'A single kind of update to apply to a presentation.' },
)

export const WriteControlSchema = t.Object(
  {
    requiredRevisionId: t.Optional(
      t.String({
        description:
          "The revision ID of the presentation required for the write request. If specified and the required revision ID doesn't match the presentation's current revision ID, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.",
      }),
    ),
  },
  { description: 'Provides control over how write requests are executed.' },
)

export const BatchUpdatePresentationRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(RequestSchema, { description: 'A list of updates to apply to the presentation.' }),
    ),
    writeControl: t.Optional(WriteControlSchema),
  },
  { description: 'Request message for PresentationsService.BatchUpdatePresentation.' },
)

export const CreateImageResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the created image.' })) },
  { description: 'The result of creating an image.' },
)

export const CreateLineResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the created line.' })) },
  { description: 'The result of creating a line.' },
)

export const CreateShapeResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the created shape.' })) },
  { description: 'The result of creating a shape.' },
)

export const CreateSheetsChartResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the created chart.' })) },
  { description: 'The result of creating an embedded Google Sheets chart.' },
)

export const CreateSlideResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the created slide.' })) },
  { description: 'The result of creating a slide.' },
)

export const CreateTableResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the created table.' })) },
  { description: 'The result of creating a table.' },
)

export const CreateVideoResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the created video.' })) },
  { description: 'The result of creating a video.' },
)

export const DuplicateObjectResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The ID of the new duplicate object.' })) },
  { description: 'The response of duplicating an object.' },
)

export const GroupObjectsResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the created group.' })) },
  { description: 'The result of grouping objects.' },
)

export const ReplaceAllShapesWithImageResponseSchema = t.Object(
  {
    occurrencesChanged: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of shapes replaced with images.',
      }),
    ),
  },
  { description: 'The result of replacing shapes with an image.' },
)

export const ReplaceAllShapesWithSheetsChartResponseSchema = t.Object(
  {
    occurrencesChanged: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of shapes replaced with charts.',
      }),
    ),
  },
  { description: 'The result of replacing shapes with a Google Sheets chart.' },
)

export const ReplaceAllTextResponseSchema = t.Object(
  {
    occurrencesChanged: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of occurrences changed by replacing all text.',
      }),
    ),
  },
  { description: 'The result of replacing text.' },
)

export const ResponseSchema = t.Object(
  {
    createImage: t.Optional(CreateImageResponseSchema),
    createLine: t.Optional(CreateLineResponseSchema),
    createShape: t.Optional(CreateShapeResponseSchema),
    createSheetsChart: t.Optional(CreateSheetsChartResponseSchema),
    createSlide: t.Optional(CreateSlideResponseSchema),
    createTable: t.Optional(CreateTableResponseSchema),
    createVideo: t.Optional(CreateVideoResponseSchema),
    duplicateObject: t.Optional(DuplicateObjectResponseSchema),
    groupObjects: t.Optional(GroupObjectsResponseSchema),
    replaceAllShapesWithImage: t.Optional(ReplaceAllShapesWithImageResponseSchema),
    replaceAllShapesWithSheetsChart: t.Optional(ReplaceAllShapesWithSheetsChartResponseSchema),
    replaceAllText: t.Optional(ReplaceAllTextResponseSchema),
  },
  { description: 'A single response from an update.' },
)

export const BatchUpdatePresentationResponseSchema = t.Object(
  {
    presentationId: t.Optional(
      t.String({ description: 'The presentation the updates were applied to.' }),
    ),
    replies: t.Optional(
      t.Array(ResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
      }),
    ),
    writeControl: t.Optional(WriteControlSchema),
  },
  { description: 'Response message from a batch update.' },
)

export const PresentationSchema = t.Object(
  {
    layouts: t.Optional(
      t.Array(PageSchema, {
        description:
          'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
      }),
    ),
    locale: t.Optional(
      t.String({ description: 'The locale of the presentation, as an IETF BCP 47 language tag.' }),
    ),
    masters: t.Optional(
      t.Array(PageSchema, {
        description:
          'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
      }),
    ),
    notesMaster: t.Optional(PageSchema),
    pageSize: t.Optional(SizeSchema),
    presentationId: t.Optional(t.String({ description: 'The ID of the presentation.' })),
    revisionId: t.Optional(
      t.String({
        description:
          "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
      }),
    ),
    slides: t.Optional(
      t.Array(PageSchema, {
        description:
          'The slides in the presentation. A slide inherits properties from a slide layout.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the presentation.' })),
  },
  { description: 'A Google Slides presentation.' },
)

export const ThumbnailSchema = t.Object(
  {
    contentUrl: t.Optional(
      t.String({
        description:
          "The content URL of the thumbnail image. The URL to the image has a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change. The mime type of the thumbnail image is the same as specified in the `GetPageThumbnailRequest`.",
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The positive height in pixels of the thumbnail image.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The positive width in pixels of the thumbnail image.',
      }),
    ),
  },
  { description: 'The thumbnail of a page.' },
)
