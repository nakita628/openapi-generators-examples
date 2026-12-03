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

export const AffineTransformSchema = Type.Object(
  {
    scaleX: Type.Optional(Type.Number({ description: 'The X coordinate scaling element.' })),
    scaleY: Type.Optional(Type.Number({ description: 'The Y coordinate scaling element.' })),
    shearX: Type.Optional(Type.Number({ description: 'The X coordinate shearing element.' })),
    shearY: Type.Optional(Type.Number({ description: 'The Y coordinate shearing element.' })),
    translateX: Type.Optional(
      Type.Number({ description: 'The X coordinate translation element.' }),
    ),
    translateY: Type.Optional(
      Type.Number({ description: 'The Y coordinate translation element.' }),
    ),
    unit: Type.Optional(
      Type.Union([Type.Literal('UNIT_UNSPECIFIED'), Type.Literal('EMU'), Type.Literal('PT')], {
        description: 'The units for translate elements.',
      }),
    ),
  },
  {
    ref: 'AffineTransform',
    description:
      "AffineTransform uses a 3x3 matrix with an implied last row of [ 0 0 1 ] to transform source coordinates (x,y) into destination coordinates (x', y') according to: x' x = shear_y scale_y translate_y 1 [ 1 ] After transformation, x' = scale_x * x + shear_x * y + translate_x; y' = scale_y * y + shear_y * x + translate_y; This message is therefore composed of these six matrix elements.",
  },
)

export type AffineTransform = Static<typeof AffineTransformSchema>

export const RgbColorSchema = Type.Object(
  {
    blue: Type.Optional(
      Type.Number({ description: 'The blue component of the color, from 0.0 to 1.0.' }),
    ),
    green: Type.Optional(
      Type.Number({ description: 'The green component of the color, from 0.0 to 1.0.' }),
    ),
    red: Type.Optional(
      Type.Number({ description: 'The red component of the color, from 0.0 to 1.0.' }),
    ),
  },
  { ref: 'RgbColor', description: 'An RGB color.' },
)

export type RgbColor = Static<typeof RgbColorSchema>

export const OpaqueColorSchema = Type.Object(
  {
    rgbColor: Type.Optional(RgbColorSchema),
    themeColor: Type.Optional(
      Type.Union(
        [
          Type.Literal('THEME_COLOR_TYPE_UNSPECIFIED'),
          Type.Literal('DARK1'),
          Type.Literal('LIGHT1'),
          Type.Literal('DARK2'),
          Type.Literal('LIGHT2'),
          Type.Literal('ACCENT1'),
          Type.Literal('ACCENT2'),
          Type.Literal('ACCENT3'),
          Type.Literal('ACCENT4'),
          Type.Literal('ACCENT5'),
          Type.Literal('ACCENT6'),
          Type.Literal('HYPERLINK'),
          Type.Literal('FOLLOWED_HYPERLINK'),
          Type.Literal('TEXT1'),
          Type.Literal('BACKGROUND1'),
          Type.Literal('TEXT2'),
          Type.Literal('BACKGROUND2'),
        ],
        { description: 'An opaque theme color.' },
      ),
    ),
  },
  { ref: 'OpaqueColor', description: 'A themeable solid color value.' },
)

export type OpaqueColor = Static<typeof OpaqueColorSchema>

export const OptionalColorSchema = Type.Object(
  { opaqueColor: Type.Optional(OpaqueColorSchema) },
  {
    ref: 'OptionalColor',
    description: 'A color that can either be fully opaque or fully transparent.',
  },
)

export type OptionalColor = Static<typeof OptionalColorSchema>

export const DimensionSchema = Type.Object(
  {
    magnitude: Type.Optional(Type.Number({ description: 'The magnitude.' })),
    unit: Type.Optional(
      Type.Union([Type.Literal('UNIT_UNSPECIFIED'), Type.Literal('EMU'), Type.Literal('PT')], {
        description: 'The units for magnitude.',
      }),
    ),
  },
  { ref: 'Dimension', description: 'A magnitude in a single direction in the specified units.' },
)

export type Dimension = Static<typeof DimensionSchema>

export const LinkSchema = Type.Object(
  {
    pageObjectId: Type.Optional(
      Type.String({
        description:
          'If set, indicates this is a link to the specific page in this presentation with this ID. A page with this ID may not exist.',
      }),
    ),
    relativeLink: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATIVE_SLIDE_LINK_UNSPECIFIED'),
          Type.Literal('NEXT_SLIDE'),
          Type.Literal('PREVIOUS_SLIDE'),
          Type.Literal('FIRST_SLIDE'),
          Type.Literal('LAST_SLIDE'),
        ],
        {
          description:
            'If set, indicates this is a link to a slide in this presentation, addressed by its position.',
        },
      ),
    ),
    slideIndex: Type.Optional(
      Type.Integer({
        description:
          'If set, indicates this is a link to the slide at this zero-based index in the presentation. There may not be a slide at this index.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'If set, indicates this is a link to the external web page at this URL.',
      }),
    ),
  },
  { ref: 'Link', description: 'A hypertext link.' },
)

export type Link = Static<typeof LinkSchema>

export const WeightedFontFamilySchema = Type.Object(
  {
    fontFamily: Type.Optional(
      Type.String({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        description:
          'The rendered weight of the text. This field can have any value that is a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. Weights greater than or equal to `700` are considered bold, and weights less than `700`are not bold. The default value is `400` ("normal").',
      }),
    ),
  },
  {
    ref: 'WeightedFontFamily',
    description: 'Represents a font family and weight used to style a TextRun.',
  },
)

export type WeightedFontFamily = Static<typeof WeightedFontFamilySchema>

