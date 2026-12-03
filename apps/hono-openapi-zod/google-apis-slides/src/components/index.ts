import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AffineTransformSchema = z
  .object({
    scaleX: z.number().meta({ description: 'The X coordinate scaling element.' }).exactOptional(),
    scaleY: z.number().meta({ description: 'The Y coordinate scaling element.' }).exactOptional(),
    shearX: z.number().meta({ description: 'The X coordinate shearing element.' }).exactOptional(),
    shearY: z.number().meta({ description: 'The Y coordinate shearing element.' }).exactOptional(),
    translateX: z
      .number()
      .meta({ description: 'The X coordinate translation element.' })
      .exactOptional(),
    translateY: z
      .number()
      .meta({ description: 'The Y coordinate translation element.' })
      .exactOptional(),
    unit: z
      .enum(['UNIT_UNSPECIFIED', 'EMU', 'PT'])
      .meta({ description: 'The units for translate elements.' })
      .exactOptional(),
  })
  .meta({
    description:
      "AffineTransform uses a 3x3 matrix with an implied last row of [ 0 0 1 ] to transform source coordinates (x,y) into destination coordinates (x', y') according to: x' x = shear_y scale_y translate_y 1 [ 1 ] After transformation, x' = scale_x * x + shear_x * y + translate_x; y' = scale_y * y + shear_y * x + translate_y; This message is therefore composed of these six matrix elements.",
  })
  .meta({ ref: 'AffineTransform' })

export type AffineTransform = z.infer<typeof AffineTransformSchema>

export const RgbColorSchema = z
  .object({
    blue: z
      .float32()
      .meta({ description: 'The blue component of the color, from 0.0 to 1.0.' })
      .exactOptional(),
    green: z
      .float32()
      .meta({ description: 'The green component of the color, from 0.0 to 1.0.' })
      .exactOptional(),
    red: z
      .float32()
      .meta({ description: 'The red component of the color, from 0.0 to 1.0.' })
      .exactOptional(),
  })
  .meta({ description: 'An RGB color.' })
  .meta({ ref: 'RgbColor' })

export type RgbColor = z.infer<typeof RgbColorSchema>

export const OpaqueColorSchema = z
  .object({
    rgbColor: RgbColorSchema.meta({ description: 'An opaque RGB color.' }).exactOptional(),
    themeColor: z
      .enum([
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
      ])
      .meta({ description: 'An opaque theme color.' })
      .exactOptional(),
  })
  .meta({ description: 'A themeable solid color value.' })
  .meta({ ref: 'OpaqueColor' })

export type OpaqueColor = z.infer<typeof OpaqueColorSchema>

export const OptionalColorSchema = z
  .object({
    opaqueColor: OpaqueColorSchema.meta({
      description:
        'If set, this will be used as an opaque color. If unset, this represents a transparent color.',
    }).exactOptional(),
  })
  .meta({ description: 'A color that can either be fully opaque or fully transparent.' })
  .meta({ ref: 'OptionalColor' })

export type OptionalColor = z.infer<typeof OptionalColorSchema>

export const DimensionSchema = z
  .object({
    magnitude: z.number().meta({ description: 'The magnitude.' }).exactOptional(),
    unit: z
      .enum(['UNIT_UNSPECIFIED', 'EMU', 'PT'])
      .meta({ description: 'The units for magnitude.' })
      .exactOptional(),
  })
  .meta({ description: 'A magnitude in a single direction in the specified units.' })
  .meta({ ref: 'Dimension' })

export type Dimension = z.infer<typeof DimensionSchema>