export const TextStyleSchema = Type.Object(
  {
    backgroundColor: Type.Optional(OptionalColorSchema),
    baselineOffset: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASELINE_OFFSET_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('SUPERSCRIPT'),
          Type.Literal('SUBSCRIPT'),
        ],
        {
          description:
            "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. The `font_size` itself is not affected by changes in this field.",
        },
      ),
    ),
    bold: Type.Optional(
      Type.Boolean({ description: 'Whether or not the text is rendered as bold.' }),
    ),
    fontFamily: Type.Optional(
      Type.String({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`. Some fonts can affect the weight of the text. If an update request specifies values for both `font_family` and `bold`, the explicitly-set `bold` value is used.',
      }),
    ),
    fontSize: Type.Optional(DimensionSchema),
    foregroundColor: Type.Optional(OptionalColorSchema),
    italic: Type.Optional(Type.Boolean({ description: 'Whether or not the text is italicized.' })),
    link: Type.Optional(LinkSchema),
    smallCaps: Type.Optional(
      Type.Boolean({ description: 'Whether or not the text is in small capital letters.' }),
    ),
    strikethrough: Type.Optional(
      Type.Boolean({ description: 'Whether or not the text is struck through.' }),
    ),
    underline: Type.Optional(
      Type.Boolean({ description: 'Whether or not the text is underlined.' }),
    ),
    weightedFontFamily: Type.Optional(WeightedFontFamilySchema),
  },
  {
    ref: 'TextStyle',
    description:
      'Represents the styling that can be applied to a TextRun. If this text is contained in a shape with a parent placeholder, then these text styles may be inherited from the parent. Which text styles are inherited depend on the nesting level of lists: * A text run in a paragraph that is not in a list will inherit its text style from the the newline character in the paragraph at the 0 nesting level of the list inside the parent placeholder. * A text run in a paragraph that is in a list will inherit its text style from the newline character in the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited text styles are represented as unset fields in this message. If text is contained in a shape without a parent placeholder, unsetting these fields will revert the style to a value matching the defaults in the Slides editor.',
  },
)

export type TextStyle = Static<typeof TextStyleSchema>

export const AutoTextSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The rendered content of this auto text, if available.' }),
    ),
    style: Type.Optional(TextStyleSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('SLIDE_NUMBER')], {
        description: 'The type of this auto text.',
      }),
    ),
  },
  { ref: 'AutoText', description: 'A TextElement kind that represents auto text.' },
)

export type AutoText = Static<typeof AutoTextSchema>

export const AutofitSchema = Type.Object(
  {
    autofitType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTOFIT_TYPE_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('TEXT_AUTOFIT'),
          Type.Literal('SHAPE_AUTOFIT'),
        ],
        {
          description:
            'The autofit type of the shape. If the autofit type is AUTOFIT_TYPE_UNSPECIFIED, the autofit type is inherited from a parent placeholder if it exists. The field is automatically set to NONE if a request is made that might affect text fitting within its bounding text box. In this case the font_scale is applied to the font_size and the line_spacing_reduction is applied to the line_spacing. Both properties are also reset to default values.',
        },
      ),
    ),
    fontScale: Type.Optional(
      Type.Number({
        description:
          'The font scale applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 1. For TEXT_AUTOFIT, this value multiplied by the font_size gives the font size that is rendered in the editor. This property is read-only.',
      }),
    ),
    lineSpacingReduction: Type.Optional(
      Type.Number({
        description:
          'The line spacing reduction applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 0. For TEXT_AUTOFIT, this value subtracted from the line_spacing gives the line spacing that is rendered in the editor. This property is read-only.',
      }),
    ),
  },
  { ref: 'Autofit', description: 'The autofit properties of a Shape.' },
)

export type Autofit = Static<typeof AutofitSchema>

export const SizeSchema = Type.Object(
  { height: Type.Optional(DimensionSchema), width: Type.Optional(DimensionSchema) },
  { ref: 'Size', description: 'A width and height.' },
)

export type Size = Static<typeof SizeSchema>

export const PageElementPropertiesSchema = Type.Object(
  {
    pageObjectId: Type.Optional(
      Type.String({ description: 'The object ID of the page where the element is located.' }),
    ),
    size: Type.Optional(SizeSchema),
    transform: Type.Optional(AffineTransformSchema),
  },
  {
    ref: 'PageElementProperties',
    description:
      'Common properties for a page element. Note: When you initially create a PageElement, the API may modify the values of both `size` and `transform`, but the visual size will be unchanged.',
  },
)

export type PageElementProperties = Static<typeof PageElementPropertiesSchema>

export const CreateImageRequestSchema = Type.Object(
  {
    elementProperties: Type.Optional(PageElementPropertiesSchema),
    objectId: Type.Optional(
      Type.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50 MB in size, can't exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF formats. The provided URL must be publicly accessible and up to 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
      }),
    ),
  },
  { ref: 'CreateImageRequest', description: 'Creates an image.' },
)

export type CreateImageRequest = Static<typeof CreateImageRequestSchema>

export const CreateLineRequestSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_CATEGORY_UNSPECIFIED'),
          Type.Literal('STRAIGHT'),
          Type.Literal('BENT'),
          Type.Literal('CURVED'),
        ],
        {
          description:
            "The category of the line to be created. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence. If you do not specify a value for `category`, but specify a value for `line_category`, then the specified `line_category` value is used. If you do not specify either, then STRAIGHT is used.",
        },
      ),
    ),
    elementProperties: Type.Optional(PageElementPropertiesSchema),
    lineCategory: Type.Optional(
      Type.Union([Type.Literal('STRAIGHT'), Type.Literal('BENT'), Type.Literal('CURVED')], {
        description:
          "The category of the line to be created. *Deprecated*: use `category` instead. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence.",
        deprecated: true,
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
  },
  { ref: 'CreateLineRequest', description: 'Creates a line.' },
)

export type CreateLineRequest = Static<typeof CreateLineRequestSchema>

export const TableCellLocationSchema = Type.Object(
  {
    columnIndex: Type.Optional(Type.Integer({ description: 'The 0-based column index.' })),
    rowIndex: Type.Optional(Type.Integer({ description: 'The 0-based row index.' })),
  },
  { ref: 'TableCellLocation', description: 'A location of a single table cell within a table.' },
)

export type TableCellLocation = Static<typeof TableCellLocationSchema>

export const RangeSchema = Type.Object(
  {
    endIndex: Type.Optional(
      Type.Integer({
        description:
          'The optional zero-based index of the end of the collection. Required for `FIXED_RANGE` ranges.',
      }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The optional zero-based index of the beginning of the collection. Required for `FIXED_RANGE` and `FROM_START_INDEX` ranges.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('RANGE_TYPE_UNSPECIFIED'),
          Type.Literal('FIXED_RANGE'),
          Type.Literal('FROM_START_INDEX'),
          Type.Literal('ALL'),
        ],
        { description: 'The type of range.' },
      ),
    ),
  },
  {
    ref: 'Range',
    description:
      'Specifies a contiguous range of an indexed collection, such as characters in text.',
  },
)

export type Range = Static<typeof RangeSchema>

export const CreateParagraphBulletsRequestSchema = Type.Object(
  {
    bulletPreset: Type.Optional(
      Type.Union(
        [
          Type.Literal('BULLET_DISC_CIRCLE_SQUARE'),
          Type.Literal('BULLET_DIAMONDX_ARROW3D_SQUARE'),
          Type.Literal('BULLET_CHECKBOX'),
          Type.Literal('BULLET_ARROW_DIAMOND_DISC'),
          Type.Literal('BULLET_STAR_CIRCLE_SQUARE'),
          Type.Literal('BULLET_ARROW3D_CIRCLE_SQUARE'),
          Type.Literal('BULLET_LEFTTRIANGLE_DIAMOND_DISC'),
          Type.Literal('BULLET_DIAMONDX_HOLLOWDIAMOND_SQUARE'),
          Type.Literal('BULLET_DIAMOND_CIRCLE_SQUARE'),
          Type.Literal('NUMBERED_DIGIT_ALPHA_ROMAN'),
          Type.Literal('NUMBERED_DIGIT_ALPHA_ROMAN_PARENS'),
          Type.Literal('NUMBERED_DIGIT_NESTED'),
          Type.Literal('NUMBERED_UPPERALPHA_ALPHA_ROMAN'),
          Type.Literal('NUMBERED_UPPERROMAN_UPPERALPHA_DIGIT'),
          Type.Literal('NUMBERED_ZERODIGIT_ALPHA_ROMAN'),
        ],
        {
          description:
            'The kinds of bullet glyphs to be used. Defaults to the `BULLET_DISC_CIRCLE_SQUARE` preset.',
        },
      ),
    ),
    cellLocation: Type.Optional(TableCellLocationSchema),
    objectId: Type.Optional(
      Type.String({
        description: 'The object ID of the shape or table containing the text to add bullets to.',
      }),
    ),
    textRange: Type.Optional(RangeSchema),
  },
  {
    ref: 'CreateParagraphBulletsRequest',
    description:
      'Creates bullets for all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  },
)

export type CreateParagraphBulletsRequest = Static<typeof CreateParagraphBulletsRequestSchema>

export const CreateShapeRequestSchema = Type.Object(
  {
    elementProperties: Type.Optional(PageElementPropertiesSchema),
    objectId: Type.Optional(
      Type.String({
        description:
          'A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
      }),
    ),
    shapeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('TEXT_BOX'),
          Type.Literal('RECTANGLE'),
          Type.Literal('ROUND_RECTANGLE'),
          Type.Literal('ELLIPSE'),
          Type.Literal('ARC'),
          Type.Literal('BENT_ARROW'),
          Type.Literal('BENT_UP_ARROW'),
          Type.Literal('BEVEL'),
          Type.Literal('BLOCK_ARC'),
          Type.Literal('BRACE_PAIR'),
          Type.Literal('BRACKET_PAIR'),
          Type.Literal('CAN'),
          Type.Literal('CHEVRON'),
          Type.Literal('CHORD'),
          Type.Literal('CLOUD'),
          Type.Literal('CORNER'),
          Type.Literal('CUBE'),
          Type.Literal('CURVED_DOWN_ARROW'),
          Type.Literal('CURVED_LEFT_ARROW'),
          Type.Literal('CURVED_RIGHT_ARROW'),
          Type.Literal('CURVED_UP_ARROW'),
          Type.Literal('DECAGON'),
          Type.Literal('DIAGONAL_STRIPE'),
          Type.Literal('DIAMOND'),
          Type.Literal('DODECAGON'),
          Type.Literal('DONUT'),
          Type.Literal('DOUBLE_WAVE'),
          Type.Literal('DOWN_ARROW'),
          Type.Literal('DOWN_ARROW_CALLOUT'),
          Type.Literal('FOLDED_CORNER'),
          Type.Literal('FRAME'),
          Type.Literal('HALF_FRAME'),
          Type.Literal('HEART'),
          Type.Literal('HEPTAGON'),
          Type.Literal('HEXAGON'),
          Type.Literal('HOME_PLATE'),
          Type.Literal('HORIZONTAL_SCROLL'),
          Type.Literal('IRREGULAR_SEAL_1'),
          Type.Literal('IRREGULAR_SEAL_2'),
          Type.Literal('LEFT_ARROW'),
          Type.Literal('LEFT_ARROW_CALLOUT'),
          Type.Literal('LEFT_BRACE'),
          Type.Literal('LEFT_BRACKET'),
          Type.Literal('LEFT_RIGHT_ARROW'),
          Type.Literal('LEFT_RIGHT_ARROW_CALLOUT'),
          Type.Literal('LEFT_RIGHT_UP_ARROW'),
          Type.Literal('LEFT_UP_ARROW'),
          Type.Literal('LIGHTNING_BOLT'),
          Type.Literal('MATH_DIVIDE'),
          Type.Literal('MATH_EQUAL'),
          Type.Literal('MATH_MINUS'),
          Type.Literal('MATH_MULTIPLY'),
          Type.Literal('MATH_NOT_EQUAL'),
          Type.Literal('MATH_PLUS'),
          Type.Literal('MOON'),
          Type.Literal('NO_SMOKING'),
          Type.Literal('NOTCHED_RIGHT_ARROW'),
          Type.Literal('OCTAGON'),
          Type.Literal('PARALLELOGRAM'),
          Type.Literal('PENTAGON'),
          Type.Literal('PIE'),
          Type.Literal('PLAQUE'),
          Type.Literal('PLUS'),
          Type.Literal('QUAD_ARROW'),
          Type.Literal('QUAD_ARROW_CALLOUT'),
          Type.Literal('RIBBON'),
          Type.Literal('RIBBON_2'),
          Type.Literal('RIGHT_ARROW'),
          Type.Literal('RIGHT_ARROW_CALLOUT'),
          Type.Literal('RIGHT_BRACE'),
          Type.Literal('RIGHT_BRACKET'),
          Type.Literal('ROUND_1_RECTANGLE'),
          Type.Literal('ROUND_2_DIAGONAL_RECTANGLE'),
          Type.Literal('ROUND_2_SAME_RECTANGLE'),
          Type.Literal('RIGHT_TRIANGLE'),
          Type.Literal('SMILEY_FACE'),
          Type.Literal('SNIP_1_RECTANGLE'),
          Type.Literal('SNIP_2_DIAGONAL_RECTANGLE'),
          Type.Literal('SNIP_2_SAME_RECTANGLE'),
          Type.Literal('SNIP_ROUND_RECTANGLE'),
          Type.Literal('STAR_10'),
          Type.Literal('STAR_12'),
          Type.Literal('STAR_16'),
          Type.Literal('STAR_24'),
          Type.Literal('STAR_32'),
          Type.Literal('STAR_4'),
          Type.Literal('STAR_5'),
          Type.Literal('STAR_6'),
          Type.Literal('STAR_7'),
          Type.Literal('STAR_8'),
          Type.Literal('STRIPED_RIGHT_ARROW'),
          Type.Literal('SUN'),
          Type.Literal('TRAPEZOID'),
          Type.Literal('TRIANGLE'),
          Type.Literal('UP_ARROW'),
          Type.Literal('UP_ARROW_CALLOUT'),
          Type.Literal('UP_DOWN_ARROW'),
          Type.Literal('UTURN_ARROW'),
          Type.Literal('VERTICAL_SCROLL'),
          Type.Literal('WAVE'),
          Type.Literal('WEDGE_ELLIPSE_CALLOUT'),
          Type.Literal('WEDGE_RECTANGLE_CALLOUT'),
          Type.Literal('WEDGE_ROUND_RECTANGLE_CALLOUT'),
          Type.Literal('FLOW_CHART_ALTERNATE_PROCESS'),
          Type.Literal('FLOW_CHART_COLLATE'),
          Type.Literal('FLOW_CHART_CONNECTOR'),
          Type.Literal('FLOW_CHART_DECISION'),
          Type.Literal('FLOW_CHART_DELAY'),
          Type.Literal('FLOW_CHART_DISPLAY'),
          Type.Literal('FLOW_CHART_DOCUMENT'),
          Type.Literal('FLOW_CHART_EXTRACT'),
          Type.Literal('FLOW_CHART_INPUT_OUTPUT'),
          Type.Literal('FLOW_CHART_INTERNAL_STORAGE'),
          Type.Literal('FLOW_CHART_MAGNETIC_DISK'),
          Type.Literal('FLOW_CHART_MAGNETIC_DRUM'),
          Type.Literal('FLOW_CHART_MAGNETIC_TAPE'),
          Type.Literal('FLOW_CHART_MANUAL_INPUT'),
          Type.Literal('FLOW_CHART_MANUAL_OPERATION'),
          Type.Literal('FLOW_CHART_MERGE'),
          Type.Literal('FLOW_CHART_MULTIDOCUMENT'),
          Type.Literal('FLOW_CHART_OFFLINE_STORAGE'),
          Type.Literal('FLOW_CHART_OFFPAGE_CONNECTOR'),
          Type.Literal('FLOW_CHART_ONLINE_STORAGE'),
          Type.Literal('FLOW_CHART_OR'),
          Type.Literal('FLOW_CHART_PREDEFINED_PROCESS'),
          Type.Literal('FLOW_CHART_PREPARATION'),
          Type.Literal('FLOW_CHART_PROCESS'),
          Type.Literal('FLOW_CHART_PUNCHED_CARD'),
          Type.Literal('FLOW_CHART_PUNCHED_TAPE'),
          Type.Literal('FLOW_CHART_SORT'),
          Type.Literal('FLOW_CHART_SUMMING_JUNCTION'),
          Type.Literal('FLOW_CHART_TERMINATOR'),
          Type.Literal('ARROW_EAST'),
          Type.Literal('ARROW_NORTH_EAST'),
          Type.Literal('ARROW_NORTH'),
          Type.Literal('SPEECH'),
          Type.Literal('STARBURST'),
          Type.Literal('TEARDROP'),
          Type.Literal('ELLIPSE_RIBBON'),
          Type.Literal('ELLIPSE_RIBBON_2'),
          Type.Literal('CLOUD_CALLOUT'),
          Type.Literal('CUSTOM'),
        ],
        { description: 'The shape type.' },
      ),
    ),
  },
  { ref: 'CreateShapeRequest', description: 'Creates a new shape.' },
)

export type CreateShapeRequest = Static<typeof CreateShapeRequestSchema>

export const CreateSheetsChartRequestSchema = Type.Object(
  {
    chartId: Type.Optional(
      Type.Integer({
        description: 'The ID of the specific chart in the Google Sheets spreadsheet.',
      }),
    ),
    elementProperties: Type.Optional(PageElementPropertiesSchema),
    linkingMode: Type.Optional(
      Type.Union([Type.Literal('NOT_LINKED_IMAGE'), Type.Literal('LINKED')], {
        description:
          'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description:
          'A user-supplied object ID. If specified, the ID must be unique among all pages and page elements in the presentation. The ID should start with a word character [a-zA-Z0-9_] and then followed by any number of the following characters [a-zA-Z0-9_-:]. The length of the ID should not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({
        description:
          'The ID of the Google Sheets spreadsheet that contains the chart. You might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).',
      }),
    ),
  },
  {
    ref: 'CreateSheetsChartRequest',
    description:
      'Creates an embedded Google Sheets chart. NOTE: Chart creation requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, drive.file, or drive OAuth scopes.',
  },
)

export type CreateSheetsChartRequest = Static<typeof CreateSheetsChartRequestSchema>

export const PlaceholderSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Integer({
        description:
          'The index of the placeholder. If the same placeholder types are present in the same page, they would have different index values.',
      }),
    ),
    parentObjectId: Type.Optional(
      Type.String({
        description:
          "The object ID of this shape's parent placeholder. If unset, the parent placeholder shape does not exist, so the shape does not inherit properties from any other shape.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('NONE'),
          Type.Literal('BODY'),
          Type.Literal('CHART'),
          Type.Literal('CLIP_ART'),
          Type.Literal('CENTERED_TITLE'),
          Type.Literal('DIAGRAM'),
          Type.Literal('DATE_AND_TIME'),
          Type.Literal('FOOTER'),
          Type.Literal('HEADER'),
          Type.Literal('MEDIA'),
          Type.Literal('OBJECT'),
          Type.Literal('PICTURE'),
          Type.Literal('SLIDE_NUMBER'),
          Type.Literal('SUBTITLE'),
          Type.Literal('TABLE'),
          Type.Literal('TITLE'),
          Type.Literal('SLIDE_IMAGE'),
        ],
        { description: 'The type of the placeholder.' },
      ),
    ),
  },
  {
    ref: 'Placeholder',
    description: 'The placeholder information that uniquely identifies a placeholder shape.',
  },
)

export type Placeholder = Static<typeof PlaceholderSchema>

export const LayoutPlaceholderIdMappingSchema = Type.Object(
  {
    layoutPlaceholder: Type.Optional(PlaceholderSchema),
    layoutPlaceholderObjectId: Type.Optional(
      Type.String({
        description:
          'The object ID of the placeholder on a layout that will be applied to a slide.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description:
          "A user-supplied object ID for the placeholder identified above that to be created onto a slide. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
  },
  {
    ref: 'LayoutPlaceholderIdMapping',
    description:
      'The user-specified ID mapping for a placeholder that will be created on a slide from a specified layout.',
  },
)

export type LayoutPlaceholderIdMapping = Static<typeof LayoutPlaceholderIdMappingSchema>

export const LayoutReferenceSchema = Type.Object(
  {
    layoutId: Type.Optional(
      Type.String({
        description: 'Layout ID: the object ID of one of the layouts in the presentation.',
      }),
    ),
    predefinedLayout: Type.Optional(
      Type.Union(
        [
          Type.Literal('PREDEFINED_LAYOUT_UNSPECIFIED'),
          Type.Literal('BLANK'),
          Type.Literal('CAPTION_ONLY'),
          Type.Literal('TITLE'),
          Type.Literal('TITLE_AND_BODY'),
          Type.Literal('TITLE_AND_TWO_COLUMNS'),
          Type.Literal('TITLE_ONLY'),
          Type.Literal('SECTION_HEADER'),
          Type.Literal('SECTION_TITLE_AND_DESCRIPTION'),
          Type.Literal('ONE_COLUMN_TEXT'),
          Type.Literal('MAIN_POINT'),
          Type.Literal('BIG_NUMBER'),
        ],
        { description: 'Predefined layout.' },
      ),
    ),
  },
  {
    ref: 'LayoutReference',
    description:
      'Slide layout reference. This may reference either: - A predefined layout - One of the layouts in the presentation.',
  },
)

export type LayoutReference = Static<typeof LayoutReferenceSchema>

export const CreateSlideRequestSchema = Type.Object(
  {
    insertionIndex: Type.Optional(
      Type.Integer({
        description:
          "The optional zero-based index indicating where to insert the slides. If you don't specify an index, the slide is created at the end.",
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The ID length must be between 5 and 50 characters, inclusive. If you don't specify an ID, a unique one is generated.",
      }),
    ),
    placeholderIdMappings: Type.Optional(
      Type.Array(LayoutPlaceholderIdMappingSchema, {
        description:
          'An optional list of object ID mappings from the placeholder(s) on the layout to the placeholders that are created on the slide from the specified layout. Can only be used when `slide_layout_reference` is specified.',
      }),
    ),
    slideLayoutReference: Type.Optional(LayoutReferenceSchema),
  },
  { ref: 'CreateSlideRequest', description: 'Creates a slide.' },
)

export type CreateSlideRequest = Static<typeof CreateSlideRequestSchema>

export const CreateTableRequestSchema = Type.Object(
  {
    columns: Type.Optional(Type.Integer({ description: 'Number of columns in the table.' })),
    elementProperties: Type.Optional(PageElementPropertiesSchema),
    objectId: Type.Optional(
      Type.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
    rows: Type.Optional(Type.Integer({ description: 'Number of rows in the table.' })),
  },
  { ref: 'CreateTableRequest', description: 'Creates a new table.' },
)

export type CreateTableRequest = Static<typeof CreateTableRequestSchema>

export const CreateVideoRequestSchema = Type.Object(
  {
    elementProperties: Type.Optional(PageElementPropertiesSchema),
    id: Type.Optional(
      Type.String({
        description:
          "The video source's unique identifier for this video. e.g. For YouTube video https://www.youtube.com/watch?v=7U3axjORYZ0, the ID is 7U3axjORYZ0. For a Google Drive video https://drive.google.com/file/d/1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q the ID is 1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q. To access a Google Drive video file, you might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).",
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
    source: Type.Optional(
      Type.Union(
        [Type.Literal('SOURCE_UNSPECIFIED'), Type.Literal('YOUTUBE'), Type.Literal('DRIVE')],
        { description: 'The video source.' },
      ),
    ),
  },
  {
    ref: 'CreateVideoRequest',
    description:
      'Creates a video. NOTE: Creating a video from Google Drive requires that the requesting app have at least one of the drive, drive.readonly, or drive.file OAuth scopes.',
  },
)

export type CreateVideoRequest = Static<typeof CreateVideoRequestSchema>

export const DeleteObjectRequestSchema = Type.Object(
  {
    objectId: Type.Optional(
      Type.String({
        description:
          'The object ID of the page or page element to delete. If after a delete operation a group contains only 1 or no page elements, the group is also deleted. If a placeholder is deleted on a layout, any empty inheriting placeholders are also deleted.',
      }),
    ),
  },
  {
    ref: 'DeleteObjectRequest',
    description: 'Deletes an object, either pages or page elements, from the presentation.',
  },
)

export type DeleteObjectRequest = Static<typeof DeleteObjectRequestSchema>

export const DeleteParagraphBulletsRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    objectId: Type.Optional(
      Type.String({
        description:
          'The object ID of the shape or table containing the text to delete bullets from.',
      }),
    ),
    textRange: Type.Optional(RangeSchema),
  },
  {
    ref: 'DeleteParagraphBulletsRequest',
    description:
      'Deletes bullets from all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  },
)

export type DeleteParagraphBulletsRequest = Static<typeof DeleteParagraphBulletsRequestSchema>

export const DeleteTableColumnRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    tableObjectId: Type.Optional(Type.String({ description: 'The table to delete columns from.' })),
  },
  { ref: 'DeleteTableColumnRequest', description: 'Deletes a column from a table.' },
)

export type DeleteTableColumnRequest = Static<typeof DeleteTableColumnRequestSchema>

export const DeleteTableRowRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    tableObjectId: Type.Optional(Type.String({ description: 'The table to delete rows from.' })),
  },
  { ref: 'DeleteTableRowRequest', description: 'Deletes a row from a table.' },
)

export type DeleteTableRowRequest = Static<typeof DeleteTableRowRequestSchema>

export const DeleteTextRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    objectId: Type.Optional(
      Type.String({
        description: 'The object ID of the shape or table from which the text will be deleted.',
      }),
    ),
    textRange: Type.Optional(RangeSchema),
  },
  { ref: 'DeleteTextRequest', description: 'Deletes text from a shape or a table cell.' },
)

export type DeleteTextRequest = Static<typeof DeleteTextRequestSchema>

export const DuplicateObjectRequestSchema = Type.Object(
  {
    objectId: Type.Optional(Type.String({ description: 'The ID of the object to duplicate.' })),
    objectIds: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "The object being duplicated may contain other objects, for example when duplicating a slide or a group page element. This map defines how the IDs of duplicated objects are generated: the keys are the IDs of the original objects and its values are the IDs that will be assigned to the corresponding duplicate object. The ID of the source object's duplicate may be specified in this map as well, using the same value of the `object_id` field as a key and the newly desired ID as the value. All keys must correspond to existing IDs in the presentation. All values must be unique in the presentation and must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the new ID must not be less than 5 or greater than 50. If any IDs of source objects are omitted from the map, a new random ID will be assigned. If the map is empty or unset, all duplicate objects will receive a new random ID.",
      }),
    ),
  },
  {
    ref: 'DuplicateObjectRequest',
    description:
      'Duplicates a slide or page element. When duplicating a slide, the duplicate slide will be created immediately following the specified slide. When duplicating a page element, the duplicate will be placed on the same page at the same position as the original.',
  },
)

export type DuplicateObjectRequest = Static<typeof DuplicateObjectRequestSchema>

export const GroupObjectsRequestSchema = Type.Object(
  {
    childrenObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The object IDs of the objects to group. Only page elements can be grouped. There should be at least two page elements on the same page that are not already in another group. Some page elements, such as videos, tables and placeholders cannot be grouped.',
      }),
    ),
    groupObjectId: Type.Optional(
      Type.String({
        description:
          "A user-supplied object ID for the group to be created. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      }),
    ),
  },
  {
    ref: 'GroupObjectsRequest',
    description:
      'Groups objects to create an object group. For example, groups PageElements to create a Group on the same page as all the children.',
  },
)

export type GroupObjectsRequest = Static<typeof GroupObjectsRequestSchema>

export const InsertTableColumnsRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    insertRight: Type.Optional(
      Type.Boolean({
        description:
          'Whether to insert new columns to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
      }),
    ),
    number: Type.Optional(
      Type.Integer({
        description: 'The number of columns to be inserted. Maximum 20 per request.',
      }),
    ),
    tableObjectId: Type.Optional(Type.String({ description: 'The table to insert columns into.' })),
  },
  {
    ref: 'InsertTableColumnsRequest',
    description:
      'Inserts columns into a table. Other columns in the table will be resized to fit the new column.',
  },
)

export type InsertTableColumnsRequest = Static<typeof InsertTableColumnsRequestSchema>

export const InsertTableRowsRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    insertBelow: Type.Optional(
      Type.Boolean({
        description:
          'Whether to insert new rows below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
      }),
    ),
    number: Type.Optional(
      Type.Integer({ description: 'The number of rows to be inserted. Maximum 20 per request.' }),
    ),
    tableObjectId: Type.Optional(Type.String({ description: 'The table to insert rows into.' })),
  },
  { ref: 'InsertTableRowsRequest', description: 'Inserts rows into a table.' },
)

export type InsertTableRowsRequest = Static<typeof InsertTableRowsRequestSchema>

export const InsertTextRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    insertionIndex: Type.Optional(
      Type.Integer({
        description:
          'The index where the text will be inserted, in Unicode code units, based on TextElement indexes. The index is zero-based and is computed from the start of the string. The index may be adjusted to prevent insertions inside Unicode grapheme clusters. In these cases, the text will be inserted immediately after the grapheme cluster.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description: 'The object ID of the shape or table where the text will be inserted.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'The text to be inserted. Inserting a newline character will implicitly create a new ParagraphMarker at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text will be added to the TextRun that exists at the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
      }),
    ),
  },
  { ref: 'InsertTextRequest', description: 'Inserts text into a shape or a table cell.' },
)

export type InsertTextRequest = Static<typeof InsertTextRequestSchema>

export const TableRangeSchema = Type.Object(
  {
    columnSpan: Type.Optional(Type.Integer({ description: 'The column span of the table range.' })),
    location: Type.Optional(TableCellLocationSchema),
    rowSpan: Type.Optional(Type.Integer({ description: 'The row span of the table range.' })),
  },
  {
    ref: 'TableRange',
    description:
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with location = (0, 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  },
)

export type TableRange = Static<typeof TableRangeSchema>

export const MergeTableCellsRequestSchema = Type.Object(
  {
    objectId: Type.Optional(Type.String({ description: 'The object ID of the table.' })),
    tableRange: Type.Optional(TableRangeSchema),
  },
  { ref: 'MergeTableCellsRequest', description: 'Merges cells in a Table.' },
)

export type MergeTableCellsRequest = Static<typeof MergeTableCellsRequestSchema>

export const RefreshSheetsChartRequestSchema = Type.Object(
  {
    objectId: Type.Optional(Type.String({ description: 'The object ID of the chart to refresh.' })),
  },
  {
    ref: 'RefreshSheetsChartRequest',
    description:
      'Refreshes an embedded Google Sheets chart by replacing it with the latest version of the chart from Google Sheets. NOTE: Refreshing charts requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  },
)

export type RefreshSheetsChartRequest = Static<typeof RefreshSheetsChartRequestSchema>

export const SubstringMatchCriteriaSchema = Type.Object(
  {
    matchCase: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
      }),
    ),
    text: Type.Optional(
      Type.String({ description: 'The text to search for in the shape or table.' }),
    ),
  },
  {
    ref: 'SubstringMatchCriteria',
    description: 'A criteria that matches a specific string of text in a shape or table.',
  },
)

export type SubstringMatchCriteria = Static<typeof SubstringMatchCriteriaSchema>

export const ReplaceAllShapesWithImageRequestSchema = Type.Object(
  {
    containsText: Type.Optional(SubstringMatchCriteriaSchema),
    imageReplaceMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMAGE_REPLACE_METHOD_UNSPECIFIED'),
          Type.Literal('CENTER_INSIDE'),
          Type.Literal('CENTER_CROP'),
        ],
        {
          description:
            'The image replace method. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence. If you do not specify a value for `image_replace_method`, but specify a value for `replace_method`, then the specified `replace_method` value is used. If you do not specify either, then CENTER_INSIDE is used.',
        },
      ),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description:
          'The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length. The URL itself is saved with the image, and exposed via the Image.source_url field.',
      }),
    ),
    pageObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
      }),
    ),
    replaceMethod: Type.Optional(
      Type.Union([Type.Literal('CENTER_INSIDE'), Type.Literal('CENTER_CROP')], {
        description:
          'The replace method. *Deprecated*: use `image_replace_method` instead. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'ReplaceAllShapesWithImageRequest',
    description:
      'Replaces all shapes that match the given criteria with the provided image. The images replacing the shapes are rectangular after being inserted into the presentation and do not take on the forms of the shapes.',
  },
)

export type ReplaceAllShapesWithImageRequest = Static<typeof ReplaceAllShapesWithImageRequestSchema>

export const ReplaceAllShapesWithSheetsChartRequestSchema = Type.Object(
  {
    chartId: Type.Optional(
      Type.Integer({
        description: 'The ID of the specific chart in the Google Sheets spreadsheet.',
      }),
    ),
    containsText: Type.Optional(SubstringMatchCriteriaSchema),
    linkingMode: Type.Optional(
      Type.Union([Type.Literal('NOT_LINKED_IMAGE'), Type.Literal('LINKED')], {
        description:
          'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
      }),
    ),
    pageObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({
        description: 'The ID of the Google Sheets spreadsheet that contains the chart.',
      }),
    ),
  },
  {
    ref: 'ReplaceAllShapesWithSheetsChartRequest',
    description:
      'Replaces all shapes that match the given criteria with the provided Google Sheets chart. The chart will be scaled and centered to fit within the bounds of the original shape. NOTE: Replacing shapes with a chart requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  },
)

export type ReplaceAllShapesWithSheetsChartRequest = Static<
  typeof ReplaceAllShapesWithSheetsChartRequestSchema
>

export const ReplaceAllTextRequestSchema = Type.Object(
  {
    containsText: Type.Optional(SubstringMatchCriteriaSchema),
    pageObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes master, or if a page with that object ID doesn't exist in the presentation.",
      }),
    ),
    replaceText: Type.Optional(
      Type.String({ description: 'The text that will replace the matched text.' }),
    ),
  },
  {
    ref: 'ReplaceAllTextRequest',
    description: 'Replaces all instances of text matching a criteria with replace text.',
  },
)

export type ReplaceAllTextRequest = Static<typeof ReplaceAllTextRequestSchema>

export const ReplaceImageRequestSchema = Type.Object(
  {
    imageObjectId: Type.Optional(
      Type.String({
        description:
          'The ID of the existing image that will be replaced. The ID can be retrieved from the response of a get request.',
      }),
    ),
    imageReplaceMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMAGE_REPLACE_METHOD_UNSPECIFIED'),
          Type.Literal('CENTER_INSIDE'),
          Type.Literal('CENTER_CROP'),
        ],
        { description: 'The replacement method.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URL can't surpass 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
      }),
    ),
  },
  {
    ref: 'ReplaceImageRequest',
    description:
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image.',
  },
)

export type ReplaceImageRequest = Static<typeof ReplaceImageRequestSchema>

export const RerouteLineRequestSchema = Type.Object(
  {
    objectId: Type.Optional(
      Type.String({
        description:
          'The object ID of the line to reroute. Only a line with a category indicating it is a "connector" can be rerouted. The start and end connections of the line must be on different page elements.',
      }),
    ),
  },
  {
    ref: 'RerouteLineRequest',
    description:
      "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
  },
)

export type RerouteLineRequest = Static<typeof RerouteLineRequestSchema>

export const UngroupObjectsRequestSchema = Type.Object(
  {
    objectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The object IDs of the objects to ungroup. Only groups that are not inside other groups can be ungrouped. All the groups should be on the same page. The group itself is deleted. The visual sizes and positions of all the children are preserved.',
      }),
    ),
  },
  { ref: 'UngroupObjectsRequest', description: 'Ungroups objects, such as groups.' },
)

export type UngroupObjectsRequest = Static<typeof UngroupObjectsRequestSchema>

export const UnmergeTableCellsRequestSchema = Type.Object(
  {
    objectId: Type.Optional(Type.String({ description: 'The object ID of the table.' })),
    tableRange: Type.Optional(TableRangeSchema),
  },
  { ref: 'UnmergeTableCellsRequest', description: 'Unmerges cells in a Table.' },
)

export type UnmergeTableCellsRequest = Static<typeof UnmergeTableCellsRequestSchema>

export const CropPropertiesSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({
        description:
          'The rotation angle of the crop window around its center, in radians. Rotation angle is applied after the offset.',
      }),
    ),
    bottomOffset: Type.Optional(
      Type.Number({
        description:
          "The offset specifies the bottom edge of the crop rectangle that is located above the original bounding rectangle bottom edge, relative to the object's original height.",
      }),
    ),
    leftOffset: Type.Optional(
      Type.Number({
        description:
          "The offset specifies the left edge of the crop rectangle that is located to the right of the original bounding rectangle left edge, relative to the object's original width.",
      }),
    ),
    rightOffset: Type.Optional(
      Type.Number({
        description:
          "The offset specifies the right edge of the crop rectangle that is located to the left of the original bounding rectangle right edge, relative to the object's original width.",
      }),
    ),
    topOffset: Type.Optional(
      Type.Number({
        description:
          "The offset specifies the top edge of the crop rectangle that is located below the original bounding rectangle top edge, relative to the object's original height.",
      }),
    ),
  },
  {
    ref: 'CropProperties',
    description:
      "The crop properties of an object enclosed in a container. For example, an Image. The crop properties is represented by the offsets of four edges which define a crop rectangle. The offsets are measured in percentage from the corresponding edges of the object's original bounding rectangle towards inside, relative to the object's original dimensions. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the object's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the object's original bounding rectangle. - If the left edge of the crop rectangle is on the right side of its right edge, the object will be flipped horizontally. - If the top edge of the crop rectangle is below its bottom edge, the object will be flipped vertically. - If all offsets and rotation angle is 0, the object is not cropped. After cropping, the content in the crop rectangle will be stretched to fit its container.",
  },
)

export type CropProperties = Static<typeof CropPropertiesSchema>

export const SolidFillSchema = Type.Object(
  {
    alpha: Type.Optional(
      Type.Number({
        description:
          'The fraction of this `color` that should be applied to the pixel. That is, the final pixel color is defined by the equation: pixel color = alpha * (color) + (1.0 - alpha) * (background color) This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color.',
      }),
    ),
    color: Type.Optional(OpaqueColorSchema),
  },
  {
    ref: 'SolidFill',
    description:
      'A solid color fill. The page or page element is filled entirely with the specified color value. If any field is unset, its value may be inherited from a parent placeholder if it exists.',
  },
)

export type SolidFill = Static<typeof SolidFillSchema>

export const OutlineFillSchema = Type.Object(
  { solidFill: Type.Optional(SolidFillSchema) },
  { ref: 'OutlineFill', description: 'The fill of the outline.' },
)

export type OutlineFill = Static<typeof OutlineFillSchema>

export const OutlineSchema = Type.Object(
  {
    dashStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('DASH_STYLE_UNSPECIFIED'),
          Type.Literal('SOLID'),
          Type.Literal('DOT'),
          Type.Literal('DASH'),
          Type.Literal('DASH_DOT'),
          Type.Literal('LONG_DASH'),
          Type.Literal('LONG_DASH_DOT'),
        ],
        { description: 'The dash style of the outline.' },
      ),
    ),
    outlineFill: Type.Optional(OutlineFillSchema),
    propertyState: Type.Optional(
      Type.Union(
        [Type.Literal('RENDERED'), Type.Literal('NOT_RENDERED'), Type.Literal('INHERIT')],
        {
          description:
            'The outline property state. Updating the outline on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no outline on a page element, set this field to `NOT_RENDERED`. In this case, any other outline fields set in the same request will be ignored.',
        },
      ),
    ),
    weight: Type.Optional(DimensionSchema),
  },
  {
    ref: 'Outline',
    description:
      'The outline of a PageElement. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  },
)

export type Outline = Static<typeof OutlineSchema>

export const ColorStopSchema = Type.Object(
  {
    alpha: Type.Optional(
      Type.Number({
        description:
          'The alpha value of this color in the gradient band. Defaults to 1.0, fully opaque.',
      }),
    ),
    color: Type.Optional(OpaqueColorSchema),
    position: Type.Optional(
      Type.Number({
        description:
          'The relative position of the color stop in the gradient band measured in percentage. The value should be in the interval [0.0, 1.0].',
      }),
    ),
  },
  { ref: 'ColorStop', description: 'A color and position in a gradient band.' },
)

export type ColorStop = Static<typeof ColorStopSchema>

export const RecolorSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('NONE'),
          Type.Literal('LIGHT1'),
          Type.Literal('LIGHT2'),
          Type.Literal('LIGHT3'),
          Type.Literal('LIGHT4'),
          Type.Literal('LIGHT5'),
          Type.Literal('LIGHT6'),
          Type.Literal('LIGHT7'),
          Type.Literal('LIGHT8'),
          Type.Literal('LIGHT9'),
          Type.Literal('LIGHT10'),
          Type.Literal('DARK1'),
          Type.Literal('DARK2'),
          Type.Literal('DARK3'),
          Type.Literal('DARK4'),
          Type.Literal('DARK5'),
          Type.Literal('DARK6'),
          Type.Literal('DARK7'),
          Type.Literal('DARK8'),
          Type.Literal('DARK9'),
          Type.Literal('DARK10'),
          Type.Literal('GRAYSCALE'),
          Type.Literal('NEGATIVE'),
          Type.Literal('SEPIA'),
          Type.Literal('CUSTOM'),
        ],
        {
          description:
            "The name of the recolor effect. The name is determined from the `recolor_stops` by matching the gradient against the colors in the page's current color scheme. This property is read-only.",
        },
      ),
    ),
    recolorStops: Type.Optional(
      Type.Array(ColorStopSchema, {
        description:
          'The recolor effect is represented by a gradient, which is a list of color stops. The colors in the gradient will replace the corresponding colors at the same position in the color palette and apply to the image. This property is read-only.',
      }),
    ),
  },
  { ref: 'Recolor', description: 'A recolor effect applied on an image.' },
)

export type Recolor = Static<typeof RecolorSchema>

export const ShadowSchema = Type.Object(
  {
    alignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECTANGLE_POSITION_UNSPECIFIED'),
          Type.Literal('TOP_LEFT'),
          Type.Literal('TOP_CENTER'),
          Type.Literal('TOP_RIGHT'),
          Type.Literal('LEFT_CENTER'),
          Type.Literal('CENTER'),
          Type.Literal('RIGHT_CENTER'),
          Type.Literal('BOTTOM_LEFT'),
          Type.Literal('BOTTOM_CENTER'),
          Type.Literal('BOTTOM_RIGHT'),
        ],
        {
          description:
            'The alignment point of the shadow, that sets the origin for translate, scale and skew of the shadow. This property is read-only.',
        },
      ),
    ),
    alpha: Type.Optional(
      Type.Number({ description: "The alpha of the shadow's color, from 0.0 to 1.0." }),
    ),
    blurRadius: Type.Optional(DimensionSchema),
    color: Type.Optional(OpaqueColorSchema),
    propertyState: Type.Optional(
      Type.Union(
        [Type.Literal('RENDERED'), Type.Literal('NOT_RENDERED'), Type.Literal('INHERIT')],
        {
          description:
            'The shadow property state. Updating the shadow on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no shadow on a page element, set this field to `NOT_RENDERED`. In this case, any other shadow fields set in the same request will be ignored.',
        },
      ),
    ),
    rotateWithShape: Type.Optional(
      Type.Boolean({
        description: 'Whether the shadow should rotate with the shape. This property is read-only.',
      }),
    ),
    transform: Type.Optional(AffineTransformSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('SHADOW_TYPE_UNSPECIFIED'), Type.Literal('OUTER')], {
        description: 'The type of the shadow. This property is read-only.',
      }),
    ),
  },
  {
    ref: 'Shadow',
    description:
      'The shadow properties of a page element. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  },
)

export type Shadow = Static<typeof ShadowSchema>

export const ImagePropertiesSchema = Type.Object(
  {
    brightness: Type.Optional(
      Type.Number({
        description:
          'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
      }),
    ),
    contrast: Type.Optional(
      Type.Number({
        description:
          'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
      }),
    ),
    cropProperties: Type.Optional(CropPropertiesSchema),
    link: Type.Optional(LinkSchema),
    outline: Type.Optional(OutlineSchema),
    recolor: Type.Optional(RecolorSchema),
    shadow: Type.Optional(ShadowSchema),
    transparency: Type.Optional(
      Type.Number({
        description:
          'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means completely transparent. This property is read-only.',
      }),
    ),
  },
  { ref: 'ImageProperties', description: 'The properties of the Image.' },
)

export type ImageProperties = Static<typeof ImagePropertiesSchema>

export const UpdateImagePropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `imageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the image outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    imageProperties: Type.Optional(ImagePropertiesSchema),
    objectId: Type.Optional(
      Type.String({ description: 'The object ID of the image the updates are applied to.' }),
    ),
  },
  { ref: 'UpdateImagePropertiesRequest', description: 'Update the properties of an Image.' },
)

export type UpdateImagePropertiesRequest = Static<typeof UpdateImagePropertiesRequestSchema>

export const UpdateLineCategoryRequestSchema = Type.Object(
  {
    lineCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_CATEGORY_UNSPECIFIED'),
          Type.Literal('STRAIGHT'),
          Type.Literal('BENT'),
          Type.Literal('CURVED'),
        ],
        {
          description:
            "The line category to update to. The exact line type is determined based on the category to update to and how it's routed to connect to other page elements.",
        },
      ),
    ),
    objectId: Type.Optional(
      Type.String({
        description:
          'The object ID of the line the update is applied to. Only a line with a category indicating it is a "connector" can be updated. The line may be rerouted after updating its category.',
      }),
    ),
  },
  { ref: 'UpdateLineCategoryRequest', description: 'Updates the category of a line.' },
)

export type UpdateLineCategoryRequest = Static<typeof UpdateLineCategoryRequestSchema>

export const LineConnectionSchema = Type.Object(
  {
    connectedObjectId: Type.Optional(
      Type.String({
        description:
          'The object ID of the connected page element. Some page elements, such as groups, tables, and lines do not have connection sites and therefore cannot be connected to a connector line.',
      }),
    ),
    connectionSiteIndex: Type.Optional(
      Type.Integer({
        description:
          'The index of the connection site on the connected page element. In most cases, it corresponds to the predefined connection site index from the ECMA-376 standard. More information on those connection sites can be found in the description of the "cnx" attribute in section 20.1.9.9 and Annex H. "Predefined DrawingML Shape and Text Geometries" of "Office Open XML File Formats-Fundamentals and Markup Language Reference", part 1 of [ECMA-376 5th edition] (http://www.ecma-international.org/publications/standards/Ecma-376.htm). The position of each connection site can also be viewed from Slides editor.',
      }),
    ),
  },
  { ref: 'LineConnection', description: 'The properties for one end of a Line connection.' },
)

export type LineConnection = Static<typeof LineConnectionSchema>

export const LineFillSchema = Type.Object(
  { solidFill: Type.Optional(SolidFillSchema) },
  { ref: 'LineFill', description: 'The fill of the line.' },
)