export const LinkSchema = z
  .object({
    pageObjectId: z
      .string()
      .meta({
        description:
          'If set, indicates this is a link to the specific page in this presentation with this ID. A page with this ID may not exist.',
      })
      .exactOptional(),
    relativeLink: z
      .enum([
        'RELATIVE_SLIDE_LINK_UNSPECIFIED',
        'NEXT_SLIDE',
        'PREVIOUS_SLIDE',
        'FIRST_SLIDE',
        'LAST_SLIDE',
      ])
      .meta({
        description:
          'If set, indicates this is a link to a slide in this presentation, addressed by its position.',
      })
      .exactOptional(),
    slideIndex: z
      .int32()
      .meta({
        description:
          'If set, indicates this is a link to the slide at this zero-based index in the presentation. There may not be a slide at this index.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'If set, indicates this is a link to the external web page at this URL.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A hypertext link.' })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const WeightedFontFamilySchema = z
  .object({
    fontFamily: z
      .string()
      .meta({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
      })
      .exactOptional(),
    weight: z
      .int32()
      .meta({
        description:
          'The rendered weight of the text. This field can have any value that is a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. Weights greater than or equal to `700` are considered bold, and weights less than `700`are not bold. The default value is `400` ("normal").',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a font family and weight used to style a TextRun.' })
  .meta({ ref: 'WeightedFontFamily' })

export type WeightedFontFamily = z.infer<typeof WeightedFontFamilySchema>

export const TextStyleSchema = z
  .object({
    backgroundColor: OptionalColorSchema.meta({
      description:
        'The background color of the text. If set, the color is either opaque or transparent, depending on if the `opaque_color` field in it is set.',
    }).exactOptional(),
    baselineOffset: z
      .enum(['BASELINE_OFFSET_UNSPECIFIED', 'NONE', 'SUPERSCRIPT', 'SUBSCRIPT'])
      .meta({
        description:
          "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. The `font_size` itself is not affected by changes in this field.",
      })
      .exactOptional(),
    bold: z
      .boolean()
      .meta({ description: 'Whether or not the text is rendered as bold.' })
      .exactOptional(),
    fontFamily: z
      .string()
      .meta({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`. Some fonts can affect the weight of the text. If an update request specifies values for both `font_family` and `bold`, the explicitly-set `bold` value is used.',
      })
      .exactOptional(),
    fontSize: DimensionSchema.meta({
      description:
        "The size of the text's font. When read, the `font_size` will specified in points.",
    }).exactOptional(),
    foregroundColor: OptionalColorSchema.meta({
      description:
        'The color of the text itself. If set, the color is either opaque or transparent, depending on if the `opaque_color` field in it is set.',
    }).exactOptional(),
    italic: z
      .boolean()
      .meta({ description: 'Whether or not the text is italicized.' })
      .exactOptional(),
    link: LinkSchema.meta({
      description:
        'The hyperlink destination of the text. If unset, there is no link. Links are not inherited from parent text. Changing the link in an update request causes some other changes to the text style of the range: * When setting a link, the text foreground color will be set to ThemeColorType.HYPERLINK and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults. * Setting a link on a text range that overlaps with an existing link will also update the existing link to point to the new URL. * Links are not settable on newline characters. As a result, setting a link on a text range that crosses a paragraph boundary, such as `"ABC\\n123"`, will separate the newline character(s) into their own text runs. The link will be applied separately to the runs before and after the newline. * Removing a link will update the text style of the range to match the style of the preceding text (or the default text styles if the preceding text is another link) unless different styles are being set in the same request.',
    }).exactOptional(),
    smallCaps: z
      .boolean()
      .meta({ description: 'Whether or not the text is in small capital letters.' })
      .exactOptional(),
    strikethrough: z
      .boolean()
      .meta({ description: 'Whether or not the text is struck through.' })
      .exactOptional(),
    underline: z
      .boolean()
      .meta({ description: 'Whether or not the text is underlined.' })
      .exactOptional(),
    weightedFontFamily: WeightedFontFamilySchema.meta({
      description:
        'The font family and rendered weight of the text. This field is an extension of `font_family` meant to support explicit font weights without breaking backwards compatibility. As such, when reading the style of a range of text, the value of `weighted_font_family#font_family` will always be equal to that of `font_family`. However, when writing, if both fields are included in the field mask (either explicitly or through the wildcard `"*"`), their values are reconciled as follows: * If `font_family` is set and `weighted_font_family` is not, the value of `font_family` is applied with weight `400` ("normal"). * If both fields are set, the value of `font_family` must match that of `weighted_font_family#font_family`. If so, the font family and weight of `weighted_font_family` is applied. Otherwise, a 400 bad request error is returned. * If `weighted_font_family` is set and `font_family` is not, the font family and weight of `weighted_font_family` is applied. * If neither field is set, the font family and weight of the text inherit from the parent. Note that these properties cannot inherit separately from each other. If an update request specifies values for both `weighted_font_family` and `bold`, the `weighted_font_family` is applied first, then `bold`. If `weighted_font_family#weight` is not set, it defaults to `400`. If `weighted_font_family` is set, then `weighted_font_family#font_family` must also be set with a non-empty value. Otherwise, a 400 bad request error is returned.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents the styling that can be applied to a TextRun. If this text is contained in a shape with a parent placeholder, then these text styles may be inherited from the parent. Which text styles are inherited depend on the nesting level of lists: * A text run in a paragraph that is not in a list will inherit its text style from the the newline character in the paragraph at the 0 nesting level of the list inside the parent placeholder. * A text run in a paragraph that is in a list will inherit its text style from the newline character in the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited text styles are represented as unset fields in this message. If text is contained in a shape without a parent placeholder, unsetting these fields will revert the style to a value matching the defaults in the Slides editor.',
  })
  .meta({ ref: 'TextStyle' })

export type TextStyle = z.infer<typeof TextStyleSchema>

export const AutoTextSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The rendered content of this auto text, if available.' })
      .exactOptional(),
    style: TextStyleSchema.meta({
      description: 'The styling applied to this auto text.',
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'SLIDE_NUMBER'])
      .meta({ description: 'The type of this auto text.' })
      .exactOptional(),
  })
  .meta({ description: 'A TextElement kind that represents auto text.' })
  .meta({ ref: 'AutoText' })

export type AutoText = z.infer<typeof AutoTextSchema>

export const AutofitSchema = z
  .object({
    autofitType: z
      .enum(['AUTOFIT_TYPE_UNSPECIFIED', 'NONE', 'TEXT_AUTOFIT', 'SHAPE_AUTOFIT'])
      .meta({
        description:
          'The autofit type of the shape. If the autofit type is AUTOFIT_TYPE_UNSPECIFIED, the autofit type is inherited from a parent placeholder if it exists. The field is automatically set to NONE if a request is made that might affect text fitting within its bounding text box. In this case the font_scale is applied to the font_size and the line_spacing_reduction is applied to the line_spacing. Both properties are also reset to default values.',
      })
      .exactOptional(),
    fontScale: z
      .float32()
      .meta({
        description:
          'The font scale applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 1. For TEXT_AUTOFIT, this value multiplied by the font_size gives the font size that is rendered in the editor. This property is read-only.',
      })
      .exactOptional(),
    lineSpacingReduction: z
      .float32()
      .meta({
        description:
          'The line spacing reduction applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 0. For TEXT_AUTOFIT, this value subtracted from the line_spacing gives the line spacing that is rendered in the editor. This property is read-only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The autofit properties of a Shape.' })
  .meta({ ref: 'Autofit' })

export type Autofit = z.infer<typeof AutofitSchema>

export const SizeSchema = z
  .object({
    height: DimensionSchema.meta({ description: 'The height of the object.' }).exactOptional(),
    width: DimensionSchema.meta({ description: 'The width of the object.' }).exactOptional(),
  })
  .meta({ description: 'A width and height.' })
  .meta({ ref: 'Size' })

export type Size = z.infer<typeof SizeSchema>

export const PageElementPropertiesSchema = z
  .object({
    pageObjectId: z
      .string()
      .meta({ description: 'The object ID of the page where the element is located.' })
      .exactOptional(),
    size: SizeSchema.meta({ description: 'The size of the element.' }).exactOptional(),
    transform: AffineTransformSchema.meta({
      description: 'The transform for the element.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Common properties for a page element. Note: When you initially create a PageElement, the API may modify the values of both `size` and `transform`, but the visual size will be unchanged.',
  })
  .meta({ ref: 'PageElementProperties' })

export type PageElementProperties = z.infer<typeof PageElementPropertiesSchema>

export const CreateImageRequestSchema = z
  .object({
    elementProperties: PageElementPropertiesSchema.meta({
      description:
        "The element properties for the image. When the aspect ratio of the provided size does not match the image aspect ratio, the image is scaled and centered with respect to the size in order to maintain the aspect ratio. The provided transform is applied after this operation. The PageElementProperties.size property is optional. If you don't specify the size, the default size of the image is used. The PageElementProperties.transform property is optional. If you don't specify a transform, the image will be placed at the top-left corner of the page.",
    }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50 MB in size, can't exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF formats. The provided URL must be publicly accessible and up to 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Creates an image.' })
  .meta({ ref: 'CreateImageRequest' })

export type CreateImageRequest = z.infer<typeof CreateImageRequestSchema>

export const CreateLineRequestSchema = z
  .object({
    category: z
      .enum(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED'])
      .meta({
        description:
          "The category of the line to be created. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence. If you do not specify a value for `category`, but specify a value for `line_category`, then the specified `line_category` value is used. If you do not specify either, then STRAIGHT is used.",
      })
      .exactOptional(),
    elementProperties: PageElementPropertiesSchema.meta({
      description: 'The element properties for the line.',
    }).exactOptional(),
    lineCategory: z
      .enum(['STRAIGHT', 'BENT', 'CURVED'])
      .meta({
        description:
          "The category of the line to be created. *Deprecated*: use `category` instead. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence.",
        deprecated: true,
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Creates a line.' })
  .meta({ ref: 'CreateLineRequest' })

export type CreateLineRequest = z.infer<typeof CreateLineRequestSchema>

export const TableCellLocationSchema = z
  .object({
    columnIndex: z.int32().meta({ description: 'The 0-based column index.' }).exactOptional(),
    rowIndex: z.int32().meta({ description: 'The 0-based row index.' }).exactOptional(),
  })
  .meta({ description: 'A location of a single table cell within a table.' })
  .meta({ ref: 'TableCellLocation' })

export type TableCellLocation = z.infer<typeof TableCellLocationSchema>

export const RangeSchema = z
  .object({
    endIndex: z
      .int32()
      .meta({
        description:
          'The optional zero-based index of the end of the collection. Required for `FIXED_RANGE` ranges.',
      })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The optional zero-based index of the beginning of the collection. Required for `FIXED_RANGE` and `FROM_START_INDEX` ranges.',
      })
      .exactOptional(),
    type: z
      .enum(['RANGE_TYPE_UNSPECIFIED', 'FIXED_RANGE', 'FROM_START_INDEX', 'ALL'])
      .meta({ description: 'The type of range.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a contiguous range of an indexed collection, such as characters in text.',
  })
  .meta({ ref: 'Range' })

export type Range = z.infer<typeof RangeSchema>

export const CreateParagraphBulletsRequestSchema = z
  .object({
    bulletPreset: z
      .enum([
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
      ])
      .meta({
        description:
          'The kinds of bullet glyphs to be used. Defaults to the `BULLET_DISC_CIRCLE_SQUARE` preset.',
      })
      .exactOptional(),
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The optional table cell location if the text to be modified is in a table cell. If present, the object_id must refer to a table.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description: 'The object ID of the shape or table containing the text to add bullets to.',
      })
      .exactOptional(),
    textRange: RangeSchema.meta({
      description:
        'The range of text to apply the bullet presets to, based on TextElement indexes.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Creates bullets for all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  })
  .meta({ ref: 'CreateParagraphBulletsRequest' })

export type CreateParagraphBulletsRequest = z.infer<typeof CreateParagraphBulletsRequestSchema>

export const CreateShapeRequestSchema = z
  .object({
    elementProperties: PageElementPropertiesSchema.meta({
      description: 'The element properties for the shape.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          'A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
      })
      .exactOptional(),
    shapeType: z
      .enum([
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
      ])
      .meta({ description: 'The shape type.' })
      .exactOptional(),
  })
  .meta({ description: 'Creates a new shape.' })
  .meta({ ref: 'CreateShapeRequest' })

export type CreateShapeRequest = z.infer<typeof CreateShapeRequestSchema>

export const CreateSheetsChartRequestSchema = z
  .object({
    chartId: z
      .int32()
      .meta({ description: 'The ID of the specific chart in the Google Sheets spreadsheet.' })
      .exactOptional(),
    elementProperties: PageElementPropertiesSchema.meta({
      description:
        'The element properties for the chart. When the aspect ratio of the provided size does not match the chart aspect ratio, the chart is scaled and centered with respect to the size in order to maintain aspect ratio. The provided transform is applied after this operation.',
    }).exactOptional(),
    linkingMode: z
      .enum(['NOT_LINKED_IMAGE', 'LINKED'])
      .meta({
        description:
          'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          'A user-supplied object ID. If specified, the ID must be unique among all pages and page elements in the presentation. The ID should start with a word character [a-zA-Z0-9_] and then followed by any number of the following characters [a-zA-Z0-9_-:]. The length of the ID should not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
      })
      .exactOptional(),
    spreadsheetId: z
      .string()
      .meta({
        description:
          'The ID of the Google Sheets spreadsheet that contains the chart. You might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Creates an embedded Google Sheets chart. NOTE: Chart creation requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, drive.file, or drive OAuth scopes.',
  })
  .meta({ ref: 'CreateSheetsChartRequest' })

export type CreateSheetsChartRequest = z.infer<typeof CreateSheetsChartRequestSchema>

export const PlaceholderSchema = z
  .object({
    index: z
      .int32()
      .meta({
        description:
          'The index of the placeholder. If the same placeholder types are present in the same page, they would have different index values.',
      })
      .exactOptional(),
    parentObjectId: z
      .string()
      .meta({
        description:
          "The object ID of this shape's parent placeholder. If unset, the parent placeholder shape does not exist, so the shape does not inherit properties from any other shape.",
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of the placeholder.' })
      .exactOptional(),
  })
  .meta({
    description: 'The placeholder information that uniquely identifies a placeholder shape.',
  })
  .meta({ ref: 'Placeholder' })

export type Placeholder = z.infer<typeof PlaceholderSchema>

export const LayoutPlaceholderIdMappingSchema = z
  .object({
    layoutPlaceholder: PlaceholderSchema.meta({
      description:
        'The placeholder on a layout that will be applied to a slide. Only type and index are needed. For example, a predefined `TITLE_AND_BODY` layout may usually have a TITLE placeholder with index 0 and a BODY placeholder with index 0.',
    }).exactOptional(),
    layoutPlaceholderObjectId: z
      .string()
      .meta({
        description:
          'The object ID of the placeholder on a layout that will be applied to a slide.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          "A user-supplied object ID for the placeholder identified above that to be created onto a slide. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The user-specified ID mapping for a placeholder that will be created on a slide from a specified layout.',
  })
  .meta({ ref: 'LayoutPlaceholderIdMapping' })

export type LayoutPlaceholderIdMapping = z.infer<typeof LayoutPlaceholderIdMappingSchema>

export const LayoutReferenceSchema = z
  .object({
    layoutId: z
      .string()
      .meta({ description: 'Layout ID: the object ID of one of the layouts in the presentation.' })
      .exactOptional(),
    predefinedLayout: z
      .enum([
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
      ])
      .meta({ description: 'Predefined layout.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Slide layout reference. This may reference either: - A predefined layout - One of the layouts in the presentation.',
  })
  .meta({ ref: 'LayoutReference' })

export type LayoutReference = z.infer<typeof LayoutReferenceSchema>

export const CreateSlideRequestSchema = z
  .object({
    insertionIndex: z
      .int32()
      .meta({
        description:
          "The optional zero-based index indicating where to insert the slides. If you don't specify an index, the slide is created at the end.",
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The ID length must be between 5 and 50 characters, inclusive. If you don't specify an ID, a unique one is generated.",
      })
      .exactOptional(),
    placeholderIdMappings: z
      .array(LayoutPlaceholderIdMappingSchema)
      .meta({
        description:
          'An optional list of object ID mappings from the placeholder(s) on the layout to the placeholders that are created on the slide from the specified layout. Can only be used when `slide_layout_reference` is specified.',
      })
      .exactOptional(),
    slideLayoutReference: LayoutReferenceSchema.meta({
      description:
        "Layout reference of the slide to be inserted, based on the *current master*, which is one of the following: - The master of the previous slide index. - The master of the first slide, if the insertion_index is zero. - The first master in the presentation, if there are no slides. If the LayoutReference is not found in the current master, a 400 bad request error is returned. If you don't specify a layout reference, the slide uses the predefined `BLANK` layout.",
    }).exactOptional(),
  })
  .meta({ description: 'Creates a slide.' })
  .meta({ ref: 'CreateSlideRequest' })

export type CreateSlideRequest = z.infer<typeof CreateSlideRequestSchema>

export const CreateTableRequestSchema = z
  .object({
    columns: z.int32().meta({ description: 'Number of columns in the table.' }).exactOptional(),
    elementProperties: PageElementPropertiesSchema.meta({
      description:
        'The element properties for the table. The table will be created at the provided size, subject to a minimum size. If no size is provided, the table will be automatically sized. Table transforms must have a scale of 1 and no shear components. If no transform is provided, the table will be centered on the page.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      })
      .exactOptional(),
    rows: z.int32().meta({ description: 'Number of rows in the table.' }).exactOptional(),
  })
  .meta({ description: 'Creates a new table.' })
  .meta({ ref: 'CreateTableRequest' })

export type CreateTableRequest = z.infer<typeof CreateTableRequestSchema>

export const CreateVideoRequestSchema = z
  .object({
    elementProperties: PageElementPropertiesSchema.meta({
      description:
        "The element properties for the video. The PageElementProperties.size property is optional. If you don't specify a size, a default size is chosen by the server. The PageElementProperties.transform property is optional. The transform must not have shear components. If you don't specify a transform, the video will be placed at the top left corner of the page.",
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          "The video source's unique identifier for this video. e.g. For YouTube video https://www.youtube.com/watch?v=7U3axjORYZ0, the ID is 7U3axjORYZ0. For a Google Drive video https://drive.google.com/file/d/1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q the ID is 1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q. To access a Google Drive video file, you might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).",
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      })
      .exactOptional(),
    source: z
      .enum(['SOURCE_UNSPECIFIED', 'YOUTUBE', 'DRIVE'])
      .meta({ description: 'The video source.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Creates a video. NOTE: Creating a video from Google Drive requires that the requesting app have at least one of the drive, drive.readonly, or drive.file OAuth scopes.',
  })
  .meta({ ref: 'CreateVideoRequest' })

export type CreateVideoRequest = z.infer<typeof CreateVideoRequestSchema>

export const DeleteObjectRequestSchema = z
  .object({
    objectId: z
      .string()
      .meta({
        description:
          'The object ID of the page or page element to delete. If after a delete operation a group contains only 1 or no page elements, the group is also deleted. If a placeholder is deleted on a layout, any empty inheriting placeholders are also deleted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deletes an object, either pages or page elements, from the presentation.' })
  .meta({ ref: 'DeleteObjectRequest' })

export type DeleteObjectRequest = z.infer<typeof DeleteObjectRequestSchema>

export const DeleteParagraphBulletsRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The optional table cell location if the text to be modified is in a table cell. If present, the object_id must refer to a table.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          'The object ID of the shape or table containing the text to delete bullets from.',
      })
      .exactOptional(),
    textRange: RangeSchema.meta({
      description: 'The range of text to delete bullets from, based on TextElement indexes.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Deletes bullets from all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  })
  .meta({ ref: 'DeleteParagraphBulletsRequest' })

export type DeleteParagraphBulletsRequest = z.infer<typeof DeleteParagraphBulletsRequestSchema>

export const DeleteTableColumnRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The reference table cell location from which a column will be deleted. The column this cell spans will be deleted. If this is a merged cell, multiple columns will be deleted. If no columns remain in the table after this deletion, the whole table is deleted.',
    }).exactOptional(),
    tableObjectId: z
      .string()
      .meta({ description: 'The table to delete columns from.' })
      .exactOptional(),
  })
  .meta({ description: 'Deletes a column from a table.' })
  .meta({ ref: 'DeleteTableColumnRequest' })

export type DeleteTableColumnRequest = z.infer<typeof DeleteTableColumnRequestSchema>

export const DeleteTableRowRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The reference table cell location from which a row will be deleted. The row this cell spans will be deleted. If this is a merged cell, multiple rows will be deleted. If no rows remain in the table after this deletion, the whole table is deleted.',
    }).exactOptional(),
    tableObjectId: z
      .string()
      .meta({ description: 'The table to delete rows from.' })
      .exactOptional(),
  })
  .meta({ description: 'Deletes a row from a table.' })
  .meta({ ref: 'DeleteTableRowRequest' })

export type DeleteTableRowRequest = z.infer<typeof DeleteTableRowRequestSchema>

export const DeleteTextRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The optional table cell location if the text is to be deleted from a table cell. If present, the object_id must refer to a table.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description: 'The object ID of the shape or table from which the text will be deleted.',
      })
      .exactOptional(),
    textRange: RangeSchema.meta({
      description:
        'The range of text to delete, based on TextElement indexes. There is always an implicit newline character at the end of a shape\'s or table cell\'s text that cannot be deleted. `Range.Type.ALL` will use the correct bounds, but care must be taken when specifying explicit bounds for range types `FROM_START_INDEX` and `FIXED_RANGE`. For example, if the text is "ABC", followed by an implicit newline, then the maximum value is 2 for `text_range.start_index` and 3 for `text_range.end_index`. Deleting text that crosses a paragraph boundary may result in changes to paragraph styles and lists as the two paragraphs are merged. Ranges that include only one code unit of a surrogate pair are expanded to include both code units.',
    }).exactOptional(),
  })
  .meta({ description: 'Deletes text from a shape or a table cell.' })
  .meta({ ref: 'DeleteTextRequest' })

export type DeleteTextRequest = z.infer<typeof DeleteTextRequestSchema>

export const DuplicateObjectRequestSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The ID of the object to duplicate.' })
      .exactOptional(),
    objectIds: z
      .record(z.string(), z.string())
      .meta({
        description:
          "The object being duplicated may contain other objects, for example when duplicating a slide or a group page element. This map defines how the IDs of duplicated objects are generated: the keys are the IDs of the original objects and its values are the IDs that will be assigned to the corresponding duplicate object. The ID of the source object's duplicate may be specified in this map as well, using the same value of the `object_id` field as a key and the newly desired ID as the value. All keys must correspond to existing IDs in the presentation. All values must be unique in the presentation and must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the new ID must not be less than 5 or greater than 50. If any IDs of source objects are omitted from the map, a new random ID will be assigned. If the map is empty or unset, all duplicate objects will receive a new random ID.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Duplicates a slide or page element. When duplicating a slide, the duplicate slide will be created immediately following the specified slide. When duplicating a page element, the duplicate will be placed on the same page at the same position as the original.',
  })
  .meta({ ref: 'DuplicateObjectRequest' })

export type DuplicateObjectRequest = z.infer<typeof DuplicateObjectRequestSchema>

export const GroupObjectsRequestSchema = z
  .object({
    childrenObjectIds: z
      .array(z.string())
      .meta({
        description:
          'The object IDs of the objects to group. Only page elements can be grouped. There should be at least two page elements on the same page that are not already in another group. Some page elements, such as videos, tables and placeholders cannot be grouped.',
      })
      .exactOptional(),
    groupObjectId: z
      .string()
      .meta({
        description:
          "A user-supplied object ID for the group to be created. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Groups objects to create an object group. For example, groups PageElements to create a Group on the same page as all the children.',
  })
  .meta({ ref: 'GroupObjectsRequest' })

export type GroupObjectsRequest = z.infer<typeof GroupObjectsRequestSchema>

export const InsertTableColumnsRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The reference table cell location from which columns will be inserted. A new column will be inserted to the left (or right) of the column where the reference cell is. If the reference cell is a merged cell, a new column will be inserted to the left (or right) of the merged cell.',
    }).exactOptional(),
    insertRight: z
      .boolean()
      .meta({
        description:
          'Whether to insert new columns to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
      })
      .exactOptional(),
    number: z
      .int32()
      .meta({ description: 'The number of columns to be inserted. Maximum 20 per request.' })
      .exactOptional(),
    tableObjectId: z
      .string()
      .meta({ description: 'The table to insert columns into.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Inserts columns into a table. Other columns in the table will be resized to fit the new column.',
  })
  .meta({ ref: 'InsertTableColumnsRequest' })

export type InsertTableColumnsRequest = z.infer<typeof InsertTableColumnsRequestSchema>

export const InsertTableRowsRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The reference table cell location from which rows will be inserted. A new row will be inserted above (or below) the row where the reference cell is. If the reference cell is a merged cell, a new row will be inserted above (or below) the merged cell.',
    }).exactOptional(),
    insertBelow: z
      .boolean()
      .meta({
        description:
          'Whether to insert new rows below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
      })
      .exactOptional(),
    number: z
      .int32()
      .meta({ description: 'The number of rows to be inserted. Maximum 20 per request.' })
      .exactOptional(),
    tableObjectId: z
      .string()
      .meta({ description: 'The table to insert rows into.' })
      .exactOptional(),
  })
  .meta({ description: 'Inserts rows into a table.' })
  .meta({ ref: 'InsertTableRowsRequest' })

export type InsertTableRowsRequest = z.infer<typeof InsertTableRowsRequestSchema>

export const InsertTextRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The optional table cell location if the text is to be inserted into a table cell. If present, the object_id must refer to a table.',
    }).exactOptional(),
    insertionIndex: z
      .int32()
      .meta({
        description:
          'The index where the text will be inserted, in Unicode code units, based on TextElement indexes. The index is zero-based and is computed from the start of the string. The index may be adjusted to prevent insertions inside Unicode grapheme clusters. In these cases, the text will be inserted immediately after the grapheme cluster.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the shape or table where the text will be inserted.' })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'The text to be inserted. Inserting a newline character will implicitly create a new ParagraphMarker at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text will be added to the TextRun that exists at the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Inserts text into a shape or a table cell.' })
  .meta({ ref: 'InsertTextRequest' })

export type InsertTextRequest = z.infer<typeof InsertTextRequestSchema>

export const TableRangeSchema = z
  .object({
    columnSpan: z
      .int32()
      .meta({ description: 'The column span of the table range.' })
      .exactOptional(),
    location: TableCellLocationSchema.meta({
      description: 'The starting location of the table range.',
    }).exactOptional(),
    rowSpan: z.int32().meta({ description: 'The row span of the table range.' }).exactOptional(),
  })
  .meta({
    description:
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with location = (0, 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  })
  .meta({ ref: 'TableRange' })

export type TableRange = z.infer<typeof TableRangeSchema>

export const MergeTableCellsRequestSchema = z
  .object({
    objectId: z.string().meta({ description: 'The object ID of the table.' }).exactOptional(),
    tableRange: TableRangeSchema.meta({
      description:
        'The table range specifying which cells of the table to merge. Any text in the cells being merged will be concatenated and stored in the upper-left ("head") cell of the range. If the range is non-rectangular (which can occur in some cases where the range covers cells that are already merged), a 400 bad request error is returned.',
    }).exactOptional(),
  })
  .meta({ description: 'Merges cells in a Table.' })
  .meta({ ref: 'MergeTableCellsRequest' })

export type MergeTableCellsRequest = z.infer<typeof MergeTableCellsRequestSchema>

export const RefreshSheetsChartRequestSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the chart to refresh.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Refreshes an embedded Google Sheets chart by replacing it with the latest version of the chart from Google Sheets. NOTE: Refreshing charts requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  })
  .meta({ ref: 'RefreshSheetsChartRequest' })

export type RefreshSheetsChartRequest = z.infer<typeof RefreshSheetsChartRequestSchema>

export const SubstringMatchCriteriaSchema = z
  .object({
    matchCase: z
      .boolean()
      .meta({
        description:
          'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The text to search for in the shape or table.' })
      .exactOptional(),
  })
  .meta({ description: 'A criteria that matches a specific string of text in a shape or table.' })
  .meta({ ref: 'SubstringMatchCriteria' })

export type SubstringMatchCriteria = z.infer<typeof SubstringMatchCriteriaSchema>

export const ReplaceAllShapesWithImageRequestSchema = z
  .object({
    containsText: SubstringMatchCriteriaSchema.meta({
      description:
        'If set, this request will replace all of the shapes that contain the given text.',
    }).exactOptional(),
    imageReplaceMethod: z
      .enum(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_INSIDE', 'CENTER_CROP'])
      .meta({
        description:
          'The image replace method. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence. If you do not specify a value for `image_replace_method`, but specify a value for `replace_method`, then the specified `replace_method` value is used. If you do not specify either, then CENTER_INSIDE is used.',
      })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({
        description:
          'The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length. The URL itself is saved with the image, and exposed via the Image.source_url field.',
      })
      .exactOptional(),
    pageObjectIds: z
      .array(z.string())
      .meta({
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
      })
      .exactOptional(),
    replaceMethod: z
      .enum(['CENTER_INSIDE', 'CENTER_CROP'])
      .meta({
        description:
          'The replace method. *Deprecated*: use `image_replace_method` instead. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Replaces all shapes that match the given criteria with the provided image. The images replacing the shapes are rectangular after being inserted into the presentation and do not take on the forms of the shapes.',
  })
  .meta({ ref: 'ReplaceAllShapesWithImageRequest' })

export type ReplaceAllShapesWithImageRequest = z.infer<
  typeof ReplaceAllShapesWithImageRequestSchema
>

export const ReplaceAllShapesWithSheetsChartRequestSchema = z
  .object({
    chartId: z
      .int32()
      .meta({ description: 'The ID of the specific chart in the Google Sheets spreadsheet.' })
      .exactOptional(),
    containsText: SubstringMatchCriteriaSchema.meta({
      description:
        'The criteria that the shapes must match in order to be replaced. The request will replace all of the shapes that contain the given text.',
    }).exactOptional(),
    linkingMode: z
      .enum(['NOT_LINKED_IMAGE', 'LINKED'])
      .meta({
        description:
          'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
      })
      .exactOptional(),
    pageObjectIds: z
      .array(z.string())
      .meta({
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
      })
      .exactOptional(),
    spreadsheetId: z
      .string()
      .meta({ description: 'The ID of the Google Sheets spreadsheet that contains the chart.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Replaces all shapes that match the given criteria with the provided Google Sheets chart. The chart will be scaled and centered to fit within the bounds of the original shape. NOTE: Replacing shapes with a chart requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  })
  .meta({ ref: 'ReplaceAllShapesWithSheetsChartRequest' })

export type ReplaceAllShapesWithSheetsChartRequest = z.infer<
  typeof ReplaceAllShapesWithSheetsChartRequestSchema
>

export const ReplaceAllTextRequestSchema = z
  .object({
    containsText: SubstringMatchCriteriaSchema.meta({
      description: 'Finds text in a shape matching this substring.',
    }).exactOptional(),
    pageObjectIds: z
      .array(z.string())
      .meta({
        description:
          "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes master, or if a page with that object ID doesn't exist in the presentation.",
      })
      .exactOptional(),
    replaceText: z
      .string()
      .meta({ description: 'The text that will replace the matched text.' })
      .exactOptional(),
  })
  .meta({ description: 'Replaces all instances of text matching a criteria with replace text.' })
  .meta({ ref: 'ReplaceAllTextRequest' })

export type ReplaceAllTextRequest = z.infer<typeof ReplaceAllTextRequestSchema>

export const ReplaceImageRequestSchema = z
  .object({
    imageObjectId: z
      .string()
      .meta({
        description:
          'The ID of the existing image that will be replaced. The ID can be retrieved from the response of a get request.',
      })
      .exactOptional(),
    imageReplaceMethod: z
      .enum(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_INSIDE', 'CENTER_CROP'])
      .meta({ description: 'The replacement method.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URL can't surpass 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image.',
  })
  .meta({ ref: 'ReplaceImageRequest' })

export type ReplaceImageRequest = z.infer<typeof ReplaceImageRequestSchema>

export const RerouteLineRequestSchema = z
  .object({
    objectId: z
      .string()
      .meta({
        description:
          'The object ID of the line to reroute. Only a line with a category indicating it is a "connector" can be rerouted. The start and end connections of the line must be on different page elements.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
  })
  .meta({ ref: 'RerouteLineRequest' })

export type RerouteLineRequest = z.infer<typeof RerouteLineRequestSchema>

export const UngroupObjectsRequestSchema = z
  .object({
    objectIds: z
      .array(z.string())
      .meta({
        description:
          'The object IDs of the objects to ungroup. Only groups that are not inside other groups can be ungrouped. All the groups should be on the same page. The group itself is deleted. The visual sizes and positions of all the children are preserved.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Ungroups objects, such as groups.' })
  .meta({ ref: 'UngroupObjectsRequest' })

export type UngroupObjectsRequest = z.infer<typeof UngroupObjectsRequestSchema>

export const UnmergeTableCellsRequestSchema = z
  .object({
    objectId: z.string().meta({ description: 'The object ID of the table.' }).exactOptional(),
    tableRange: TableRangeSchema.meta({
      description:
        'The table range specifying which cells of the table to unmerge. All merged cells in this range will be unmerged, and cells that are already unmerged will not be affected. If the range has no merged cells, the request will do nothing. If there is text in any of the merged cells, the text will remain in the upper-left ("head") cell of the resulting block of unmerged cells.',
    }).exactOptional(),
  })
  .meta({ description: 'Unmerges cells in a Table.' })
  .meta({ ref: 'UnmergeTableCellsRequest' })

export type UnmergeTableCellsRequest = z.infer<typeof UnmergeTableCellsRequestSchema>

export const CropPropertiesSchema = z
  .object({
    angle: z
      .float32()
      .meta({
        description:
          'The rotation angle of the crop window around its center, in radians. Rotation angle is applied after the offset.',
      })
      .exactOptional(),
    bottomOffset: z
      .float32()
      .meta({
        description:
          "The offset specifies the bottom edge of the crop rectangle that is located above the original bounding rectangle bottom edge, relative to the object's original height.",
      })
      .exactOptional(),
    leftOffset: z
      .float32()
      .meta({
        description:
          "The offset specifies the left edge of the crop rectangle that is located to the right of the original bounding rectangle left edge, relative to the object's original width.",
      })
      .exactOptional(),
    rightOffset: z
      .float32()
      .meta({
        description:
          "The offset specifies the right edge of the crop rectangle that is located to the left of the original bounding rectangle right edge, relative to the object's original width.",
      })
      .exactOptional(),
    topOffset: z
      .float32()
      .meta({
        description:
          "The offset specifies the top edge of the crop rectangle that is located below the original bounding rectangle top edge, relative to the object's original height.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The crop properties of an object enclosed in a container. For example, an Image. The crop properties is represented by the offsets of four edges which define a crop rectangle. The offsets are measured in percentage from the corresponding edges of the object's original bounding rectangle towards inside, relative to the object's original dimensions. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the object's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the object's original bounding rectangle. - If the left edge of the crop rectangle is on the right side of its right edge, the object will be flipped horizontally. - If the top edge of the crop rectangle is below its bottom edge, the object will be flipped vertically. - If all offsets and rotation angle is 0, the object is not cropped. After cropping, the content in the crop rectangle will be stretched to fit its container.",
  })
  .meta({ ref: 'CropProperties' })

export type CropProperties = z.infer<typeof CropPropertiesSchema>

export const SolidFillSchema = z
  .object({
    alpha: z
      .float32()
      .meta({
        description:
          'The fraction of this `color` that should be applied to the pixel. That is, the final pixel color is defined by the equation: pixel color = alpha * (color) + (1.0 - alpha) * (background color) This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color.',
      })
      .exactOptional(),
    color: OpaqueColorSchema.meta({
      description: 'The color value of the solid fill.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A solid color fill. The page or page element is filled entirely with the specified color value. If any field is unset, its value may be inherited from a parent placeholder if it exists.',
  })
  .meta({ ref: 'SolidFill' })

export type SolidFill = z.infer<typeof SolidFillSchema>

export const OutlineFillSchema = z
  .object({ solidFill: SolidFillSchema.meta({ description: 'Solid color fill.' }).exactOptional() })
  .meta({ description: 'The fill of the outline.' })
  .meta({ ref: 'OutlineFill' })

export type OutlineFill = z.infer<typeof OutlineFillSchema>

export const OutlineSchema = z
  .object({
    dashStyle: z
      .enum([
        'DASH_STYLE_UNSPECIFIED',
        'SOLID',
        'DOT',
        'DASH',
        'DASH_DOT',
        'LONG_DASH',
        'LONG_DASH_DOT',
      ])
      .meta({ description: 'The dash style of the outline.' })
      .exactOptional(),
    outlineFill: OutlineFillSchema.meta({
      description: 'The fill of the outline.',
    }).exactOptional(),
    propertyState: z
      .enum(['RENDERED', 'NOT_RENDERED', 'INHERIT'])
      .meta({
        description:
          'The outline property state. Updating the outline on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no outline on a page element, set this field to `NOT_RENDERED`. In this case, any other outline fields set in the same request will be ignored.',
      })
      .exactOptional(),
    weight: DimensionSchema.meta({ description: 'The thickness of the outline.' }).exactOptional(),
  })
  .meta({
    description:
      'The outline of a PageElement. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  })
  .meta({ ref: 'Outline' })

export type Outline = z.infer<typeof OutlineSchema>

export const ColorStopSchema = z
  .object({
    alpha: z
      .float32()
      .meta({
        description:
          'The alpha value of this color in the gradient band. Defaults to 1.0, fully opaque.',
      })
      .exactOptional(),
    color: OpaqueColorSchema.meta({
      description: 'The color of the gradient stop.',
    }).exactOptional(),
    position: z
      .float32()
      .meta({
        description:
          'The relative position of the color stop in the gradient band measured in percentage. The value should be in the interval [0.0, 1.0].',
      })
      .exactOptional(),
  })
  .meta({ description: 'A color and position in a gradient band.' })
  .meta({ ref: 'ColorStop' })

export type ColorStop = z.infer<typeof ColorStopSchema>

export const RecolorSchema = z
  .object({
    name: z
      .enum([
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
      ])
      .meta({
        description:
          "The name of the recolor effect. The name is determined from the `recolor_stops` by matching the gradient against the colors in the page's current color scheme. This property is read-only.",
      })
      .exactOptional(),
    recolorStops: z
      .array(ColorStopSchema)
      .meta({
        description:
          'The recolor effect is represented by a gradient, which is a list of color stops. The colors in the gradient will replace the corresponding colors at the same position in the color palette and apply to the image. This property is read-only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A recolor effect applied on an image.' })
  .meta({ ref: 'Recolor' })

export type Recolor = z.infer<typeof RecolorSchema>

export const ShadowSchema = z
  .object({
    alignment: z
      .enum([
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
      ])
      .meta({
        description:
          'The alignment point of the shadow, that sets the origin for translate, scale and skew of the shadow. This property is read-only.',
      })
      .exactOptional(),
    alpha: z
      .float32()
      .meta({ description: "The alpha of the shadow's color, from 0.0 to 1.0." })
      .exactOptional(),
    blurRadius: DimensionSchema.meta({
      description:
        'The radius of the shadow blur. The larger the radius, the more diffuse the shadow becomes.',
    }).exactOptional(),
    color: OpaqueColorSchema.meta({ description: 'The shadow color value.' }).exactOptional(),
    propertyState: z
      .enum(['RENDERED', 'NOT_RENDERED', 'INHERIT'])
      .meta({
        description:
          'The shadow property state. Updating the shadow on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no shadow on a page element, set this field to `NOT_RENDERED`. In this case, any other shadow fields set in the same request will be ignored.',
      })
      .exactOptional(),
    rotateWithShape: z
      .boolean()
      .meta({
        description: 'Whether the shadow should rotate with the shape. This property is read-only.',
      })
      .exactOptional(),
    transform: AffineTransformSchema.meta({
      description:
        'Transform that encodes the translate, scale, and skew of the shadow, relative to the alignment position.',
    }).exactOptional(),
    type: z
      .enum(['SHADOW_TYPE_UNSPECIFIED', 'OUTER'])
      .meta({ description: 'The type of the shadow. This property is read-only.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The shadow properties of a page element. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  })
  .meta({ ref: 'Shadow' })

export type Shadow = z.infer<typeof ShadowSchema>

export const ImagePropertiesSchema = z
  .object({
    brightness: z
      .float32()
      .meta({
        description:
          'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
      })
      .exactOptional(),
    contrast: z
      .float32()
      .meta({
        description:
          'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
      })
      .exactOptional(),
    cropProperties: CropPropertiesSchema.meta({
      description:
        'The crop properties of the image. If not set, the image is not cropped. This property is read-only.',
    }).exactOptional(),
    link: LinkSchema.meta({
      description: 'The hyperlink destination of the image. If unset, there is no link.',
    }).exactOptional(),
    outline: OutlineSchema.meta({
      description: 'The outline of the image. If not set, the image has no outline.',
    }).exactOptional(),
    recolor: RecolorSchema.meta({
      description:
        'The recolor effect of the image. If not set, the image is not recolored. This property is read-only.',
    }).exactOptional(),
    shadow: ShadowSchema.meta({
      description:
        'The shadow of the image. If not set, the image has no shadow. This property is read-only.',
    }).exactOptional(),
    transparency: z
      .float32()
      .meta({
        description:
          'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means completely transparent. This property is read-only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties of the Image.' })
  .meta({ ref: 'ImageProperties' })

export type ImageProperties = z.infer<typeof ImagePropertiesSchema>

export const UpdateImagePropertiesRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `imageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the image outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    imageProperties: ImagePropertiesSchema.meta({
      description: 'The image properties to update.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the image the updates are applied to.' })
      .exactOptional(),
  })
  .meta({ description: 'Update the properties of an Image.' })
  .meta({ ref: 'UpdateImagePropertiesRequest' })

export type UpdateImagePropertiesRequest = z.infer<typeof UpdateImagePropertiesRequestSchema>

export const UpdateLineCategoryRequestSchema = z
  .object({
    lineCategory: z
      .enum(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED'])
      .meta({
        description:
          "The line category to update to. The exact line type is determined based on the category to update to and how it's routed to connect to other page elements.",
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          'The object ID of the line the update is applied to. Only a line with a category indicating it is a "connector" can be updated. The line may be rerouted after updating its category.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Updates the category of a line.' })
  .meta({ ref: 'UpdateLineCategoryRequest' })

export type UpdateLineCategoryRequest = z.infer<typeof UpdateLineCategoryRequestSchema>

export const LineConnectionSchema = z
  .object({
    connectedObjectId: z
      .string()
      .meta({
        description:
          'The object ID of the connected page element. Some page elements, such as groups, tables, and lines do not have connection sites and therefore cannot be connected to a connector line.',
      })
      .exactOptional(),
    connectionSiteIndex: z
      .int32()
      .meta({
        description:
          'The index of the connection site on the connected page element. In most cases, it corresponds to the predefined connection site index from the ECMA-376 standard. More information on those connection sites can be found in the description of the "cnx" attribute in section 20.1.9.9 and Annex H. "Predefined DrawingML Shape and Text Geometries" of "Office Open XML File Formats-Fundamentals and Markup Language Reference", part 1 of [ECMA-376 5th edition] (http://www.ecma-international.org/publications/standards/Ecma-376.htm). The position of each connection site can also be viewed from Slides editor.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties for one end of a Line connection.' })
  .meta({ ref: 'LineConnection' })

export type LineConnection = z.infer<typeof LineConnectionSchema>

export const LineFillSchema = z
  .object({ solidFill: SolidFillSchema.meta({ description: 'Solid color fill.' }).exactOptional() })
  .meta({ description: 'The fill of the line.' })
  .meta({ ref: 'LineFill' })

export type LineFill = z.infer<typeof LineFillSchema>

export const LinePropertiesSchema = z
  .object({
    dashStyle: z
      .enum([
        'DASH_STYLE_UNSPECIFIED',
        'SOLID',
        'DOT',
        'DASH',
        'DASH_DOT',
        'LONG_DASH',
        'LONG_DASH_DOT',
      ])
      .meta({ description: 'The dash style of the line.' })
      .exactOptional(),
    endArrow: z
      .enum([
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
      ])
      .meta({ description: 'The style of the arrow at the end of the line.' })
      .exactOptional(),
    endConnection: LineConnectionSchema.meta({
      description:
        'The connection at the end of the line. If unset, there is no connection. Only lines with a Type indicating it is a "connector" can have an `end_connection`.',
    }).exactOptional(),
    lineFill: LineFillSchema.meta({
      description:
        'The fill of the line. The default line fill matches the defaults for new lines created in the Slides editor.',
    }).exactOptional(),
    link: LinkSchema.meta({
      description: 'The hyperlink destination of the line. If unset, there is no link.',
    }).exactOptional(),
    startArrow: z
      .enum([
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
      ])
      .meta({ description: 'The style of the arrow at the beginning of the line.' })
      .exactOptional(),
    startConnection: LineConnectionSchema.meta({
      description:
        'The connection at the beginning of the line. If unset, there is no connection. Only lines with a Type indicating it is a "connector" can have a `start_connection`.',
    }).exactOptional(),
    weight: DimensionSchema.meta({ description: 'The thickness of the line.' }).exactOptional(),
  })
  .meta({
    description:
      'The properties of the Line. When unset, these fields default to values that match the appearance of new lines created in the Slides editor.',
  })
  .meta({ ref: 'LineProperties' })

export type LineProperties = z.infer<typeof LinePropertiesSchema>

export const UpdateLinePropertiesRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `lineProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the line solid fill color, set `fields` to `"lineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    lineProperties: LinePropertiesSchema.meta({
      description: 'The line properties to update.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the line the update is applied to.' })
      .exactOptional(),
  })
  .meta({ description: 'Updates the properties of a Line.' })
  .meta({ ref: 'UpdateLinePropertiesRequest' })

export type UpdateLinePropertiesRequest = z.infer<typeof UpdateLinePropertiesRequestSchema>

export const UpdatePageElementAltTextRequestSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'The updated alt text description of the page element. If unset the existing value will be maintained. The description is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the page element the updates are applied to.' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The updated alt text title of the page element. If unset the existing value will be maintained. The title is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Updates the alt text title and/or description of a page element.' })
  .meta({ ref: 'UpdatePageElementAltTextRequest' })

export type UpdatePageElementAltTextRequest = z.infer<typeof UpdatePageElementAltTextRequestSchema>

export const UpdatePageElementTransformRequestSchema = z
  .object({
    applyMode: z
      .enum(['APPLY_MODE_UNSPECIFIED', 'RELATIVE', 'ABSOLUTE'])
      .meta({ description: 'The apply mode of the transform update.' })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the page element to update.' })
      .exactOptional(),
    transform: AffineTransformSchema.meta({
      description: 'The input transform matrix used to update the page element.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Updates the transform of a page element. Updating the transform of a group will change the absolute transform of the page elements in that group, which can change their visual appearance. See the documentation for PageElement.transform for more details.',
  })
  .meta({ ref: 'UpdatePageElementTransformRequest' })

export type UpdatePageElementTransformRequest = z.infer<
  typeof UpdatePageElementTransformRequestSchema
>

export const UpdatePageElementsZOrderRequestSchema = z
  .object({
    operation: z
      .enum([
        'Z_ORDER_OPERATION_UNSPECIFIED',
        'BRING_TO_FRONT',
        'BRING_FORWARD',
        'SEND_BACKWARD',
        'SEND_TO_BACK',
      ])
      .meta({
        description:
          'The Z-order operation to apply on the page elements. When applying the operation on multiple page elements, the relative Z-orders within these page elements before the operation is maintained.',
      })
      .exactOptional(),
    pageElementObjectIds: z
      .array(z.string())
      .meta({
        description:
          'The object IDs of the page elements to update. All the page elements must be on the same page and must not be grouped.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Updates the Z-order of page elements. Z-order is an ordering of the elements on the page from back to front. The page element in the front may cover the elements that are behind it.',
  })
  .meta({ ref: 'UpdatePageElementsZOrderRequest' })

export type UpdatePageElementsZOrderRequest = z.infer<typeof UpdatePageElementsZOrderRequestSchema>

export const ThemeColorPairSchema = z
  .object({
    color: RgbColorSchema.meta({
      description: 'The concrete color corresponding to the theme color type above.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of the theme color.' })
      .exactOptional(),
  })
  .meta({ description: 'A pair mapping a theme color type to the concrete color it represents.' })
  .meta({ ref: 'ThemeColorPair' })

export type ThemeColorPair = z.infer<typeof ThemeColorPairSchema>

export const ColorSchemeSchema = z
  .object({
    colors: z
      .array(ThemeColorPairSchema)
      .meta({ description: 'The ThemeColorType and corresponding concrete color pairs.' })
      .exactOptional(),
  })
  .meta({ description: 'The palette of predefined colors for a page.' })
  .meta({ ref: 'ColorScheme' })

export type ColorScheme = z.infer<typeof ColorSchemeSchema>

export const StretchedPictureFillSchema = z
  .object({
    contentUrl: z
      .string()
      .meta({
        description:
          "Reading the content_url: An URL to a picture with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the picture as the original requester. Access to the picture may be lost if the presentation's sharing settings change. Writing the content_url: The picture is fetched once at insertion time and a copy is stored for display inside the presentation. Pictures must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length.",
      })
      .exactOptional(),
    size: SizeSchema.meta({
      description: 'The original size of the picture fill. This field is read-only.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The stretched picture fill. The page or page element is filled entirely with the specified picture. The picture is stretched to fit its container.',
  })
  .meta({ ref: 'StretchedPictureFill' })

export type StretchedPictureFill = z.infer<typeof StretchedPictureFillSchema>

export const PageBackgroundFillSchema = z
  .object({
    propertyState: z
      .enum(['RENDERED', 'NOT_RENDERED', 'INHERIT'])
      .meta({
        description:
          'The background fill property state. Updating the fill on a page will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a page, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
      })
      .exactOptional(),
    solidFill: SolidFillSchema.meta({ description: 'Solid color fill.' }).exactOptional(),
    stretchedPictureFill: StretchedPictureFillSchema.meta({
      description: 'Stretched picture fill.',
    }).exactOptional(),
  })
  .meta({ description: 'The page background fill.' })
  .meta({ ref: 'PageBackgroundFill' })

export type PageBackgroundFill = z.infer<typeof PageBackgroundFillSchema>

export const PagePropertiesSchema = z
  .object({
    colorScheme: ColorSchemeSchema.meta({
      description:
        'The color scheme of the page. If unset, the color scheme is inherited from a parent page. If the page has no parent, the color scheme uses a default Slides color scheme, matching the defaults in the Slides editor. Only the concrete colors of the first 12 ThemeColorTypes are editable. In addition, only the color scheme on `Master` pages can be updated. To update the field, a color scheme containing mappings from all the first 12 ThemeColorTypes to their concrete colors must be provided. Colors for the remaining ThemeColorTypes will be ignored.',
    }).exactOptional(),
    pageBackgroundFill: PageBackgroundFillSchema.meta({
      description:
        'The background fill of the page. If unset, the background fill is inherited from a parent page if it exists. If the page has no parent, then the background fill defaults to the corresponding fill in the Slides editor.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The properties of the Page. The page will inherit properties from the parent page. Depending on the page type the hierarchy is defined in either SlideProperties or LayoutProperties.',
  })
  .meta({ ref: 'PageProperties' })

export type PageProperties = z.infer<typeof PagePropertiesSchema>

export const UpdatePagePropertiesRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `pageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the page background solid fill color, set `fields` to `"pageBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the page the update is applied to.' })
      .exactOptional(),
    pageProperties: PagePropertiesSchema.meta({
      description: 'The page properties to update.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the properties of a Page.' })
  .meta({ ref: 'UpdatePagePropertiesRequest' })

export type UpdatePagePropertiesRequest = z.infer<typeof UpdatePagePropertiesRequestSchema>

export const ParagraphStyleSchema = z
  .object({
    alignment: z
      .enum(['ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END', 'JUSTIFIED'])
      .meta({ description: 'The text alignment for this paragraph.' })
      .exactOptional(),
    direction: z
      .enum(['TEXT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT'])
      .meta({
        description:
          'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since text direction is not inherited.',
      })
      .exactOptional(),
    indentEnd: DimensionSchema.meta({
      description:
        'The amount indentation for the paragraph on the side that corresponds to the end of the text, based on the current text direction. If unset, the value is inherited from the parent.',
    }).exactOptional(),
    indentFirstLine: DimensionSchema.meta({
      description:
        'The amount of indentation for the start of the first line of the paragraph. If unset, the value is inherited from the parent.',
    }).exactOptional(),
    indentStart: DimensionSchema.meta({
      description:
        'The amount indentation for the paragraph on the side that corresponds to the start of the text, based on the current text direction. If unset, the value is inherited from the parent.',
    }).exactOptional(),
    lineSpacing: z
      .float32()
      .meta({
        description:
          'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
      })
      .exactOptional(),
    spaceAbove: DimensionSchema.meta({
      description:
        'The amount of extra space above the paragraph. If unset, the value is inherited from the parent.',
    }).exactOptional(),
    spaceBelow: DimensionSchema.meta({
      description:
        'The amount of extra space below the paragraph. If unset, the value is inherited from the parent.',
    }).exactOptional(),
    spacingMode: z
      .enum(['SPACING_MODE_UNSPECIFIED', 'NEVER_COLLAPSE', 'COLLAPSE_LISTS'])
      .meta({ description: 'The spacing mode for the paragraph.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Styles that apply to a whole paragraph. If this text is contained in a shape with a parent placeholder, then these paragraph styles may be inherited from the parent. Which paragraph styles are inherited depend on the nesting level of lists: * A paragraph not in a list will inherit its paragraph style from the paragraph at the 0 nesting level of the list inside the parent placeholder. * A paragraph in a list will inherit its paragraph style from the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited paragraph styles are represented as unset fields in this message.',
  })
  .meta({ ref: 'ParagraphStyle' })

export type ParagraphStyle = z.infer<typeof ParagraphStyleSchema>

export const UpdateParagraphStyleRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The location of the cell in the table containing the paragraph(s) to style. If `object_id` refers to a table, `cell_location` must have a value. Otherwise, it must not.',
    }).exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph alignment, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the shape or table with the text to be styled.' })
      .exactOptional(),
    style: ParagraphStyleSchema.meta({ description: "The paragraph's style." }).exactOptional(),
    textRange: RangeSchema.meta({
      description: 'The range of text containing the paragraph(s) to style.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Updates the styling for all of the paragraphs within a Shape or Table that overlap with the given text index range.',
  })
  .meta({ ref: 'UpdateParagraphStyleRequest' })

export type UpdateParagraphStyleRequest = z.infer<typeof UpdateParagraphStyleRequestSchema>

export const ShapeBackgroundFillSchema = z
  .object({
    propertyState: z
      .enum(['RENDERED', 'NOT_RENDERED', 'INHERIT'])
      .meta({
        description:
          'The background fill property state. Updating the fill on a shape will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a shape, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
      })
      .exactOptional(),
    solidFill: SolidFillSchema.meta({ description: 'Solid color fill.' }).exactOptional(),
  })
  .meta({ description: 'The shape background fill.' })
  .meta({ ref: 'ShapeBackgroundFill' })

export type ShapeBackgroundFill = z.infer<typeof ShapeBackgroundFillSchema>

export const ShapePropertiesSchema = z
  .object({
    autofit: AutofitSchema.meta({
      description:
        'The autofit properties of the shape. This property is only set for shapes that allow text.',
    }).exactOptional(),
    contentAlignment: z
      .enum([
        'CONTENT_ALIGNMENT_UNSPECIFIED',
        'CONTENT_ALIGNMENT_UNSUPPORTED',
        'TOP',
        'MIDDLE',
        'BOTTOM',
      ])
      .meta({
        description:
          'The alignment of the content in the shape. If unspecified, the alignment is inherited from a parent placeholder if it exists. If the shape has no parent, the default alignment matches the alignment for new shapes created in the Slides editor.',
      })
      .exactOptional(),
    link: LinkSchema.meta({
      description:
        'The hyperlink destination of the shape. If unset, there is no link. Links are not inherited from parent placeholders.',
    }).exactOptional(),
    outline: OutlineSchema.meta({
      description:
        'The outline of the shape. If unset, the outline is inherited from a parent placeholder if it exists. If the shape has no parent, then the default outline depends on the shape type, matching the defaults for new shapes created in the Slides editor.',
    }).exactOptional(),
    shadow: ShadowSchema.meta({
      description:
        'The shadow properties of the shape. If unset, the shadow is inherited from a parent placeholder if it exists. If the shape has no parent, then the default shadow matches the defaults for new shapes created in the Slides editor. This property is read-only.',
    }).exactOptional(),
    shapeBackgroundFill: ShapeBackgroundFillSchema.meta({
      description:
        'The background fill of the shape. If unset, the background fill is inherited from a parent placeholder if it exists. If the shape has no parent, then the default background fill depends on the shape type, matching the defaults for new shapes created in the Slides editor.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The properties of a Shape. If the shape is a placeholder shape as determined by the placeholder field, then these properties may be inherited from a parent placeholder shape. Determining the rendered value of the property depends on the corresponding property_state field value. Any text autofit settings on the shape are automatically deactivated by requests that can impact how text fits in the shape.',
  })
  .meta({ ref: 'ShapeProperties' })

export type ShapeProperties = z.infer<typeof ShapePropertiesSchema>

export const UpdateShapePropertiesRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `shapeProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the shape background solid fill color, set `fields` to `"shapeBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the shape the updates are applied to.' })
      .exactOptional(),
    shapeProperties: ShapePropertiesSchema.meta({
      description: 'The shape properties to update.',
    }).exactOptional(),
  })
  .meta({ description: 'Update the properties of a Shape.' })
  .meta({ ref: 'UpdateShapePropertiesRequest' })

export type UpdateShapePropertiesRequest = z.infer<typeof UpdateShapePropertiesRequestSchema>

export const LayoutPropertiesSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the layout.' })
      .exactOptional(),
    masterObjectId: z
      .string()
      .meta({ description: 'The object ID of the master that this layout is based on.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the layout.' }).exactOptional(),
  })
  .meta({
    description: 'The properties of Page are only relevant for pages with page_type LAYOUT.',
  })
  .meta({ ref: 'LayoutProperties' })

export type LayoutProperties = z.infer<typeof LayoutPropertiesSchema>

export const MasterPropertiesSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the master.' })
      .exactOptional(),
  })
  .meta({
    description: 'The properties of Page that are only relevant for pages with page_type MASTER.',
  })
  .meta({ ref: 'MasterProperties' })

export type MasterProperties = z.infer<typeof MasterPropertiesSchema>

export const NotesPropertiesSchema = z
  .object({
    speakerNotesObjectId: z
      .string()
      .meta({
        description:
          'The object ID of the shape on this notes page that contains the speaker notes for the corresponding slide. The actual shape may not always exist on the notes page. Inserting text using this object ID will automatically create the shape. In this case, the actual shape may have different object ID. The `GetPresentation` or `GetPage` action will always return the latest object ID.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The properties of Page that are only relevant for pages with page_type NOTES.',
  })
  .meta({ ref: 'NotesProperties' })

export type NotesProperties = z.infer<typeof NotesPropertiesSchema>

export const ImageSchema = z
  .object({
    contentUrl: z
      .string()
      .meta({
        description:
          "An URL to an image with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
      })
      .exactOptional(),
    imageProperties: ImagePropertiesSchema.meta({
      description: 'The properties of the image.',
    }).exactOptional(),
    placeholder: PlaceholderSchema.meta({
      description:
        'Placeholders are page elements that inherit from corresponding placeholders on layouts and masters. If set, the image is a placeholder image and any inherited properties can be resolved by looking at the parent placeholder identified by the Placeholder.parent_object_id field.',
    }).exactOptional(),
    sourceUrl: z
      .string()
      .meta({
        description:
          'The source URL is the URL used to insert the image. The source URL can be empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A PageElement kind representing an image.' })
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const LineSchema = z
  .object({
    lineCategory: z
      .enum(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED'])
      .meta({
        description:
          'The category of the line. It matches the `category` specified in CreateLineRequest, and can be updated with UpdateLineCategoryRequest.',
      })
      .exactOptional(),
    lineProperties: LinePropertiesSchema.meta({
      description: 'The properties of the line.',
    }).exactOptional(),
    lineType: z
      .enum([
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
      ])
      .meta({ description: 'The type of the line.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A PageElement kind representing a non-connector line, straight connector, curved connector, or bent connector.',
  })
  .meta({ ref: 'Line' })

export type Line = z.infer<typeof LineSchema>

export const NestingLevelSchema = z
  .object({
    bulletStyle: TextStyleSchema.meta({
      description: 'The style of a bullet at this level of nesting.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  })
  .meta({ ref: 'NestingLevel' })

export type NestingLevel = z.infer<typeof NestingLevelSchema>

export const ListSchema = z
  .object({
    listId: z.string().meta({ description: 'The ID of the list.' }).exactOptional(),
    nestingLevel: z
      .record(z.string(), NestingLevelSchema)
      .meta({
        description:
          'A map of nesting levels to the properties of bullets at the associated level. A list has at most nine levels of nesting, so the possible values for the keys of this map are 0 through 8, inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A List describes the look and feel of bullets belonging to paragraphs associated with a list. A paragraph that is part of a list has an implicit reference to that list's ID.",
  })
  .meta({ ref: 'List' })

export type List = z.infer<typeof ListSchema>

export const BulletSchema = z
  .object({
    bulletStyle: TextStyleSchema.meta({
      description: 'The paragraph specific text style applied to this bullet.',
    }).exactOptional(),
    glyph: z
      .string()
      .meta({ description: 'The rendered bullet glyph for this paragraph.' })
      .exactOptional(),
    listId: z
      .string()
      .meta({ description: 'The ID of the list this paragraph belongs to.' })
      .exactOptional(),
    nestingLevel: z
      .int32()
      .meta({ description: 'The nesting level of this paragraph in the list.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the bullet of a paragraph.' })
  .meta({ ref: 'Bullet' })

export type Bullet = z.infer<typeof BulletSchema>

export const ParagraphMarkerSchema = z
  .object({
    bullet: BulletSchema.meta({
      description:
        'The bullet for this paragraph. If not present, the paragraph does not belong to a list.',
    }).exactOptional(),
    style: ParagraphStyleSchema.meta({ description: "The paragraph's style" }).exactOptional(),
  })
  .meta({ description: 'A TextElement kind that represents the beginning of a new paragraph.' })
  .meta({ ref: 'ParagraphMarker' })

export type ParagraphMarker = z.infer<typeof ParagraphMarkerSchema>

export const TextRunSchema = z
  .object({
    content: z.string().meta({ description: 'The text of this run.' }).exactOptional(),
    style: TextStyleSchema.meta({
      description: 'The styling applied to this run.',
    }).exactOptional(),
  })
  .meta({
    description: 'A TextElement kind that represents a run of text that all has the same styling.',
  })
  .meta({ ref: 'TextRun' })

export type TextRun = z.infer<typeof TextRunSchema>

export const TextElementSchema = z
  .object({
    autoText: AutoTextSchema.meta({
      description:
        'A TextElement representing a spot in the text that is dynamically replaced with content that can change over time.',
    }).exactOptional(),
    endIndex: z
      .int32()
      .meta({
        description:
          'The zero-based end index of this text element, exclusive, in Unicode code units.',
      })
      .exactOptional(),
    paragraphMarker: ParagraphMarkerSchema.meta({
      description:
        "A marker representing the beginning of a new paragraph. The `start_index` and `end_index` of this TextElement represent the range of the paragraph. Other TextElements with an index range contained inside this paragraph's range are considered to be part of this paragraph. The range of indices of two separate paragraphs will never overlap.",
    }).exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description: 'The zero-based start index of this text element, in Unicode code units.',
      })
      .exactOptional(),
    textRun: TextRunSchema.meta({
      description:
        'A TextElement representing a run of text where all of the characters in the run have the same TextStyle. The `start_index` and `end_index` of TextRuns will always be fully contained in the index range of a single `paragraph_marker` TextElement. In other words, a TextRun will never span multiple paragraphs.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A TextElement describes the content of a range of indices in the text content of a Shape or TableCell.',
  })
  .meta({ ref: 'TextElement' })

export type TextElement = z.infer<typeof TextElementSchema>

export const TextContentSchema = z
  .object({
    lists: z
      .record(z.string(), ListSchema)
      .meta({ description: 'The bulleted lists contained in this text, keyed by list ID.' })
      .exactOptional(),
    textElements: z
      .array(TextElementSchema)
      .meta({
        description:
          'The text contents broken down into its component parts, including styling information. This property is read-only.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The general text content. The text must reside in a compatible shape (e.g. text box or rectangle) or a table cell in a page.',
  })
  .meta({ ref: 'TextContent' })

export type TextContent = z.infer<typeof TextContentSchema>

export const ShapeSchema = z
  .object({
    placeholder: PlaceholderSchema.meta({
      description:
        'Placeholders are page elements that inherit from corresponding placeholders on layouts and masters. If set, the shape is a placeholder shape and any inherited properties can be resolved by looking at the parent placeholder identified by the Placeholder.parent_object_id field.',
    }).exactOptional(),
    shapeProperties: ShapePropertiesSchema.meta({
      description: 'The properties of the shape.',
    }).exactOptional(),
    shapeType: z
      .enum([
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
      ])
      .meta({ description: 'The type of the shape.' })
      .exactOptional(),
    text: TextContentSchema.meta({ description: 'The text content of the shape.' }).exactOptional(),
  })
  .meta({
    description:
      'A PageElement kind representing a generic shape that does not have a more specific classification.',
  })
  .meta({ ref: 'Shape' })

export type Shape = z.infer<typeof ShapeSchema>

export const SheetsChartPropertiesSchema = z
  .object({
    chartImageProperties: ImagePropertiesSchema.meta({
      description: 'The properties of the embedded chart image.',
    }).exactOptional(),
  })
  .meta({ description: 'The properties of the SheetsChart.' })
  .meta({ ref: 'SheetsChartProperties' })

export type SheetsChartProperties = z.infer<typeof SheetsChartPropertiesSchema>

export const SheetsChartSchema = z
  .object({
    chartId: z
      .int32()
      .meta({
        description:
          'The ID of the specific chart in the Google Sheets spreadsheet that is embedded.',
      })
      .exactOptional(),
    contentUrl: z
      .string()
      .meta({
        description:
          "The URL of an image of the embedded chart, with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
      })
      .exactOptional(),
    sheetsChartProperties: SheetsChartPropertiesSchema.meta({
      description: 'The properties of the Sheets chart.',
    }).exactOptional(),
    spreadsheetId: z
      .string()
      .meta({
        description: 'The ID of the Google Sheets spreadsheet that contains the source chart.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A PageElement kind representing a linked chart embedded from Google Sheets.',
  })
  .meta({ ref: 'SheetsChart' })

export type SheetsChart = z.infer<typeof SheetsChartSchema>

export const TableBorderFillSchema = z
  .object({ solidFill: SolidFillSchema.meta({ description: 'Solid fill.' }).exactOptional() })
  .meta({ description: 'The fill of the border.' })
  .meta({ ref: 'TableBorderFill' })

export type TableBorderFill = z.infer<typeof TableBorderFillSchema>

export const TableBorderPropertiesSchema = z
  .object({
    dashStyle: z
      .enum([
        'DASH_STYLE_UNSPECIFIED',
        'SOLID',
        'DOT',
        'DASH',
        'DASH_DOT',
        'LONG_DASH',
        'LONG_DASH_DOT',
      ])
      .meta({ description: 'The dash style of the border.' })
      .exactOptional(),
    tableBorderFill: TableBorderFillSchema.meta({
      description: 'The fill of the table border.',
    }).exactOptional(),
    weight: DimensionSchema.meta({ description: 'The thickness of the border.' }).exactOptional(),
  })
  .meta({ description: 'The border styling properties of the TableBorderCell.' })
  .meta({ ref: 'TableBorderProperties' })

export type TableBorderProperties = z.infer<typeof TableBorderPropertiesSchema>

export const TableBorderCellSchema = z
  .object({
    location: TableCellLocationSchema.meta({
      description: 'The location of the border within the border table.',
    }).exactOptional(),
    tableBorderProperties: TableBorderPropertiesSchema.meta({
      description: 'The border properties.',
    }).exactOptional(),
  })
  .meta({ description: 'The properties of each border cell.' })
  .meta({ ref: 'TableBorderCell' })

export type TableBorderCell = z.infer<typeof TableBorderCellSchema>

export const TableBorderRowSchema = z
  .object({
    tableBorderCells: z
      .array(TableBorderCellSchema)
      .meta({
        description:
          "Properties of each border cell. When a border's adjacent table cells are merged, it is not included in the response.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Contents of each border row in a table.' })
  .meta({ ref: 'TableBorderRow' })

export type TableBorderRow = z.infer<typeof TableBorderRowSchema>

export const TableColumnPropertiesSchema = z
  .object({
    columnWidth: DimensionSchema.meta({ description: 'Width of a column.' }).exactOptional(),
  })
  .meta({ description: 'Properties of each column in a table.' })
  .meta({ ref: 'TableColumnProperties' })

export type TableColumnProperties = z.infer<typeof TableColumnPropertiesSchema>

export const TableCellBackgroundFillSchema = z
  .object({
    propertyState: z
      .enum(['RENDERED', 'NOT_RENDERED', 'INHERIT'])
      .meta({
        description:
          'The background fill property state. Updating the fill on a table cell will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a table cell, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
      })
      .exactOptional(),
    solidFill: SolidFillSchema.meta({ description: 'Solid color fill.' }).exactOptional(),
  })
  .meta({ description: 'The table cell background fill.' })
  .meta({ ref: 'TableCellBackgroundFill' })

export type TableCellBackgroundFill = z.infer<typeof TableCellBackgroundFillSchema>

export const TableCellPropertiesSchema = z
  .object({
    contentAlignment: z
      .enum([
        'CONTENT_ALIGNMENT_UNSPECIFIED',
        'CONTENT_ALIGNMENT_UNSUPPORTED',
        'TOP',
        'MIDDLE',
        'BOTTOM',
      ])
      .meta({
        description:
          'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Slides editor.',
      })
      .exactOptional(),
    tableCellBackgroundFill: TableCellBackgroundFillSchema.meta({
      description:
        'The background fill of the table cell. The default fill matches the fill for newly created table cells in the Slides editor.',
    }).exactOptional(),
  })
  .meta({ description: 'The properties of the TableCell.' })
  .meta({ ref: 'TableCellProperties' })

export type TableCellProperties = z.infer<typeof TableCellPropertiesSchema>

export const TableCellSchema = z
  .object({
    columnSpan: z.int32().meta({ description: 'Column span of the cell.' }).exactOptional(),
    location: TableCellLocationSchema.meta({
      description: 'The location of the cell within the table.',
    }).exactOptional(),
    rowSpan: z.int32().meta({ description: 'Row span of the cell.' }).exactOptional(),
    tableCellProperties: TableCellPropertiesSchema.meta({
      description: 'The properties of the table cell.',
    }).exactOptional(),
    text: TextContentSchema.meta({ description: 'The text content of the cell.' }).exactOptional(),
  })
  .meta({ description: 'Properties and contents of each table cell.' })
  .meta({ ref: 'TableCell' })

export type TableCell = z.infer<typeof TableCellSchema>

export const TableRowPropertiesSchema = z
  .object({
    minRowHeight: DimensionSchema.meta({
      description:
        "Minimum height of the row. The row will be rendered in the Slides editor at a height equal to or greater than this value in order to show all the text in the row's cell(s).",
    }).exactOptional(),
  })
  .meta({ description: 'Properties of each row in a table.' })
  .meta({ ref: 'TableRowProperties' })

export type TableRowProperties = z.infer<typeof TableRowPropertiesSchema>

export const TableRowSchema = z
  .object({
    rowHeight: DimensionSchema.meta({ description: 'Height of a row.' }).exactOptional(),
    tableCells: z
      .array(TableCellSchema)
      .meta({
        description:
          'Properties and contents of each cell. Cells that span multiple columns are represented only once with a column_span greater than 1. As a result, the length of this collection does not always match the number of columns of the entire table.',
      })
      .exactOptional(),
    tableRowProperties: TableRowPropertiesSchema.meta({
      description: 'Properties of the row.',
    }).exactOptional(),
  })
  .meta({ description: 'Properties and contents of each row in a table.' })
  .meta({ ref: 'TableRow' })

export type TableRow = z.infer<typeof TableRowSchema>

export const TableSchema = z
  .object({
    columns: z.int32().meta({ description: 'Number of columns in the table.' }).exactOptional(),
    horizontalBorderRows: z
      .array(TableBorderRowSchema)
      .meta({
        description:
          "Properties of horizontal cell borders. A table's horizontal cell borders are represented as a grid. The grid has one more row than the number of rows in the table and the same number of columns as the table. For example, if the table is 3 x 3, its horizontal borders will be represented as a grid with 4 rows and 3 columns.",
      })
      .exactOptional(),
    rows: z.int32().meta({ description: 'Number of rows in the table.' }).exactOptional(),
    tableColumns: z
      .array(TableColumnPropertiesSchema)
      .meta({ description: 'Properties of each column.' })
      .exactOptional(),
    tableRows: z
      .array(TableRowSchema)
      .meta({
        description:
          'Properties and contents of each row. Cells that span multiple rows are contained in only one of these rows and have a row_span greater than 1.',
      })
      .exactOptional(),
    verticalBorderRows: z
      .array(TableBorderRowSchema)
      .meta({
        description:
          "Properties of vertical cell borders. A table's vertical cell borders are represented as a grid. The grid has the same number of rows as the table and one more column than the number of columns in the table. For example, if the table is 3 x 3, its vertical borders will be represented as a grid with 3 rows and 4 columns.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A PageElement kind representing a table.' })
  .meta({ ref: 'Table' })

export type Table = z.infer<typeof TableSchema>

export const VideoPropertiesSchema = z
  .object({
    autoPlay: z
      .boolean()
      .meta({
        description:
          'Whether to enable video autoplay when the page is displayed in present mode. Defaults to false.',
      })
      .exactOptional(),
    end: z
      .uint32()
      .meta({
        description:
          "The time at which to end playback, measured in seconds from the beginning of the video. If set, the end time should be after the start time. If not set or if you set this to a value that exceeds the video's length, the video will be played until its end.",
      })
      .exactOptional(),
    mute: z
      .boolean()
      .meta({ description: 'Whether to mute the audio during video playback. Defaults to false.' })
      .exactOptional(),
    outline: OutlineSchema.meta({
      description:
        'The outline of the video. The default outline matches the defaults for new videos created in the Slides editor.',
    }).exactOptional(),
    start: z
      .uint32()
      .meta({
        description:
          "The time at which to start playback, measured in seconds from the beginning of the video. If set, the start time should be before the end time. If you set this to a value that exceeds the video's length in seconds, the video will be played from the last second. If not set, the video will be played from the beginning.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties of the Video.' })
  .meta({ ref: 'VideoProperties' })

export type VideoProperties = z.infer<typeof VideoPropertiesSchema>

export const VideoSchema = z
  .object({
    id: z
      .string()
      .meta({ description: "The video source's unique identifier for this video." })
      .exactOptional(),
    source: z
      .enum(['SOURCE_UNSPECIFIED', 'YOUTUBE', 'DRIVE'])
      .meta({ description: 'The video source.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'An URL to a video. The URL is valid as long as the source video exists and sharing settings do not change.',
      })
      .exactOptional(),
    videoProperties: VideoPropertiesSchema.meta({
      description: 'The properties of the video.',
    }).exactOptional(),
  })
  .meta({ description: 'A PageElement kind representing a video.' })
  .meta({ ref: 'Video' })

export type Video = z.infer<typeof VideoSchema>

export const WordArtSchema = z
  .object({
    renderedText: z
      .string()
      .meta({ description: 'The text rendered as word art.' })
      .exactOptional(),
  })
  .meta({ description: 'A PageElement kind representing word art.' })
  .meta({ ref: 'WordArt' })

export type WordArt = z.infer<typeof WordArtSchema>

type PageElementType = {
  description?: string
  elementGroup?: z.infer<typeof GroupSchema>
  image?: z.infer<typeof ImageSchema>
  line?: z.infer<typeof LineSchema>
  objectId?: string
  shape?: z.infer<typeof ShapeSchema>
  sheetsChart?: z.infer<typeof SheetsChartSchema>
  size?: z.infer<typeof SizeSchema>
  table?: z.infer<typeof TableSchema>
  title?: string
  transform?: z.infer<typeof AffineTransformSchema>
  video?: z.infer<typeof VideoSchema>
  wordArt?: z.infer<typeof WordArtSchema>
}

export const PageElementSchema: z.ZodType<PageElementType> = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
      })
      .exactOptional(),
    elementGroup: z
      .lazy(() => GroupSchema)
      .meta({ description: 'A collection of page elements joined as a single unit.' })
      .exactOptional(),
    image: ImageSchema.meta({ description: 'An image page element.' }).exactOptional(),
    line: LineSchema.meta({ description: 'A line page element.' }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
      })
      .exactOptional(),
    shape: ShapeSchema.meta({ description: 'A generic shape.' }).exactOptional(),
    sheetsChart: SheetsChartSchema.meta({
      description:
        'A linked chart embedded from Google Sheets. Unlinked charts are represented as images.',
    }).exactOptional(),
    size: SizeSchema.meta({ description: 'The size of the page element.' }).exactOptional(),
    table: TableSchema.meta({ description: 'A table page element.' }).exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
      })
      .exactOptional(),
    transform: AffineTransformSchema.meta({
      description:
        "The transform of the page element. The visual appearance of the page element is determined by its absolute transform. To compute the absolute transform, preconcatenate a page element's transform with the transforms of all of its parent groups. If the page element is not in a group, its absolute transform is the same as the value in this field. The initial transform for the newly created Group is always the identity transform.",
    }).exactOptional(),
    video: VideoSchema.meta({ description: 'A video page element.' }).exactOptional(),
    wordArt: WordArtSchema.meta({ description: 'A word art page element.' }).exactOptional(),
  })
  .meta({ description: 'A visual element rendered on a page.' })
  .meta({ ref: 'PageElement' })

export type PageElement = z.infer<typeof PageElementSchema>

type GroupType = { children?: z.infer<typeof PageElementSchema>[] }

export const GroupSchema: z.ZodType<GroupType> = z
  .object({
    children: z
      .array(z.lazy(() => PageElementSchema))
      .meta({
        description: 'The collection of elements in the group. The minimum size of a group is 2.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A PageElement kind representing a joined collection of PageElements.' })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

type SlidePropertiesType = {
  isSkipped?: boolean
  layoutObjectId?: string
  masterObjectId?: string
  notesPage?: z.infer<typeof PageSchema>
}

export const SlidePropertiesSchema: z.ZodType<SlidePropertiesType> = z
  .object({
    isSkipped: z
      .boolean()
      .meta({
        description: 'Whether the slide is skipped in the presentation mode. Defaults to false.',
      })
      .exactOptional(),
    layoutObjectId: z
      .string()
      .meta({
        description:
          'The object ID of the layout that this slide is based on. This property is read-only.',
      })
      .exactOptional(),
    masterObjectId: z
      .string()
      .meta({
        description:
          'The object ID of the master that this slide is based on. This property is read-only.',
      })
      .exactOptional(),
    notesPage: z
      .lazy(() => PageSchema)
      .meta({
        description:
          'The notes page that this slide is associated with. It defines the visual appearance of a notes page when printing or exporting slides with speaker notes. A notes page inherits properties from the notes master. The placeholder shape with type BODY on the notes page contains the speaker notes for this slide. The ID of this shape is identified by the speakerNotesObjectId field. The notes page is read-only except for the text content and styles of the speaker notes shape. This property is read-only.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The properties of Page that are only relevant for pages with page_type SLIDE.',
  })
  .meta({ ref: 'SlideProperties' })

export type SlideProperties = z.infer<typeof SlidePropertiesSchema>

type PageType = {
  layoutProperties?: z.infer<typeof LayoutPropertiesSchema>
  masterProperties?: z.infer<typeof MasterPropertiesSchema>
  notesProperties?: z.infer<typeof NotesPropertiesSchema>
  objectId?: string
  pageElements?: z.infer<typeof PageElementSchema>[]
  pageProperties?: z.infer<typeof PagePropertiesSchema>
  pageType?: 'SLIDE' | 'MASTER' | 'LAYOUT' | 'NOTES' | 'NOTES_MASTER'
  revisionId?: string
  slideProperties?: z.infer<typeof SlidePropertiesSchema>
}

export const PageSchema: z.ZodType<PageType> = z
  .object({
    layoutProperties: LayoutPropertiesSchema.meta({
      description: 'Layout specific properties. Only set if page_type = LAYOUT.',
    }).exactOptional(),
    masterProperties: MasterPropertiesSchema.meta({
      description: 'Master specific properties. Only set if page_type = MASTER.',
    }).exactOptional(),
    notesProperties: NotesPropertiesSchema.meta({
      description: 'Notes specific properties. Only set if page_type = NOTES.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          'The object ID for this page. Object IDs used by Page and PageElement share the same namespace.',
      })
      .exactOptional(),
    pageElements: z
      .array(PageElementSchema)
      .meta({ description: 'The page elements rendered on the page.' })
      .exactOptional(),
    pageProperties: PagePropertiesSchema.meta({
      description: 'The properties of the page.',
    }).exactOptional(),
    pageType: z
      .enum(['SLIDE', 'MASTER', 'LAYOUT', 'NOTES', 'NOTES_MASTER'])
      .meta({ description: 'The type of the page.' })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
      })
      .exactOptional(),
    slideProperties: z
      .lazy(() => SlidePropertiesSchema)
      .meta({ description: 'Slide specific properties. Only set if page_type = SLIDE.' })
      .exactOptional(),
  })
  .meta({ description: 'A page in a presentation.' })
  .meta({ ref: 'Page' })

export type Page = z.infer<typeof PageSchema>

export const UpdateSlidePropertiesRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root \'slideProperties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update whether a slide is skipped, set `fields` to `"isSkipped"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the slide the update is applied to.' })
      .exactOptional(),
    slideProperties: SlidePropertiesSchema.meta({
      description: 'The slide properties to update.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the properties of a Slide.' })
  .meta({ ref: 'UpdateSlidePropertiesRequest' })

export type UpdateSlidePropertiesRequest = z.infer<typeof UpdateSlidePropertiesRequestSchema>

export const UpdateSlidesPositionRequestSchema = z
  .object({
    insertionIndex: z
      .int32()
      .meta({
        description:
          'The index where the slides should be inserted, based on the slide arrangement before the move takes place. Must be between zero and the number of slides in the presentation, inclusive.',
      })
      .exactOptional(),
    slideObjectIds: z
      .array(z.string())
      .meta({
        description:
          'The IDs of the slides in the presentation that should be moved. The slides in this list must be in existing presentation order, without duplicates.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Updates the position of slides in the presentation.' })
  .meta({ ref: 'UpdateSlidesPositionRequest' })

export type UpdateSlidesPositionRequest = z.infer<typeof UpdateSlidesPositionRequestSchema>

export const UpdateTableBorderPropertiesRequestSchema = z
  .object({
    borderPosition: z
      .enum([
        'ALL',
        'BOTTOM',
        'INNER',
        'INNER_HORIZONTAL',
        'INNER_VERTICAL',
        'LEFT',
        'OUTER',
        'RIGHT',
        'TOP',
      ])
      .meta({
        description:
          'The border position in the table range the updates should apply to. If a border position is not specified, the updates will apply to all borders in the table range.',
      })
      .exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableBorderProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table border solid fill color, set `fields` to `"tableBorderFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    objectId: z.string().meta({ description: 'The object ID of the table.' }).exactOptional(),
    tableBorderProperties: TableBorderPropertiesSchema.meta({
      description: 'The table border properties to update.',
    }).exactOptional(),
    tableRange: TableRangeSchema.meta({
      description:
        'The table range representing the subset of the table to which the updates are applied. If a table range is not specified, the updates will apply to the entire table.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the properties of the table borders in a Table.' })
  .meta({ ref: 'UpdateTableBorderPropertiesRequest' })

export type UpdateTableBorderPropertiesRequest = z.infer<
  typeof UpdateTableBorderPropertiesRequestSchema
>

export const UpdateTableCellPropertiesRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableCellProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background solid fill color, set `fields` to `"tableCellBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    objectId: z.string().meta({ description: 'The object ID of the table.' }).exactOptional(),
    tableCellProperties: TableCellPropertiesSchema.meta({
      description: 'The table cell properties to update.',
    }).exactOptional(),
    tableRange: TableRangeSchema.meta({
      description:
        'The table range representing the subset of the table to which the updates are applied. If a table range is not specified, the updates will apply to the entire table.',
    }).exactOptional(),
  })
  .meta({ description: 'Update the properties of a TableCell.' })
  .meta({ ref: 'UpdateTableCellPropertiesRequest' })

export type UpdateTableCellPropertiesRequest = z.infer<
  typeof UpdateTableCellPropertiesRequestSchema
>

export const UpdateTableColumnPropertiesRequestSchema = z
  .object({
    columnIndices: z
      .array(z.int32())
      .meta({
        description:
          'The list of zero-based indices specifying which columns to update. If no indices are provided, all columns in the table will be updated.',
      })
      .exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"column_width"`. If \'"column_width"\' is included in the field mask but the property is left unset, the column width will default to 406,400 EMU (32 points).',
      })
      .exactOptional(),
    objectId: z.string().meta({ description: 'The object ID of the table.' }).exactOptional(),
    tableColumnProperties: TableColumnPropertiesSchema.meta({
      description:
        'The table column properties to update. If the value of `table_column_properties#column_width` in the request is less than 406,400 EMU (32 points), a 400 bad request error is returned.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the properties of a Table column.' })
  .meta({ ref: 'UpdateTableColumnPropertiesRequest' })

export type UpdateTableColumnPropertiesRequest = z.infer<
  typeof UpdateTableColumnPropertiesRequestSchema
>

export const UpdateTableRowPropertiesRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableRowProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`. If \'"min_row_height"\' is included in the field mask but the property is left unset, the minimum row height will default to 0.',
      })
      .exactOptional(),
    objectId: z.string().meta({ description: 'The object ID of the table.' }).exactOptional(),
    rowIndices: z
      .array(z.int32())
      .meta({
        description:
          'The list of zero-based indices specifying which rows to update. If no indices are provided, all rows in the table will be updated.',
      })
      .exactOptional(),
    tableRowProperties: TableRowPropertiesSchema.meta({
      description: 'The table row properties to update.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the properties of a Table row.' })
  .meta({ ref: 'UpdateTableRowPropertiesRequest' })

export type UpdateTableRowPropertiesRequest = z.infer<typeof UpdateTableRowPropertiesRequestSchema>

export const UpdateTextStyleRequestSchema = z
  .object({
    cellLocation: TableCellLocationSchema.meta({
      description:
        'The location of the cell in the table containing the text to style. If `object_id` refers to a table, `cell_location` must have a value. Otherwise, it must not.',
    }).exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the shape or table with the text to be styled.' })
      .exactOptional(),
    style: TextStyleSchema.meta({
      description:
        'The style(s) to set on the text. If the value for a particular style matches that of the parent, that style will be set to inherit. Certain text style changes may cause other changes meant to mirror the behavior of the Slides editor. See the documentation of TextStyle for more information.',
    }).exactOptional(),
    textRange: RangeSchema.meta({
      description:
        "The range of text to style. The range may be extended to include adjacent newlines. If the range fully contains a paragraph belonging to a list, the paragraph's bullet is also updated with the matching text style.",
    }).exactOptional(),
  })
  .meta({ description: 'Update the styling of text in a Shape or Table.' })
  .meta({ ref: 'UpdateTextStyleRequest' })

export type UpdateTextStyleRequest = z.infer<typeof UpdateTextStyleRequestSchema>

export const UpdateVideoPropertiesRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `videoProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the video outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The object ID of the video the updates are applied to.' })
      .exactOptional(),
    videoProperties: VideoPropertiesSchema.meta({
      description: 'The video properties to update.',
    }).exactOptional(),
  })
  .meta({ description: 'Update the properties of a Video.' })
  .meta({ ref: 'UpdateVideoPropertiesRequest' })

export type UpdateVideoPropertiesRequest = z.infer<typeof UpdateVideoPropertiesRequestSchema>

export const RequestSchema = z
  .object({
    createImage: CreateImageRequestSchema.meta({
      description: 'Creates an image.',
    }).exactOptional(),
    createLine: CreateLineRequestSchema.meta({ description: 'Creates a line.' }).exactOptional(),
    createParagraphBullets: CreateParagraphBulletsRequestSchema.meta({
      description: 'Creates bullets for paragraphs.',
    }).exactOptional(),
    createShape: CreateShapeRequestSchema.meta({
      description: 'Creates a new shape.',
    }).exactOptional(),
    createSheetsChart: CreateSheetsChartRequestSchema.meta({
      description: 'Creates an embedded Google Sheets chart.',
    }).exactOptional(),
    createSlide: CreateSlideRequestSchema.meta({
      description: 'Creates a new slide.',
    }).exactOptional(),
    createTable: CreateTableRequestSchema.meta({
      description: 'Creates a new table.',
    }).exactOptional(),
    createVideo: CreateVideoRequestSchema.meta({ description: 'Creates a video.' }).exactOptional(),
    deleteObject: DeleteObjectRequestSchema.meta({
      description: 'Deletes a page or page element from the presentation.',
    }).exactOptional(),
    deleteParagraphBullets: DeleteParagraphBulletsRequestSchema.meta({
      description: 'Deletes bullets from paragraphs.',
    }).exactOptional(),
    deleteTableColumn: DeleteTableColumnRequestSchema.meta({
      description: 'Deletes a column from a table.',
    }).exactOptional(),
    deleteTableRow: DeleteTableRowRequestSchema.meta({
      description: 'Deletes a row from a table.',
    }).exactOptional(),
    deleteText: DeleteTextRequestSchema.meta({
      description: 'Deletes text from a shape or a table cell.',
    }).exactOptional(),
    duplicateObject: DuplicateObjectRequestSchema.meta({
      description: 'Duplicates a slide or page element.',
    }).exactOptional(),
    groupObjects: GroupObjectsRequestSchema.meta({
      description: 'Groups objects, such as page elements.',
    }).exactOptional(),
    insertTableColumns: InsertTableColumnsRequestSchema.meta({
      description: 'Inserts columns into a table.',
    }).exactOptional(),
    insertTableRows: InsertTableRowsRequestSchema.meta({
      description: 'Inserts rows into a table.',
    }).exactOptional(),
    insertText: InsertTextRequestSchema.meta({
      description: 'Inserts text into a shape or table cell.',
    }).exactOptional(),
    mergeTableCells: MergeTableCellsRequestSchema.meta({
      description: 'Merges cells in a Table.',
    }).exactOptional(),
    refreshSheetsChart: RefreshSheetsChartRequestSchema.meta({
      description: 'Refreshes a Google Sheets chart.',
    }).exactOptional(),
    replaceAllShapesWithImage: ReplaceAllShapesWithImageRequestSchema.meta({
      description: 'Replaces all shapes matching some criteria with an image.',
    }).exactOptional(),
    replaceAllShapesWithSheetsChart: ReplaceAllShapesWithSheetsChartRequestSchema.meta({
      description: 'Replaces all shapes matching some criteria with a Google Sheets chart.',
    }).exactOptional(),
    replaceAllText: ReplaceAllTextRequestSchema.meta({
      description: 'Replaces all instances of specified text.',
    }).exactOptional(),
    replaceImage: ReplaceImageRequestSchema.meta({
      description: 'Replaces an existing image with a new image.',
    }).exactOptional(),
    rerouteLine: RerouteLineRequestSchema.meta({
      description:
        "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
    }).exactOptional(),
    ungroupObjects: UngroupObjectsRequestSchema.meta({
      description: 'Ungroups objects, such as groups.',
    }).exactOptional(),
    unmergeTableCells: UnmergeTableCellsRequestSchema.meta({
      description: 'Unmerges cells in a Table.',
    }).exactOptional(),
    updateImageProperties: UpdateImagePropertiesRequestSchema.meta({
      description: 'Updates the properties of an Image.',
    }).exactOptional(),
    updateLineCategory: UpdateLineCategoryRequestSchema.meta({
      description: 'Updates the category of a line.',
    }).exactOptional(),
    updateLineProperties: UpdateLinePropertiesRequestSchema.meta({
      description: 'Updates the properties of a Line.',
    }).exactOptional(),
    updatePageElementAltText: UpdatePageElementAltTextRequestSchema.meta({
      description: 'Updates the alt text title and/or description of a page element.',
    }).exactOptional(),
    updatePageElementTransform: UpdatePageElementTransformRequestSchema.meta({
      description: 'Updates the transform of a page element.',
    }).exactOptional(),
    updatePageElementsZOrder: UpdatePageElementsZOrderRequestSchema.meta({
      description: 'Updates the Z-order of page elements.',
    }).exactOptional(),
    updatePageProperties: UpdatePagePropertiesRequestSchema.meta({
      description: 'Updates the properties of a Page.',
    }).exactOptional(),
    updateParagraphStyle: UpdateParagraphStyleRequestSchema.meta({
      description: 'Updates the styling of paragraphs within a Shape or Table.',
    }).exactOptional(),
    updateShapeProperties: UpdateShapePropertiesRequestSchema.meta({
      description: 'Updates the properties of a Shape.',
    }).exactOptional(),
    updateSlideProperties: UpdateSlidePropertiesRequestSchema.meta({
      description: 'Updates the properties of a Slide',
    }).exactOptional(),
    updateSlidesPosition: UpdateSlidesPositionRequestSchema.meta({
      description: 'Updates the position of a set of slides in the presentation.',
    }).exactOptional(),
    updateTableBorderProperties: UpdateTableBorderPropertiesRequestSchema.meta({
      description: 'Updates the properties of the table borders in a Table.',
    }).exactOptional(),
    updateTableCellProperties: UpdateTableCellPropertiesRequestSchema.meta({
      description: 'Updates the properties of a TableCell.',
    }).exactOptional(),
    updateTableColumnProperties: UpdateTableColumnPropertiesRequestSchema.meta({
      description: 'Updates the properties of a Table column.',
    }).exactOptional(),
    updateTableRowProperties: UpdateTableRowPropertiesRequestSchema.meta({
      description: 'Updates the properties of a Table row.',
    }).exactOptional(),
    updateTextStyle: UpdateTextStyleRequestSchema.meta({
      description: 'Updates the styling of text within a Shape or Table.',
    }).exactOptional(),
    updateVideoProperties: UpdateVideoPropertiesRequestSchema.meta({
      description: 'Updates the properties of a Video.',
    }).exactOptional(),
  })
  .meta({ description: 'A single kind of update to apply to a presentation.' })
  .meta({ ref: 'Request' })

export type Request = z.infer<typeof RequestSchema>

export const WriteControlSchema = z
  .object({
    requiredRevisionId: z
      .string()
      .meta({
        description:
          "The revision ID of the presentation required for the write request. If specified and the required revision ID doesn't match the presentation's current revision ID, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Provides control over how write requests are executed.' })
  .meta({ ref: 'WriteControl' })

export type WriteControl = z.infer<typeof WriteControlSchema>

export const BatchUpdatePresentationRequestSchema = z
  .object({
    requests: z
      .array(RequestSchema)
      .meta({ description: 'A list of updates to apply to the presentation.' })
      .exactOptional(),
    writeControl: WriteControlSchema.meta({
      description: 'Provides control over how write requests are executed.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for PresentationsService.BatchUpdatePresentation.' })
  .meta({ ref: 'BatchUpdatePresentationRequest' })

export type BatchUpdatePresentationRequest = z.infer<typeof BatchUpdatePresentationRequestSchema>

export const CreateImageResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the created image.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating an image.' })
  .meta({ ref: 'CreateImageResponse' })

export type CreateImageResponse = z.infer<typeof CreateImageResponseSchema>

export const CreateLineResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the created line.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating a line.' })
  .meta({ ref: 'CreateLineResponse' })

export type CreateLineResponse = z.infer<typeof CreateLineResponseSchema>

export const CreateShapeResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the created shape.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating a shape.' })
  .meta({ ref: 'CreateShapeResponse' })

export type CreateShapeResponse = z.infer<typeof CreateShapeResponseSchema>

export const CreateSheetsChartResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the created chart.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating an embedded Google Sheets chart.' })
  .meta({ ref: 'CreateSheetsChartResponse' })

export type CreateSheetsChartResponse = z.infer<typeof CreateSheetsChartResponseSchema>

export const CreateSlideResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the created slide.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating a slide.' })
  .meta({ ref: 'CreateSlideResponse' })

export type CreateSlideResponse = z.infer<typeof CreateSlideResponseSchema>

export const CreateTableResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the created table.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating a table.' })
  .meta({ ref: 'CreateTableResponse' })

export type CreateTableResponse = z.infer<typeof CreateTableResponseSchema>

export const CreateVideoResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the created video.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating a video.' })
  .meta({ ref: 'CreateVideoResponse' })

export type CreateVideoResponse = z.infer<typeof CreateVideoResponseSchema>

export const DuplicateObjectResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The ID of the new duplicate object.' })
      .exactOptional(),
  })
  .meta({ description: 'The response of duplicating an object.' })
  .meta({ ref: 'DuplicateObjectResponse' })

export type DuplicateObjectResponse = z.infer<typeof DuplicateObjectResponseSchema>

export const GroupObjectsResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the created group.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of grouping objects.' })
  .meta({ ref: 'GroupObjectsResponse' })

export type GroupObjectsResponse = z.infer<typeof GroupObjectsResponseSchema>

export const ReplaceAllShapesWithImageResponseSchema = z
  .object({
    occurrencesChanged: z
      .int32()
      .meta({ description: 'The number of shapes replaced with images.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of replacing shapes with an image.' })
  .meta({ ref: 'ReplaceAllShapesWithImageResponse' })

export type ReplaceAllShapesWithImageResponse = z.infer<
  typeof ReplaceAllShapesWithImageResponseSchema
>

export const ReplaceAllShapesWithSheetsChartResponseSchema = z
  .object({
    occurrencesChanged: z
      .int32()
      .meta({ description: 'The number of shapes replaced with charts.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of replacing shapes with a Google Sheets chart.' })
  .meta({ ref: 'ReplaceAllShapesWithSheetsChartResponse' })

export type ReplaceAllShapesWithSheetsChartResponse = z.infer<
  typeof ReplaceAllShapesWithSheetsChartResponseSchema
>

export const ReplaceAllTextResponseSchema = z
  .object({
    occurrencesChanged: z
      .int32()
      .meta({ description: 'The number of occurrences changed by replacing all text.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of replacing text.' })
  .meta({ ref: 'ReplaceAllTextResponse' })

export type ReplaceAllTextResponse = z.infer<typeof ReplaceAllTextResponseSchema>

export const ResponseSchema = z
  .object({
    createImage: CreateImageResponseSchema.meta({
      description: 'The result of creating an image.',
    }).exactOptional(),
    createLine: CreateLineResponseSchema.meta({
      description: 'The result of creating a line.',
    }).exactOptional(),
    createShape: CreateShapeResponseSchema.meta({
      description: 'The result of creating a shape.',
    }).exactOptional(),
    createSheetsChart: CreateSheetsChartResponseSchema.meta({
      description: 'The result of creating a Google Sheets chart.',
    }).exactOptional(),
    createSlide: CreateSlideResponseSchema.meta({
      description: 'The result of creating a slide.',
    }).exactOptional(),
    createTable: CreateTableResponseSchema.meta({
      description: 'The result of creating a table.',
    }).exactOptional(),
    createVideo: CreateVideoResponseSchema.meta({
      description: 'The result of creating a video.',
    }).exactOptional(),
    duplicateObject: DuplicateObjectResponseSchema.meta({
      description: 'The result of duplicating an object.',
    }).exactOptional(),
    groupObjects: GroupObjectsResponseSchema.meta({
      description: 'The result of grouping objects.',
    }).exactOptional(),
    replaceAllShapesWithImage: ReplaceAllShapesWithImageResponseSchema.meta({
      description: 'The result of replacing all shapes matching some criteria with an image.',
    }).exactOptional(),
    replaceAllShapesWithSheetsChart: ReplaceAllShapesWithSheetsChartResponseSchema.meta({
      description:
        'The result of replacing all shapes matching some criteria with a Google Sheets chart.',
    }).exactOptional(),
    replaceAllText: ReplaceAllTextResponseSchema.meta({
      description: 'The result of replacing text.',
    }).exactOptional(),
  })
  .meta({ description: 'A single response from an update.' })
  .meta({ ref: 'Response' })

export type Response = z.infer<typeof ResponseSchema>

export const BatchUpdatePresentationResponseSchema = z
  .object({
    presentationId: z
      .string()
      .meta({ description: 'The presentation the updates were applied to.' })
      .exactOptional(),
    replies: z
      .array(ResponseSchema)
      .meta({
        description:
          'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
      })
      .exactOptional(),
    writeControl: WriteControlSchema.meta({
      description: 'The updated write control after applying the request.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message from a batch update.' })
  .meta({ ref: 'BatchUpdatePresentationResponse' })

export type BatchUpdatePresentationResponse = z.infer<typeof BatchUpdatePresentationResponseSchema>

export const PresentationSchema = z
  .object({
    layouts: z
      .array(PageSchema)
      .meta({
        description:
          'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale of the presentation, as an IETF BCP 47 language tag.' })
      .exactOptional(),
    masters: z
      .array(PageSchema)
      .meta({
        description:
          'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
      })
      .exactOptional(),
    notesMaster: PageSchema.meta({
      description:
        'The notes master in the presentation. It serves three purposes: - Placeholder shapes on a notes master contain the default text styles and shape properties of all placeholder shapes on notes pages. Specifically, a `SLIDE_IMAGE` placeholder shape contains the slide thumbnail, and a `BODY` placeholder shape contains the speaker notes. - The notes master page properties define the common page properties inherited by all notes pages. - Any other shapes on the notes master appear on all notes pages. The notes master is read-only.',
    }).exactOptional(),
    pageSize: SizeSchema.meta({
      description: 'The size of pages in the presentation.',
    }).exactOptional(),
    presentationId: z.string().meta({ description: 'The ID of the presentation.' }).exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
      })
      .exactOptional(),
    slides: z
      .array(PageSchema)
      .meta({
        description:
          'The slides in the presentation. A slide inherits properties from a slide layout.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the presentation.' }).exactOptional(),
  })
  .meta({ description: 'A Google Slides presentation.' })
  .meta({ ref: 'Presentation' })

export type Presentation = z.infer<typeof PresentationSchema>

export const ThumbnailSchema = z
  .object({
    contentUrl: z
      .string()
      .meta({
        description:
          "The content URL of the thumbnail image. The URL to the image has a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change. The mime type of the thumbnail image is the same as specified in the `GetPageThumbnailRequest`.",
      })
      .exactOptional(),
    height: z
      .int32()
      .meta({ description: 'The positive height in pixels of the thumbnail image.' })
      .exactOptional(),
    width: z
      .int32()
      .meta({ description: 'The positive width in pixels of the thumbnail image.' })
      .exactOptional(),
  })
  .meta({ description: 'The thumbnail of a page.' })
  .meta({ ref: 'Thumbnail' })

export type Thumbnail = z.infer<typeof ThumbnailSchema>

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