export type LineFill = Static<typeof LineFillSchema>

export const LinePropertiesSchema = Type.Object(
  {
    dashStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('DASH_STYLE_UNSPECIFIED'),
          Type.Literal('SOLID'),
          Type.Literal('DOT'),
          Type.Literal('DASH'),
          Type.Literal('DASH_DOT'),
          Type.Literal('LONG_DASH'),
          Type.Literal('LONG_DASH_DOT'),
        ],
        { description: 'The dash style of the line.' },
      ),
    ),
    endArrow: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARROW_STYLE_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('STEALTH_ARROW'),
          Type.Literal('FILL_ARROW'),
          Type.Literal('FILL_CIRCLE'),
          Type.Literal('FILL_SQUARE'),
          Type.Literal('FILL_DIAMOND'),
          Type.Literal('OPEN_ARROW'),
          Type.Literal('OPEN_CIRCLE'),
          Type.Literal('OPEN_SQUARE'),
          Type.Literal('OPEN_DIAMOND'),
        ],
        { description: 'The style of the arrow at the end of the line.' },
      ),
    ),
    endConnection: Type.Optional(LineConnectionSchema),
    lineFill: Type.Optional(LineFillSchema),
    link: Type.Optional(LinkSchema),
    startArrow: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARROW_STYLE_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('STEALTH_ARROW'),
          Type.Literal('FILL_ARROW'),
          Type.Literal('FILL_CIRCLE'),
          Type.Literal('FILL_SQUARE'),
          Type.Literal('FILL_DIAMOND'),
          Type.Literal('OPEN_ARROW'),
          Type.Literal('OPEN_CIRCLE'),
          Type.Literal('OPEN_SQUARE'),
          Type.Literal('OPEN_DIAMOND'),
        ],
        { description: 'The style of the arrow at the beginning of the line.' },
      ),
    ),
    startConnection: Type.Optional(LineConnectionSchema),
    weight: Type.Optional(DimensionSchema),
  },
  {
    ref: 'LineProperties',
    description:
      'The properties of the Line. When unset, these fields default to values that match the appearance of new lines created in the Slides editor.',
  },
)

export type LineProperties = Static<typeof LinePropertiesSchema>

export const UpdateLinePropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `lineProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the line solid fill color, set `fields` to `"lineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    lineProperties: Type.Optional(LinePropertiesSchema),
    objectId: Type.Optional(
      Type.String({ description: 'The object ID of the line the update is applied to.' }),
    ),
  },
  { ref: 'UpdateLinePropertiesRequest', description: 'Updates the properties of a Line.' },
)

export type UpdateLinePropertiesRequest = Static<typeof UpdateLinePropertiesRequestSchema>

export const UpdatePageElementAltTextRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The updated alt text description of the page element. If unset the existing value will be maintained. The description is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'The object ID of the page element the updates are applied to.' }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The updated alt text title of the page element. If unset the existing value will be maintained. The title is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
      }),
    ),
  },
  {
    ref: 'UpdatePageElementAltTextRequest',
    description: 'Updates the alt text title and/or description of a page element.',
  },
)

export type UpdatePageElementAltTextRequest = Static<typeof UpdatePageElementAltTextRequestSchema>

export const UpdatePageElementTransformRequestSchema = Type.Object(
  {
    applyMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPLY_MODE_UNSPECIFIED'),
          Type.Literal('RELATIVE'),
          Type.Literal('ABSOLUTE'),
        ],
        { description: 'The apply mode of the transform update.' },
      ),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'The object ID of the page element to update.' }),
    ),
    transform: Type.Optional(AffineTransformSchema),
  },
  {
    ref: 'UpdatePageElementTransformRequest',
    description:
      'Updates the transform of a page element. Updating the transform of a group will change the absolute transform of the page elements in that group, which can change their visual appearance. See the documentation for PageElement.transform for more details.',
  },
)

export type UpdatePageElementTransformRequest = Static<
  typeof UpdatePageElementTransformRequestSchema
>

export const UpdatePageElementsZOrderRequestSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Union(
        [
          Type.Literal('Z_ORDER_OPERATION_UNSPECIFIED'),
          Type.Literal('BRING_TO_FRONT'),
          Type.Literal('BRING_FORWARD'),
          Type.Literal('SEND_BACKWARD'),
          Type.Literal('SEND_TO_BACK'),
        ],
        {
          description:
            'The Z-order operation to apply on the page elements. When applying the operation on multiple page elements, the relative Z-orders within these page elements before the operation is maintained.',
        },
      ),
    ),
    pageElementObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The object IDs of the page elements to update. All the page elements must be on the same page and must not be grouped.',
      }),
    ),
  },
  {
    ref: 'UpdatePageElementsZOrderRequest',
    description:
      'Updates the Z-order of page elements. Z-order is an ordering of the elements on the page from back to front. The page element in the front may cover the elements that are behind it.',
  },
)

export type UpdatePageElementsZOrderRequest = Static<typeof UpdatePageElementsZOrderRequestSchema>

export const ThemeColorPairSchema = Type.Object(
  {
    color: Type.Optional(RgbColorSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('THEME_COLOR_TYPE_UNSPECIFIED'),
          Type.Literal('DARK1'),
          Type.Literal('LIGHT1'),
          Type.Literal('DARK2'),
          Type.Literal('LIGHT2'),
          Type.Literal('ACCENT1'),
          Type.Literal('ACCENT2'),
          Type.Literal('ACCENT3'),
          Type.Literal('ACCENT4'),
          Type.Literal('ACCENT5'),
          Type.Literal('ACCENT6'),
          Type.Literal('HYPERLINK'),
          Type.Literal('FOLLOWED_HYPERLINK'),
          Type.Literal('TEXT1'),
          Type.Literal('BACKGROUND1'),
          Type.Literal('TEXT2'),
          Type.Literal('BACKGROUND2'),
        ],
        { description: 'The type of the theme color.' },
      ),
    ),
  },
  {
    ref: 'ThemeColorPair',
    description: 'A pair mapping a theme color type to the concrete color it represents.',
  },
)

export type ThemeColorPair = Static<typeof ThemeColorPairSchema>

export const ColorSchemeSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Array(ThemeColorPairSchema, {
        description: 'The ThemeColorType and corresponding concrete color pairs.',
      }),
    ),
  },
  { ref: 'ColorScheme', description: 'The palette of predefined colors for a page.' },
)

export type ColorScheme = Static<typeof ColorSchemeSchema>

export const StretchedPictureFillSchema = Type.Object(
  {
    contentUrl: Type.Optional(
      Type.String({
        description:
          "Reading the content_url: An URL to a picture with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the picture as the original requester. Access to the picture may be lost if the presentation's sharing settings change. Writing the content_url: The picture is fetched once at insertion time and a copy is stored for display inside the presentation. Pictures must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length.",
      }),
    ),
    size: Type.Optional(SizeSchema),
  },
  {
    ref: 'StretchedPictureFill',
    description:
      'The stretched picture fill. The page or page element is filled entirely with the specified picture. The picture is stretched to fit its container.',
  },
)

export type StretchedPictureFill = Static<typeof StretchedPictureFillSchema>

export const PageBackgroundFillSchema = Type.Object(
  {
    propertyState: Type.Optional(
      Type.Union(
        [Type.Literal('RENDERED'), Type.Literal('NOT_RENDERED'), Type.Literal('INHERIT')],
        {
          description:
            'The background fill property state. Updating the fill on a page will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a page, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
        },
      ),
    ),
    solidFill: Type.Optional(SolidFillSchema),
    stretchedPictureFill: Type.Optional(StretchedPictureFillSchema),
  },
  { ref: 'PageBackgroundFill', description: 'The page background fill.' },
)

export type PageBackgroundFill = Static<typeof PageBackgroundFillSchema>

export const PagePropertiesSchema = Type.Object(
  {
    colorScheme: Type.Optional(ColorSchemeSchema),
    pageBackgroundFill: Type.Optional(PageBackgroundFillSchema),
  },
  {
    ref: 'PageProperties',
    description:
      'The properties of the Page. The page will inherit properties from the parent page. Depending on the page type the hierarchy is defined in either SlideProperties or LayoutProperties.',
  },
)

export type PageProperties = Static<typeof PagePropertiesSchema>

export const UpdatePagePropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `pageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the page background solid fill color, set `fields` to `"pageBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'The object ID of the page the update is applied to.' }),
    ),
    pageProperties: Type.Optional(PagePropertiesSchema),
  },
  { ref: 'UpdatePagePropertiesRequest', description: 'Updates the properties of a Page.' },
)

export type UpdatePagePropertiesRequest = Static<typeof UpdatePagePropertiesRequestSchema>

export const ParagraphStyleSchema = Type.Object(
  {
    alignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALIGNMENT_UNSPECIFIED'),
          Type.Literal('START'),
          Type.Literal('CENTER'),
          Type.Literal('END'),
          Type.Literal('JUSTIFIED'),
        ],
        { description: 'The text alignment for this paragraph.' },
      ),
    ),
    direction: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEXT_DIRECTION_UNSPECIFIED'),
          Type.Literal('LEFT_TO_RIGHT'),
          Type.Literal('RIGHT_TO_LEFT'),
        ],
        {
          description:
            'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since text direction is not inherited.',
        },
      ),
    ),
    indentEnd: Type.Optional(DimensionSchema),
    indentFirstLine: Type.Optional(DimensionSchema),
    indentStart: Type.Optional(DimensionSchema),
    lineSpacing: Type.Optional(
      Type.Number({
        description:
          'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
      }),
    ),
    spaceAbove: Type.Optional(DimensionSchema),
    spaceBelow: Type.Optional(DimensionSchema),
    spacingMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPACING_MODE_UNSPECIFIED'),
          Type.Literal('NEVER_COLLAPSE'),
          Type.Literal('COLLAPSE_LISTS'),
        ],
        { description: 'The spacing mode for the paragraph.' },
      ),
    ),
  },
  {
    ref: 'ParagraphStyle',
    description:
      'Styles that apply to a whole paragraph. If this text is contained in a shape with a parent placeholder, then these paragraph styles may be inherited from the parent. Which paragraph styles are inherited depend on the nesting level of lists: * A paragraph not in a list will inherit its paragraph style from the paragraph at the 0 nesting level of the list inside the parent placeholder. * A paragraph in a list will inherit its paragraph style from the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited paragraph styles are represented as unset fields in this message.',
  },
)

export type ParagraphStyle = Static<typeof ParagraphStyleSchema>

export const UpdateParagraphStyleRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph alignment, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description: 'The object ID of the shape or table with the text to be styled.',
      }),
    ),
    style: Type.Optional(ParagraphStyleSchema),
    textRange: Type.Optional(RangeSchema),
  },
  {
    ref: 'UpdateParagraphStyleRequest',
    description:
      'Updates the styling for all of the paragraphs within a Shape or Table that overlap with the given text index range.',
  },
)

export type UpdateParagraphStyleRequest = Static<typeof UpdateParagraphStyleRequestSchema>

export const ShapeBackgroundFillSchema = Type.Object(
  {
    propertyState: Type.Optional(
      Type.Union(
        [Type.Literal('RENDERED'), Type.Literal('NOT_RENDERED'), Type.Literal('INHERIT')],
        {
          description:
            'The background fill property state. Updating the fill on a shape will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a shape, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
        },
      ),
    ),
    solidFill: Type.Optional(SolidFillSchema),
  },
  { ref: 'ShapeBackgroundFill', description: 'The shape background fill.' },
)

export type ShapeBackgroundFill = Static<typeof ShapeBackgroundFillSchema>

export const ShapePropertiesSchema = Type.Object(
  {
    autofit: Type.Optional(AutofitSchema),
    contentAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('CONTENT_ALIGNMENT_UNSUPPORTED'),
          Type.Literal('TOP'),
          Type.Literal('MIDDLE'),
          Type.Literal('BOTTOM'),
        ],
        {
          description:
            'The alignment of the content in the shape. If unspecified, the alignment is inherited from a parent placeholder if it exists. If the shape has no parent, the default alignment matches the alignment for new shapes created in the Slides editor.',
        },
      ),
    ),
    link: Type.Optional(LinkSchema),
    outline: Type.Optional(OutlineSchema),
    shadow: Type.Optional(ShadowSchema),
    shapeBackgroundFill: Type.Optional(ShapeBackgroundFillSchema),
  },
  {
    ref: 'ShapeProperties',
    description:
      'The properties of a Shape. If the shape is a placeholder shape as determined by the placeholder field, then these properties may be inherited from a parent placeholder shape. Determining the rendered value of the property depends on the corresponding property_state field value. Any text autofit settings on the shape are automatically deactivated by requests that can impact how text fits in the shape.',
  },
)

export type ShapeProperties = Static<typeof ShapePropertiesSchema>

export const UpdateShapePropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `shapeProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the shape background solid fill color, set `fields` to `"shapeBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'The object ID of the shape the updates are applied to.' }),
    ),
    shapeProperties: Type.Optional(ShapePropertiesSchema),
  },
  { ref: 'UpdateShapePropertiesRequest', description: 'Update the properties of a Shape.' },
)

export type UpdateShapePropertiesRequest = Static<typeof UpdateShapePropertiesRequestSchema>

export const LayoutPropertiesSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the layout.' }),
    ),
    masterObjectId: Type.Optional(
      Type.String({ description: 'The object ID of the master that this layout is based on.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the layout.' })),
  },
  {
    ref: 'LayoutProperties',
    description: 'The properties of Page are only relevant for pages with page_type LAYOUT.',
  },
)

export type LayoutProperties = Static<typeof LayoutPropertiesSchema>

export const MasterPropertiesSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the master.' }),
    ),
  },
  {
    ref: 'MasterProperties',
    description: 'The properties of Page that are only relevant for pages with page_type MASTER.',
  },
)

export type MasterProperties = Static<typeof MasterPropertiesSchema>

export const NotesPropertiesSchema = Type.Object(
  {
    speakerNotesObjectId: Type.Optional(
      Type.String({
        description:
          'The object ID of the shape on this notes page that contains the speaker notes for the corresponding slide. The actual shape may not always exist on the notes page. Inserting text using this object ID will automatically create the shape. In this case, the actual shape may have different object ID. The `GetPresentation` or `GetPage` action will always return the latest object ID.',
      }),
    ),
  },
  {
    ref: 'NotesProperties',
    description: 'The properties of Page that are only relevant for pages with page_type NOTES.',
  },
)

export type NotesProperties = Static<typeof NotesPropertiesSchema>

export const ImageSchema = Type.Object(
  {
    contentUrl: Type.Optional(
      Type.String({
        description:
          "An URL to an image with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
      }),
    ),
    imageProperties: Type.Optional(ImagePropertiesSchema),
    placeholder: Type.Optional(PlaceholderSchema),
    sourceUrl: Type.Optional(
      Type.String({
        description:
          'The source URL is the URL used to insert the image. The source URL can be empty.',
      }),
    ),
  },
  { ref: 'Image', description: 'A PageElement kind representing an image.' },
)

export type Image = Static<typeof ImageSchema>

export const LineSchema = Type.Object(
  {
    lineCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_CATEGORY_UNSPECIFIED'),
          Type.Literal('STRAIGHT'),
          Type.Literal('BENT'),
          Type.Literal('CURVED'),
        ],
        {
          description:
            'The category of the line. It matches the `category` specified in CreateLineRequest, and can be updated with UpdateLineCategoryRequest.',
        },
      ),
    ),
    lineProperties: Type.Optional(LinePropertiesSchema),
    lineType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('STRAIGHT_CONNECTOR_1'),
          Type.Literal('BENT_CONNECTOR_2'),
          Type.Literal('BENT_CONNECTOR_3'),
          Type.Literal('BENT_CONNECTOR_4'),
          Type.Literal('BENT_CONNECTOR_5'),
          Type.Literal('CURVED_CONNECTOR_2'),
          Type.Literal('CURVED_CONNECTOR_3'),
          Type.Literal('CURVED_CONNECTOR_4'),
          Type.Literal('CURVED_CONNECTOR_5'),
          Type.Literal('STRAIGHT_LINE'),
        ],
        { description: 'The type of the line.' },
      ),
    ),
  },
  {
    ref: 'Line',
    description:
      'A PageElement kind representing a non-connector line, straight connector, curved connector, or bent connector.',
  },
)

export type Line = Static<typeof LineSchema>

export const NestingLevelSchema = Type.Object(
  { bulletStyle: Type.Optional(TextStyleSchema) },
  {
    ref: 'NestingLevel',
    description:
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  },
)

export type NestingLevel = Static<typeof NestingLevelSchema>

export const ListSchema = Type.Object(
  {
    listId: Type.Optional(Type.String({ description: 'The ID of the list.' })),
    nestingLevel: Type.Optional(
      Type.Record(Type.String(), NestingLevelSchema, {
        description:
          'A map of nesting levels to the properties of bullets at the associated level. A list has at most nine levels of nesting, so the possible values for the keys of this map are 0 through 8, inclusive.',
      }),
    ),
  },
  {
    ref: 'List',
    description:
      "A List describes the look and feel of bullets belonging to paragraphs associated with a list. A paragraph that is part of a list has an implicit reference to that list's ID.",
  },
)

export type List = Static<typeof ListSchema>

export const BulletSchema = Type.Object(
  {
    bulletStyle: Type.Optional(TextStyleSchema),
    glyph: Type.Optional(
      Type.String({ description: 'The rendered bullet glyph for this paragraph.' }),
    ),
    listId: Type.Optional(
      Type.String({ description: 'The ID of the list this paragraph belongs to.' }),
    ),
    nestingLevel: Type.Optional(
      Type.Integer({ description: 'The nesting level of this paragraph in the list.' }),
    ),
  },
  { ref: 'Bullet', description: 'Describes the bullet of a paragraph.' },
)

export type Bullet = Static<typeof BulletSchema>

export const ParagraphMarkerSchema = Type.Object(
  { bullet: Type.Optional(BulletSchema), style: Type.Optional(ParagraphStyleSchema) },
  {
    ref: 'ParagraphMarker',
    description: 'A TextElement kind that represents the beginning of a new paragraph.',
  },
)

export type ParagraphMarker = Static<typeof ParagraphMarkerSchema>

export const TextRunSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'The text of this run.' })),
    style: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'TextRun',
    description: 'A TextElement kind that represents a run of text that all has the same styling.',
  },
)

export type TextRun = Static<typeof TextRunSchema>

export const TextElementSchema = Type.Object(
  {
    autoText: Type.Optional(AutoTextSchema),
    endIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based end index of this text element, exclusive, in Unicode code units.',
      }),
    ),
    paragraphMarker: Type.Optional(ParagraphMarkerSchema),
    startIndex: Type.Optional(
      Type.Integer({
        description: 'The zero-based start index of this text element, in Unicode code units.',
      }),
    ),
    textRun: Type.Optional(TextRunSchema),
  },
  {
    ref: 'TextElement',
    description:
      'A TextElement describes the content of a range of indices in the text content of a Shape or TableCell.',
  },
)

export type TextElement = Static<typeof TextElementSchema>

export const TextContentSchema = Type.Object(
  {
    lists: Type.Optional(
      Type.Record(Type.String(), ListSchema, {
        description: 'The bulleted lists contained in this text, keyed by list ID.',
      }),
    ),
    textElements: Type.Optional(
      Type.Array(TextElementSchema, {
        description:
          'The text contents broken down into its component parts, including styling information. This property is read-only.',
      }),
    ),
  },
  {
    ref: 'TextContent',
    description:
      'The general text content. The text must reside in a compatible shape (e.g. text box or rectangle) or a table cell in a page.',
  },
)

export type TextContent = Static<typeof TextContentSchema>

export const ShapeSchema = Type.Object(
  {
    placeholder: Type.Optional(PlaceholderSchema),
    shapeProperties: Type.Optional(ShapePropertiesSchema),
    shapeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('TEXT_BOX'),
          Type.Literal('RECTANGLE'),
          Type.Literal('ROUND_RECTANGLE'),
          Type.Literal('ELLIPSE'),
          Type.Literal('ARC'),
          Type.Literal('BENT_ARROW'),
          Type.Literal('BENT_UP_ARROW'),
          Type.Literal('BEVEL'),
          Type.Literal('BLOCK_ARC'),
          Type.Literal('BRACE_PAIR'),
          Type.Literal('BRACKET_PAIR'),
          Type.Literal('CAN'),
          Type.Literal('CHEVRON'),
          Type.Literal('CHORD'),
          Type.Literal('CLOUD'),
          Type.Literal('CORNER'),
          Type.Literal('CUBE'),
          Type.Literal('CURVED_DOWN_ARROW'),
          Type.Literal('CURVED_LEFT_ARROW'),
          Type.Literal('CURVED_RIGHT_ARROW'),
          Type.Literal('CURVED_UP_ARROW'),
          Type.Literal('DECAGON'),
          Type.Literal('DIAGONAL_STRIPE'),
          Type.Literal('DIAMOND'),
          Type.Literal('DODECAGON'),
          Type.Literal('DONUT'),
          Type.Literal('DOUBLE_WAVE'),
          Type.Literal('DOWN_ARROW'),
          Type.Literal('DOWN_ARROW_CALLOUT'),
          Type.Literal('FOLDED_CORNER'),
          Type.Literal('FRAME'),
          Type.Literal('HALF_FRAME'),
          Type.Literal('HEART'),
          Type.Literal('HEPTAGON'),
          Type.Literal('HEXAGON'),
          Type.Literal('HOME_PLATE'),
          Type.Literal('HORIZONTAL_SCROLL'),
          Type.Literal('IRREGULAR_SEAL_1'),
          Type.Literal('IRREGULAR_SEAL_2'),
          Type.Literal('LEFT_ARROW'),
          Type.Literal('LEFT_ARROW_CALLOUT'),
          Type.Literal('LEFT_BRACE'),
          Type.Literal('LEFT_BRACKET'),
          Type.Literal('LEFT_RIGHT_ARROW'),
          Type.Literal('LEFT_RIGHT_ARROW_CALLOUT'),
          Type.Literal('LEFT_RIGHT_UP_ARROW'),
          Type.Literal('LEFT_UP_ARROW'),
          Type.Literal('LIGHTNING_BOLT'),
          Type.Literal('MATH_DIVIDE'),
          Type.Literal('MATH_EQUAL'),
          Type.Literal('MATH_MINUS'),
          Type.Literal('MATH_MULTIPLY'),
          Type.Literal('MATH_NOT_EQUAL'),
          Type.Literal('MATH_PLUS'),
          Type.Literal('MOON'),
          Type.Literal('NO_SMOKING'),
          Type.Literal('NOTCHED_RIGHT_ARROW'),
          Type.Literal('OCTAGON'),
          Type.Literal('PARALLELOGRAM'),
          Type.Literal('PENTAGON'),
          Type.Literal('PIE'),
          Type.Literal('PLAQUE'),
          Type.Literal('PLUS'),
          Type.Literal('QUAD_ARROW'),
          Type.Literal('QUAD_ARROW_CALLOUT'),
          Type.Literal('RIBBON'),
          Type.Literal('RIBBON_2'),
          Type.Literal('RIGHT_ARROW'),
          Type.Literal('RIGHT_ARROW_CALLOUT'),
          Type.Literal('RIGHT_BRACE'),
          Type.Literal('RIGHT_BRACKET'),
          Type.Literal('ROUND_1_RECTANGLE'),
          Type.Literal('ROUND_2_DIAGONAL_RECTANGLE'),
          Type.Literal('ROUND_2_SAME_RECTANGLE'),
          Type.Literal('RIGHT_TRIANGLE'),
          Type.Literal('SMILEY_FACE'),
          Type.Literal('SNIP_1_RECTANGLE'),
          Type.Literal('SNIP_2_DIAGONAL_RECTANGLE'),
          Type.Literal('SNIP_2_SAME_RECTANGLE'),
          Type.Literal('SNIP_ROUND_RECTANGLE'),
          Type.Literal('STAR_10'),
          Type.Literal('STAR_12'),
          Type.Literal('STAR_16'),
          Type.Literal('STAR_24'),
          Type.Literal('STAR_32'),
          Type.Literal('STAR_4'),
          Type.Literal('STAR_5'),
          Type.Literal('STAR_6'),
          Type.Literal('STAR_7'),
          Type.Literal('STAR_8'),
          Type.Literal('STRIPED_RIGHT_ARROW'),
          Type.Literal('SUN'),
          Type.Literal('TRAPEZOID'),
          Type.Literal('TRIANGLE'),
          Type.Literal('UP_ARROW'),
          Type.Literal('UP_ARROW_CALLOUT'),
          Type.Literal('UP_DOWN_ARROW'),
          Type.Literal('UTURN_ARROW'),
          Type.Literal('VERTICAL_SCROLL'),
          Type.Literal('WAVE'),
          Type.Literal('WEDGE_ELLIPSE_CALLOUT'),
          Type.Literal('WEDGE_RECTANGLE_CALLOUT'),
          Type.Literal('WEDGE_ROUND_RECTANGLE_CALLOUT'),
          Type.Literal('FLOW_CHART_ALTERNATE_PROCESS'),
          Type.Literal('FLOW_CHART_COLLATE'),
          Type.Literal('FLOW_CHART_CONNECTOR'),
          Type.Literal('FLOW_CHART_DECISION'),
          Type.Literal('FLOW_CHART_DELAY'),
          Type.Literal('FLOW_CHART_DISPLAY'),
          Type.Literal('FLOW_CHART_DOCUMENT'),
          Type.Literal('FLOW_CHART_EXTRACT'),
          Type.Literal('FLOW_CHART_INPUT_OUTPUT'),
          Type.Literal('FLOW_CHART_INTERNAL_STORAGE'),
          Type.Literal('FLOW_CHART_MAGNETIC_DISK'),
          Type.Literal('FLOW_CHART_MAGNETIC_DRUM'),
          Type.Literal('FLOW_CHART_MAGNETIC_TAPE'),
          Type.Literal('FLOW_CHART_MANUAL_INPUT'),
          Type.Literal('FLOW_CHART_MANUAL_OPERATION'),
          Type.Literal('FLOW_CHART_MERGE'),
          Type.Literal('FLOW_CHART_MULTIDOCUMENT'),
          Type.Literal('FLOW_CHART_OFFLINE_STORAGE'),
          Type.Literal('FLOW_CHART_OFFPAGE_CONNECTOR'),
          Type.Literal('FLOW_CHART_ONLINE_STORAGE'),
          Type.Literal('FLOW_CHART_OR'),
          Type.Literal('FLOW_CHART_PREDEFINED_PROCESS'),
          Type.Literal('FLOW_CHART_PREPARATION'),
          Type.Literal('FLOW_CHART_PROCESS'),
          Type.Literal('FLOW_CHART_PUNCHED_CARD'),
          Type.Literal('FLOW_CHART_PUNCHED_TAPE'),
          Type.Literal('FLOW_CHART_SORT'),
          Type.Literal('FLOW_CHART_SUMMING_JUNCTION'),
          Type.Literal('FLOW_CHART_TERMINATOR'),
          Type.Literal('ARROW_EAST'),
          Type.Literal('ARROW_NORTH_EAST'),
          Type.Literal('ARROW_NORTH'),
          Type.Literal('SPEECH'),
          Type.Literal('STARBURST'),
          Type.Literal('TEARDROP'),
          Type.Literal('ELLIPSE_RIBBON'),
          Type.Literal('ELLIPSE_RIBBON_2'),
          Type.Literal('CLOUD_CALLOUT'),
          Type.Literal('CUSTOM'),
        ],
        { description: 'The type of the shape.' },
      ),
    ),
    text: Type.Optional(TextContentSchema),
  },
  {
    ref: 'Shape',
    description:
      'A PageElement kind representing a generic shape that does not have a more specific classification.',
  },
)

export type Shape = Static<typeof ShapeSchema>

export const SheetsChartPropertiesSchema = Type.Object(
  { chartImageProperties: Type.Optional(ImagePropertiesSchema) },
  { ref: 'SheetsChartProperties', description: 'The properties of the SheetsChart.' },
)

export type SheetsChartProperties = Static<typeof SheetsChartPropertiesSchema>

export const SheetsChartSchema = Type.Object(
  {
    chartId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the specific chart in the Google Sheets spreadsheet that is embedded.',
      }),
    ),
    contentUrl: Type.Optional(
      Type.String({
        description:
          "The URL of an image of the embedded chart, with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
      }),
    ),
    sheetsChartProperties: Type.Optional(SheetsChartPropertiesSchema),
    spreadsheetId: Type.Optional(
      Type.String({
        description: 'The ID of the Google Sheets spreadsheet that contains the source chart.',
      }),
    ),
  },
  {
    ref: 'SheetsChart',
    description: 'A PageElement kind representing a linked chart embedded from Google Sheets.',
  },
)

export type SheetsChart = Static<typeof SheetsChartSchema>

export const TableBorderFillSchema = Type.Object(
  { solidFill: Type.Optional(SolidFillSchema) },
  { ref: 'TableBorderFill', description: 'The fill of the border.' },
)

export type TableBorderFill = Static<typeof TableBorderFillSchema>

export const TableBorderPropertiesSchema = Type.Object(
  {
    dashStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('DASH_STYLE_UNSPECIFIED'),
          Type.Literal('SOLID'),
          Type.Literal('DOT'),
          Type.Literal('DASH'),
          Type.Literal('DASH_DOT'),
          Type.Literal('LONG_DASH'),
          Type.Literal('LONG_DASH_DOT'),
        ],
        { description: 'The dash style of the border.' },
      ),
    ),
    tableBorderFill: Type.Optional(TableBorderFillSchema),
    weight: Type.Optional(DimensionSchema),
  },
  {
    ref: 'TableBorderProperties',
    description: 'The border styling properties of the TableBorderCell.',
  },
)

export type TableBorderProperties = Static<typeof TableBorderPropertiesSchema>

export const TableBorderCellSchema = Type.Object(
  {
    location: Type.Optional(TableCellLocationSchema),
    tableBorderProperties: Type.Optional(TableBorderPropertiesSchema),
  },
  { ref: 'TableBorderCell', description: 'The properties of each border cell.' },
)

export type TableBorderCell = Static<typeof TableBorderCellSchema>

export const TableBorderRowSchema = Type.Object(
  {
    tableBorderCells: Type.Optional(
      Type.Array(TableBorderCellSchema, {
        description:
          "Properties of each border cell. When a border's adjacent table cells are merged, it is not included in the response.",
      }),
    ),
  },
  { ref: 'TableBorderRow', description: 'Contents of each border row in a table.' },
)

export type TableBorderRow = Static<typeof TableBorderRowSchema>

export const TableColumnPropertiesSchema = Type.Object(
  { columnWidth: Type.Optional(DimensionSchema) },
  { ref: 'TableColumnProperties', description: 'Properties of each column in a table.' },
)

export type TableColumnProperties = Static<typeof TableColumnPropertiesSchema>

export const TableCellBackgroundFillSchema = Type.Object(
  {
    propertyState: Type.Optional(
      Type.Union(
        [Type.Literal('RENDERED'), Type.Literal('NOT_RENDERED'), Type.Literal('INHERIT')],
        {
          description:
            'The background fill property state. Updating the fill on a table cell will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a table cell, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
        },
      ),
    ),
    solidFill: Type.Optional(SolidFillSchema),
  },
  { ref: 'TableCellBackgroundFill', description: 'The table cell background fill.' },
)

export type TableCellBackgroundFill = Static<typeof TableCellBackgroundFillSchema>

export const TableCellPropertiesSchema = Type.Object(
  {
    contentAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('CONTENT_ALIGNMENT_UNSUPPORTED'),
          Type.Literal('TOP'),
          Type.Literal('MIDDLE'),
          Type.Literal('BOTTOM'),
        ],
        {
          description:
            'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Slides editor.',
        },
      ),
    ),
    tableCellBackgroundFill: Type.Optional(TableCellBackgroundFillSchema),
  },
  { ref: 'TableCellProperties', description: 'The properties of the TableCell.' },
)

export type TableCellProperties = Static<typeof TableCellPropertiesSchema>

export const TableCellSchema = Type.Object(
  {
    columnSpan: Type.Optional(Type.Integer({ description: 'Column span of the cell.' })),
    location: Type.Optional(TableCellLocationSchema),
    rowSpan: Type.Optional(Type.Integer({ description: 'Row span of the cell.' })),
    tableCellProperties: Type.Optional(TableCellPropertiesSchema),
    text: Type.Optional(TextContentSchema),
  },
  { ref: 'TableCell', description: 'Properties and contents of each table cell.' },
)

export type TableCell = Static<typeof TableCellSchema>

export const TableRowPropertiesSchema = Type.Object(
  { minRowHeight: Type.Optional(DimensionSchema) },
  { ref: 'TableRowProperties', description: 'Properties of each row in a table.' },
)

export type TableRowProperties = Static<typeof TableRowPropertiesSchema>

export const TableRowSchema = Type.Object(
  {
    rowHeight: Type.Optional(DimensionSchema),
    tableCells: Type.Optional(
      Type.Array(TableCellSchema, {
        description:
          'Properties and contents of each cell. Cells that span multiple columns are represented only once with a column_span greater than 1. As a result, the length of this collection does not always match the number of columns of the entire table.',
      }),
    ),
    tableRowProperties: Type.Optional(TableRowPropertiesSchema),
  },
  { ref: 'TableRow', description: 'Properties and contents of each row in a table.' },
)

export type TableRow = Static<typeof TableRowSchema>

export const TableSchema = Type.Object(
  {
    columns: Type.Optional(Type.Integer({ description: 'Number of columns in the table.' })),
    horizontalBorderRows: Type.Optional(
      Type.Array(TableBorderRowSchema, {
        description:
          "Properties of horizontal cell borders. A table's horizontal cell borders are represented as a grid. The grid has one more row than the number of rows in the table and the same number of columns as the table. For example, if the table is 3 x 3, its horizontal borders will be represented as a grid with 4 rows and 3 columns.",
      }),
    ),
    rows: Type.Optional(Type.Integer({ description: 'Number of rows in the table.' })),
    tableColumns: Type.Optional(
      Type.Array(TableColumnPropertiesSchema, { description: 'Properties of each column.' }),
    ),
    tableRows: Type.Optional(
      Type.Array(TableRowSchema, {
        description:
          'Properties and contents of each row. Cells that span multiple rows are contained in only one of these rows and have a row_span greater than 1.',
      }),
    ),
    verticalBorderRows: Type.Optional(
      Type.Array(TableBorderRowSchema, {
        description:
          "Properties of vertical cell borders. A table's vertical cell borders are represented as a grid. The grid has the same number of rows as the table and one more column than the number of columns in the table. For example, if the table is 3 x 3, its vertical borders will be represented as a grid with 3 rows and 4 columns.",
      }),
    ),
  },
  { ref: 'Table', description: 'A PageElement kind representing a table.' },
)

export type Table = Static<typeof TableSchema>

export const VideoPropertiesSchema = Type.Object(
  {
    autoPlay: Type.Optional(
      Type.Boolean({
        description:
          'Whether to enable video autoplay when the page is displayed in present mode. Defaults to false.',
      }),
    ),
    end: Type.Optional(
      Type.Integer({
        description:
          "The time at which to end playback, measured in seconds from the beginning of the video. If set, the end time should be after the start time. If not set or if you set this to a value that exceeds the video's length, the video will be played until its end.",
      }),
    ),
    mute: Type.Optional(
      Type.Boolean({
        description: 'Whether to mute the audio during video playback. Defaults to false.',
      }),
    ),
    outline: Type.Optional(OutlineSchema),
    start: Type.Optional(
      Type.Integer({
        description:
          "The time at which to start playback, measured in seconds from the beginning of the video. If set, the start time should be before the end time. If you set this to a value that exceeds the video's length in seconds, the video will be played from the last second. If not set, the video will be played from the beginning.",
      }),
    ),
  },
  { ref: 'VideoProperties', description: 'The properties of the Video.' },
)

export type VideoProperties = Static<typeof VideoPropertiesSchema>

export const VideoSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: "The video source's unique identifier for this video." }),
    ),
    source: Type.Optional(
      Type.Union(
        [Type.Literal('SOURCE_UNSPECIFIED'), Type.Literal('YOUTUBE'), Type.Literal('DRIVE')],
        { description: 'The video source.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'An URL to a video. The URL is valid as long as the source video exists and sharing settings do not change.',
      }),
    ),
    videoProperties: Type.Optional(VideoPropertiesSchema),
  },
  { ref: 'Video', description: 'A PageElement kind representing a video.' },
)

export type Video = Static<typeof VideoSchema>

export const WordArtSchema = Type.Object(
  { renderedText: Type.Optional(Type.String({ description: 'The text rendered as word art.' })) },
  { ref: 'WordArt', description: 'A PageElement kind representing word art.' },
)

export type WordArt = Static<typeof WordArtSchema>

export const PageElementSchema = Type.Cyclic(
  {
    GroupSchema: Type.Object(
      {
        children: Type.Optional(
          Type.Array(Type.Ref('PageElementSchema'), {
            description:
              'The collection of elements in the group. The minimum size of a group is 2.',
          }),
        ),
      },
      { description: 'A PageElement kind representing a joined collection of PageElements.' },
    ),
    PageElementSchema: Type.Object(
      {
        description: Type.Optional(
          Type.String({
            description:
              'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
          }),
        ),
        elementGroup: Type.Optional(
          Type.Ref('GroupSchema', {
            description: 'A collection of page elements joined as a single unit.',
          }),
        ),
        image: Type.Optional(ImageSchema),
        line: Type.Optional(LineSchema),
        objectId: Type.Optional(
          Type.String({
            description:
              'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
          }),
        ),
        shape: Type.Optional(ShapeSchema),
        sheetsChart: Type.Optional(SheetsChartSchema),
        size: Type.Optional(SizeSchema),
        table: Type.Optional(TableSchema),
        title: Type.Optional(
          Type.String({
            description:
              'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
          }),
        ),
        transform: Type.Optional(AffineTransformSchema),
        video: Type.Optional(VideoSchema),
        wordArt: Type.Optional(WordArtSchema),
      },
      { description: 'A visual element rendered on a page.' },
    ),
  },
  'PageElementSchema',
  { ref: 'PageElement' },
)

export type PageElement = Static<typeof PageElementSchema>

export const GroupSchema = Type.Cyclic(
  {
    PageElementSchema: Type.Object(
      {
        description: Type.Optional(
          Type.String({
            description:
              'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
          }),
        ),
        elementGroup: Type.Optional(
          Type.Ref('GroupSchema', {
            description: 'A collection of page elements joined as a single unit.',
          }),
        ),
        image: Type.Optional(ImageSchema),
        line: Type.Optional(LineSchema),
        objectId: Type.Optional(
          Type.String({
            description:
              'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
          }),
        ),
        shape: Type.Optional(ShapeSchema),
        sheetsChart: Type.Optional(SheetsChartSchema),
        size: Type.Optional(SizeSchema),
        table: Type.Optional(TableSchema),
        title: Type.Optional(
          Type.String({
            description:
              'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
          }),
        ),
        transform: Type.Optional(AffineTransformSchema),
        video: Type.Optional(VideoSchema),
        wordArt: Type.Optional(WordArtSchema),
      },
      { description: 'A visual element rendered on a page.' },
    ),
    GroupSchema: Type.Object(
      {
        children: Type.Optional(
          Type.Array(Type.Ref('PageElementSchema'), {
            description:
              'The collection of elements in the group. The minimum size of a group is 2.',
          }),
        ),
      },
      { description: 'A PageElement kind representing a joined collection of PageElements.' },
    ),
  },
  'GroupSchema',
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const SlidePropertiesSchema = Type.Cyclic(
  {
    PageSchema: Type.Object(
      {
        layoutProperties: Type.Optional(LayoutPropertiesSchema),
        masterProperties: Type.Optional(MasterPropertiesSchema),
        notesProperties: Type.Optional(NotesPropertiesSchema),
        objectId: Type.Optional(
          Type.String({
            description:
              'The object ID for this page. Object IDs used by Page and PageElement share the same namespace.',
          }),
        ),
        pageElements: Type.Optional(
          Type.Array(PageElementSchema, { description: 'The page elements rendered on the page.' }),
        ),
        pageProperties: Type.Optional(PagePropertiesSchema),
        pageType: Type.Optional(
          Type.Union(
            [
              Type.Literal('SLIDE'),
              Type.Literal('MASTER'),
              Type.Literal('LAYOUT'),
              Type.Literal('NOTES'),
              Type.Literal('NOTES_MASTER'),
            ],
            { description: 'The type of the page.' },
          ),
        ),
        revisionId: Type.Optional(
          Type.String({
            description:
              "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
          }),
        ),
        slideProperties: Type.Optional(
          Type.Ref('SlidePropertiesSchema', {
            description: 'Slide specific properties. Only set if page_type = SLIDE.',
          }),
        ),
      },
      { description: 'A page in a presentation.' },
    ),
    SlidePropertiesSchema: Type.Object(
      {
        isSkipped: Type.Optional(
          Type.Boolean({
            description:
              'Whether the slide is skipped in the presentation mode. Defaults to false.',
          }),
        ),
        layoutObjectId: Type.Optional(
          Type.String({
            description:
              'The object ID of the layout that this slide is based on. This property is read-only.',
          }),
        ),
        masterObjectId: Type.Optional(
          Type.String({
            description:
              'The object ID of the master that this slide is based on. This property is read-only.',
          }),
        ),
        notesPage: Type.Optional(
          Type.Ref('PageSchema', {
            description:
              'The notes page that this slide is associated with. It defines the visual appearance of a notes page when printing or exporting slides with speaker notes. A notes page inherits properties from the notes master. The placeholder shape with type BODY on the notes page contains the speaker notes for this slide. The ID of this shape is identified by the speakerNotesObjectId field. The notes page is read-only except for the text content and styles of the speaker notes shape. This property is read-only.',
          }),
        ),
      },
      {
        description:
          'The properties of Page that are only relevant for pages with page_type SLIDE.',
      },
    ),
  },
  'SlidePropertiesSchema',
  { ref: 'SlideProperties' },
)

export type SlideProperties = Static<typeof SlidePropertiesSchema>

export const PageSchema = Type.Cyclic(
  {
    SlidePropertiesSchema: Type.Object(
      {
        isSkipped: Type.Optional(
          Type.Boolean({
            description:
              'Whether the slide is skipped in the presentation mode. Defaults to false.',
          }),
        ),
        layoutObjectId: Type.Optional(
          Type.String({
            description:
              'The object ID of the layout that this slide is based on. This property is read-only.',
          }),
        ),
        masterObjectId: Type.Optional(
          Type.String({
            description:
              'The object ID of the master that this slide is based on. This property is read-only.',
          }),
        ),
        notesPage: Type.Optional(
          Type.Ref('PageSchema', {
            description:
              'The notes page that this slide is associated with. It defines the visual appearance of a notes page when printing or exporting slides with speaker notes. A notes page inherits properties from the notes master. The placeholder shape with type BODY on the notes page contains the speaker notes for this slide. The ID of this shape is identified by the speakerNotesObjectId field. The notes page is read-only except for the text content and styles of the speaker notes shape. This property is read-only.',
          }),
        ),
      },
      {
        description:
          'The properties of Page that are only relevant for pages with page_type SLIDE.',
      },
    ),
    PageSchema: Type.Object(
      {
        layoutProperties: Type.Optional(LayoutPropertiesSchema),
        masterProperties: Type.Optional(MasterPropertiesSchema),
        notesProperties: Type.Optional(NotesPropertiesSchema),
        objectId: Type.Optional(
          Type.String({
            description:
              'The object ID for this page. Object IDs used by Page and PageElement share the same namespace.',
          }),
        ),
        pageElements: Type.Optional(
          Type.Array(PageElementSchema, { description: 'The page elements rendered on the page.' }),
        ),
        pageProperties: Type.Optional(PagePropertiesSchema),
        pageType: Type.Optional(
          Type.Union(
            [
              Type.Literal('SLIDE'),
              Type.Literal('MASTER'),
              Type.Literal('LAYOUT'),
              Type.Literal('NOTES'),
              Type.Literal('NOTES_MASTER'),
            ],
            { description: 'The type of the page.' },
          ),
        ),
        revisionId: Type.Optional(
          Type.String({
            description:
              "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
          }),
        ),
        slideProperties: Type.Optional(
          Type.Ref('SlidePropertiesSchema', {
            description: 'Slide specific properties. Only set if page_type = SLIDE.',
          }),
        ),
      },
      { description: 'A page in a presentation.' },
    ),
  },
  'PageSchema',
  { ref: 'Page' },
)

export type Page = Static<typeof PageSchema>

export const UpdateSlidePropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root \'slideProperties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update whether a slide is skipped, set `fields` to `"isSkipped"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'The object ID of the slide the update is applied to.' }),
    ),
    slideProperties: Type.Optional(SlidePropertiesSchema),
  },
  { ref: 'UpdateSlidePropertiesRequest', description: 'Updates the properties of a Slide.' },
)

export type UpdateSlidePropertiesRequest = Static<typeof UpdateSlidePropertiesRequestSchema>

export const UpdateSlidesPositionRequestSchema = Type.Object(
  {
    insertionIndex: Type.Optional(
      Type.Integer({
        description:
          'The index where the slides should be inserted, based on the slide arrangement before the move takes place. Must be between zero and the number of slides in the presentation, inclusive.',
      }),
    ),
    slideObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of the slides in the presentation that should be moved. The slides in this list must be in existing presentation order, without duplicates.',
      }),
    ),
  },
  {
    ref: 'UpdateSlidesPositionRequest',
    description: 'Updates the position of slides in the presentation.',
  },
)

export type UpdateSlidesPositionRequest = Static<typeof UpdateSlidesPositionRequestSchema>

export const UpdateTableBorderPropertiesRequestSchema = Type.Object(
  {
    borderPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALL'),
          Type.Literal('BOTTOM'),
          Type.Literal('INNER'),
          Type.Literal('INNER_HORIZONTAL'),
          Type.Literal('INNER_VERTICAL'),
          Type.Literal('LEFT'),
          Type.Literal('OUTER'),
          Type.Literal('RIGHT'),
          Type.Literal('TOP'),
        ],
        {
          description:
            'The border position in the table range the updates should apply to. If a border position is not specified, the updates will apply to all borders in the table range.',
        },
      ),
    ),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableBorderProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table border solid fill color, set `fields` to `"tableBorderFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: Type.Optional(Type.String({ description: 'The object ID of the table.' })),
    tableBorderProperties: Type.Optional(TableBorderPropertiesSchema),
    tableRange: Type.Optional(TableRangeSchema),
  },
  {
    ref: 'UpdateTableBorderPropertiesRequest',
    description: 'Updates the properties of the table borders in a Table.',
  },
)

export type UpdateTableBorderPropertiesRequest = Static<
  typeof UpdateTableBorderPropertiesRequestSchema
>

export const UpdateTableCellPropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableCellProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background solid fill color, set `fields` to `"tableCellBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: Type.Optional(Type.String({ description: 'The object ID of the table.' })),
    tableCellProperties: Type.Optional(TableCellPropertiesSchema),
    tableRange: Type.Optional(TableRangeSchema),
  },
  { ref: 'UpdateTableCellPropertiesRequest', description: 'Update the properties of a TableCell.' },
)

export type UpdateTableCellPropertiesRequest = Static<typeof UpdateTableCellPropertiesRequestSchema>

export const UpdateTableColumnPropertiesRequestSchema = Type.Object(
  {
    columnIndices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The list of zero-based indices specifying which columns to update. If no indices are provided, all columns in the table will be updated.',
      }),
    ),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"column_width"`. If \'"column_width"\' is included in the field mask but the property is left unset, the column width will default to 406,400 EMU (32 points).',
      }),
    ),
    objectId: Type.Optional(Type.String({ description: 'The object ID of the table.' })),
    tableColumnProperties: Type.Optional(TableColumnPropertiesSchema),
  },
  {
    ref: 'UpdateTableColumnPropertiesRequest',
    description: 'Updates the properties of a Table column.',
  },
)

export type UpdateTableColumnPropertiesRequest = Static<
  typeof UpdateTableColumnPropertiesRequestSchema
>

export const UpdateTableRowPropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableRowProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`. If \'"min_row_height"\' is included in the field mask but the property is left unset, the minimum row height will default to 0.',
      }),
    ),
    objectId: Type.Optional(Type.String({ description: 'The object ID of the table.' })),
    rowIndices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The list of zero-based indices specifying which rows to update. If no indices are provided, all rows in the table will be updated.',
      }),
    ),
    tableRowProperties: Type.Optional(TableRowPropertiesSchema),
  },
  { ref: 'UpdateTableRowPropertiesRequest', description: 'Updates the properties of a Table row.' },
)

export type UpdateTableRowPropertiesRequest = Static<typeof UpdateTableRowPropertiesRequestSchema>

export const UpdateTextStyleRequestSchema = Type.Object(
  {
    cellLocation: Type.Optional(TableCellLocationSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({
        description: 'The object ID of the shape or table with the text to be styled.',
      }),
    ),
    style: Type.Optional(TextStyleSchema),
    textRange: Type.Optional(RangeSchema),
  },
  { ref: 'UpdateTextStyleRequest', description: 'Update the styling of text in a Shape or Table.' },
)

export type UpdateTextStyleRequest = Static<typeof UpdateTextStyleRequestSchema>

export const UpdateVideoPropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `videoProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the video outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'The object ID of the video the updates are applied to.' }),
    ),
    videoProperties: Type.Optional(VideoPropertiesSchema),
  },
  { ref: 'UpdateVideoPropertiesRequest', description: 'Update the properties of a Video.' },
)

export type UpdateVideoPropertiesRequest = Static<typeof UpdateVideoPropertiesRequestSchema>

export const RequestSchema = Type.Object(
  {
    createImage: Type.Optional(CreateImageRequestSchema),
    createLine: Type.Optional(CreateLineRequestSchema),
    createParagraphBullets: Type.Optional(CreateParagraphBulletsRequestSchema),
    createShape: Type.Optional(CreateShapeRequestSchema),
    createSheetsChart: Type.Optional(CreateSheetsChartRequestSchema),
    createSlide: Type.Optional(CreateSlideRequestSchema),
    createTable: Type.Optional(CreateTableRequestSchema),
    createVideo: Type.Optional(CreateVideoRequestSchema),
    deleteObject: Type.Optional(DeleteObjectRequestSchema),
    deleteParagraphBullets: Type.Optional(DeleteParagraphBulletsRequestSchema),
    deleteTableColumn: Type.Optional(DeleteTableColumnRequestSchema),
    deleteTableRow: Type.Optional(DeleteTableRowRequestSchema),
    deleteText: Type.Optional(DeleteTextRequestSchema),
    duplicateObject: Type.Optional(DuplicateObjectRequestSchema),
    groupObjects: Type.Optional(GroupObjectsRequestSchema),
    insertTableColumns: Type.Optional(InsertTableColumnsRequestSchema),
    insertTableRows: Type.Optional(InsertTableRowsRequestSchema),
    insertText: Type.Optional(InsertTextRequestSchema),
    mergeTableCells: Type.Optional(MergeTableCellsRequestSchema),
    refreshSheetsChart: Type.Optional(RefreshSheetsChartRequestSchema),
    replaceAllShapesWithImage: Type.Optional(ReplaceAllShapesWithImageRequestSchema),
    replaceAllShapesWithSheetsChart: Type.Optional(ReplaceAllShapesWithSheetsChartRequestSchema),
    replaceAllText: Type.Optional(ReplaceAllTextRequestSchema),
    replaceImage: Type.Optional(ReplaceImageRequestSchema),
    rerouteLine: Type.Optional(RerouteLineRequestSchema),
    ungroupObjects: Type.Optional(UngroupObjectsRequestSchema),
    unmergeTableCells: Type.Optional(UnmergeTableCellsRequestSchema),
    updateImageProperties: Type.Optional(UpdateImagePropertiesRequestSchema),
    updateLineCategory: Type.Optional(UpdateLineCategoryRequestSchema),
    updateLineProperties: Type.Optional(UpdateLinePropertiesRequestSchema),
    updatePageElementAltText: Type.Optional(UpdatePageElementAltTextRequestSchema),
    updatePageElementTransform: Type.Optional(UpdatePageElementTransformRequestSchema),
    updatePageElementsZOrder: Type.Optional(UpdatePageElementsZOrderRequestSchema),
    updatePageProperties: Type.Optional(UpdatePagePropertiesRequestSchema),
    updateParagraphStyle: Type.Optional(UpdateParagraphStyleRequestSchema),
    updateShapeProperties: Type.Optional(UpdateShapePropertiesRequestSchema),
    updateSlideProperties: Type.Optional(UpdateSlidePropertiesRequestSchema),
    updateSlidesPosition: Type.Optional(UpdateSlidesPositionRequestSchema),
    updateTableBorderProperties: Type.Optional(UpdateTableBorderPropertiesRequestSchema),
    updateTableCellProperties: Type.Optional(UpdateTableCellPropertiesRequestSchema),
    updateTableColumnProperties: Type.Optional(UpdateTableColumnPropertiesRequestSchema),
    updateTableRowProperties: Type.Optional(UpdateTableRowPropertiesRequestSchema),
    updateTextStyle: Type.Optional(UpdateTextStyleRequestSchema),
    updateVideoProperties: Type.Optional(UpdateVideoPropertiesRequestSchema),
  },
  { ref: 'Request', description: 'A single kind of update to apply to a presentation.' },
)

export type Request = Static<typeof RequestSchema>

export const WriteControlSchema = Type.Object(
  {
    requiredRevisionId: Type.Optional(
      Type.String({
        description:
          "The revision ID of the presentation required for the write request. If specified and the required revision ID doesn't match the presentation's current revision ID, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.",
      }),
    ),
  },
  { ref: 'WriteControl', description: 'Provides control over how write requests are executed.' },
)

export type WriteControl = Static<typeof WriteControlSchema>

export const BatchUpdatePresentationRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(RequestSchema, { description: 'A list of updates to apply to the presentation.' }),
    ),
    writeControl: Type.Optional(WriteControlSchema),
  },
  {
    ref: 'BatchUpdatePresentationRequest',
    description: 'Request message for PresentationsService.BatchUpdatePresentation.',
  },
)

export type BatchUpdatePresentationRequest = Static<typeof BatchUpdatePresentationRequestSchema>

export const CreateImageResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the created image.' })) },
  { ref: 'CreateImageResponse', description: 'The result of creating an image.' },
)

export type CreateImageResponse = Static<typeof CreateImageResponseSchema>

export const CreateLineResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the created line.' })) },
  { ref: 'CreateLineResponse', description: 'The result of creating a line.' },
)

export type CreateLineResponse = Static<typeof CreateLineResponseSchema>

export const CreateShapeResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the created shape.' })) },
  { ref: 'CreateShapeResponse', description: 'The result of creating a shape.' },
)

export type CreateShapeResponse = Static<typeof CreateShapeResponseSchema>

export const CreateSheetsChartResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the created chart.' })) },
  {
    ref: 'CreateSheetsChartResponse',
    description: 'The result of creating an embedded Google Sheets chart.',
  },
)

export type CreateSheetsChartResponse = Static<typeof CreateSheetsChartResponseSchema>

export const CreateSlideResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the created slide.' })) },
  { ref: 'CreateSlideResponse', description: 'The result of creating a slide.' },
)

export type CreateSlideResponse = Static<typeof CreateSlideResponseSchema>

export const CreateTableResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the created table.' })) },
  { ref: 'CreateTableResponse', description: 'The result of creating a table.' },
)

export type CreateTableResponse = Static<typeof CreateTableResponseSchema>

export const CreateVideoResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the created video.' })) },
  { ref: 'CreateVideoResponse', description: 'The result of creating a video.' },
)

export type CreateVideoResponse = Static<typeof CreateVideoResponseSchema>

export const DuplicateObjectResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The ID of the new duplicate object.' })) },
  { ref: 'DuplicateObjectResponse', description: 'The response of duplicating an object.' },
)

export type DuplicateObjectResponse = Static<typeof DuplicateObjectResponseSchema>

export const GroupObjectsResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the created group.' })) },
  { ref: 'GroupObjectsResponse', description: 'The result of grouping objects.' },
)

export type GroupObjectsResponse = Static<typeof GroupObjectsResponseSchema>

export const ReplaceAllShapesWithImageResponseSchema = Type.Object(
  {
    occurrencesChanged: Type.Optional(
      Type.Integer({ description: 'The number of shapes replaced with images.' }),
    ),
  },
  {
    ref: 'ReplaceAllShapesWithImageResponse',
    description: 'The result of replacing shapes with an image.',
  },
)

export type ReplaceAllShapesWithImageResponse = Static<
  typeof ReplaceAllShapesWithImageResponseSchema
>

export const ReplaceAllShapesWithSheetsChartResponseSchema = Type.Object(
  {
    occurrencesChanged: Type.Optional(
      Type.Integer({ description: 'The number of shapes replaced with charts.' }),
    ),
  },
  {
    ref: 'ReplaceAllShapesWithSheetsChartResponse',
    description: 'The result of replacing shapes with a Google Sheets chart.',
  },
)

export type ReplaceAllShapesWithSheetsChartResponse = Static<
  typeof ReplaceAllShapesWithSheetsChartResponseSchema
>

export const ReplaceAllTextResponseSchema = Type.Object(
  {
    occurrencesChanged: Type.Optional(
      Type.Integer({ description: 'The number of occurrences changed by replacing all text.' }),
    ),
  },
  { ref: 'ReplaceAllTextResponse', description: 'The result of replacing text.' },
)

export type ReplaceAllTextResponse = Static<typeof ReplaceAllTextResponseSchema>

export const ResponseSchema = Type.Object(
  {
    createImage: Type.Optional(CreateImageResponseSchema),
    createLine: Type.Optional(CreateLineResponseSchema),
    createShape: Type.Optional(CreateShapeResponseSchema),
    createSheetsChart: Type.Optional(CreateSheetsChartResponseSchema),
    createSlide: Type.Optional(CreateSlideResponseSchema),
    createTable: Type.Optional(CreateTableResponseSchema),
    createVideo: Type.Optional(CreateVideoResponseSchema),
    duplicateObject: Type.Optional(DuplicateObjectResponseSchema),
    groupObjects: Type.Optional(GroupObjectsResponseSchema),
    replaceAllShapesWithImage: Type.Optional(ReplaceAllShapesWithImageResponseSchema),
    replaceAllShapesWithSheetsChart: Type.Optional(ReplaceAllShapesWithSheetsChartResponseSchema),
    replaceAllText: Type.Optional(ReplaceAllTextResponseSchema),
  },
  { ref: 'Response', description: 'A single response from an update.' },
)

export type Response = Static<typeof ResponseSchema>

export const BatchUpdatePresentationResponseSchema = Type.Object(
  {
    presentationId: Type.Optional(
      Type.String({ description: 'The presentation the updates were applied to.' }),
    ),
    replies: Type.Optional(
      Type.Array(ResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
      }),
    ),
    writeControl: Type.Optional(WriteControlSchema),
  },
  { ref: 'BatchUpdatePresentationResponse', description: 'Response message from a batch update.' },
)

export type BatchUpdatePresentationResponse = Static<typeof BatchUpdatePresentationResponseSchema>

export const PresentationSchema = Type.Object(
  {
    layouts: Type.Optional(
      Type.Array(PageSchema, {
        description:
          'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description: 'The locale of the presentation, as an IETF BCP 47 language tag.',
      }),
    ),
    masters: Type.Optional(
      Type.Array(PageSchema, {
        description:
          'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
      }),
    ),
    notesMaster: Type.Optional(PageSchema),
    pageSize: Type.Optional(SizeSchema),
    presentationId: Type.Optional(Type.String({ description: 'The ID of the presentation.' })),
    revisionId: Type.Optional(
      Type.String({
        description:
          "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
      }),
    ),
    slides: Type.Optional(
      Type.Array(PageSchema, {
        description:
          'The slides in the presentation. A slide inherits properties from a slide layout.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the presentation.' })),
  },
  { ref: 'Presentation', description: 'A Google Slides presentation.' },
)

export type Presentation = Static<typeof PresentationSchema>

export const ThumbnailSchema = Type.Object(
  {
    contentUrl: Type.Optional(
      Type.String({
        description:
          "The content URL of the thumbnail image. The URL to the image has a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change. The mime type of the thumbnail image is the same as specified in the `GetPageThumbnailRequest`.",
      }),
    ),
    height: Type.Optional(
      Type.Integer({ description: 'The positive height in pixels of the thumbnail image.' }),
    ),
    width: Type.Optional(
      Type.Integer({ description: 'The positive width in pixels of the thumbnail image.' }),
    ),
  },
  { ref: 'Thumbnail', description: 'The thumbnail of a page.' },
)

export type Thumbnail = Static<typeof ThumbnailSchema>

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
