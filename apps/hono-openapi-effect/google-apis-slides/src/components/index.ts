import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AffineTransformSchema = Schema.Struct({
  scaleX: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The X coordinate scaling element.' }),
  ),
  scaleY: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Y coordinate scaling element.' }),
  ),
  shearX: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The X coordinate shearing element.' }),
  ),
  shearY: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Y coordinate shearing element.' }),
  ),
  translateX: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The X coordinate translation element.' }),
  ),
  translateY: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Y coordinate translation element.' }),
  ),
  unit: Schema.optionalKey(
    Schema.Literals(['UNIT_UNSPECIFIED', 'EMU', 'PT']).annotate({
      description: 'The units for translate elements.',
    }),
  ),
})
  .annotate({
    description:
      "AffineTransform uses a 3x3 matrix with an implied last row of [ 0 0 1 ] to transform source coordinates (x,y) into destination coordinates (x', y') according to: x' x = shear_y scale_y translate_y 1 [ 1 ] After transformation, x' = scale_x * x + shear_x * y + translate_x; y' = scale_y * y + shear_y * x + translate_y; This message is therefore composed of these six matrix elements.",
  })
  .annotate({ identifier: 'AffineTransform' })

export type AffineTransform = Schema.Schema.Type<typeof AffineTransformSchema>

export const RgbColorSchema = Schema.Struct({
  blue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The blue component of the color, from 0.0 to 1.0.' }),
  ),
  green: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The green component of the color, from 0.0 to 1.0.' }),
  ),
  red: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The red component of the color, from 0.0 to 1.0.' }),
  ),
})
  .annotate({ description: 'An RGB color.' })
  .annotate({ identifier: 'RgbColor' })

export type RgbColor = Schema.Schema.Type<typeof RgbColorSchema>

export const OpaqueColorSchema = Schema.Struct({
  rgbColor: Schema.optionalKey(RgbColorSchema.annotate({ description: 'An opaque RGB color.' })),
  themeColor: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'An opaque theme color.' }),
  ),
})
  .annotate({ description: 'A themeable solid color value.' })
  .annotate({ identifier: 'OpaqueColor' })

export type OpaqueColor = Schema.Schema.Type<typeof OpaqueColorSchema>

export const OptionalColorSchema = Schema.Struct({
  opaqueColor: Schema.optionalKey(
    OpaqueColorSchema.annotate({
      description:
        'If set, this will be used as an opaque color. If unset, this represents a transparent color.',
    }),
  ),
})
  .annotate({ description: 'A color that can either be fully opaque or fully transparent.' })
  .annotate({ identifier: 'OptionalColor' })

export type OptionalColor = Schema.Schema.Type<typeof OptionalColorSchema>

export const DimensionSchema = Schema.Struct({
  magnitude: Schema.optionalKey(Schema.Number.annotate({ description: 'The magnitude.' })),
  unit: Schema.optionalKey(
    Schema.Literals(['UNIT_UNSPECIFIED', 'EMU', 'PT']).annotate({
      description: 'The units for magnitude.',
    }),
  ),
})
  .annotate({ description: 'A magnitude in a single direction in the specified units.' })
  .annotate({ identifier: 'Dimension' })

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const LinkSchema = Schema.Struct({
  pageObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, indicates this is a link to the specific page in this presentation with this ID. A page with this ID may not exist.',
    }),
  ),
  relativeLink: Schema.optionalKey(
    Schema.Literals([
      'RELATIVE_SLIDE_LINK_UNSPECIFIED',
      'NEXT_SLIDE',
      'PREVIOUS_SLIDE',
      'FIRST_SLIDE',
      'LAST_SLIDE',
    ]).annotate({
      description:
        'If set, indicates this is a link to a slide in this presentation, addressed by its position.',
    }),
  ),
  slideIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If set, indicates this is a link to the slide at this zero-based index in the presentation. There may not be a slide at this index.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, indicates this is a link to the external web page at this URL.',
    }),
  ),
})
  .annotate({ description: 'A hypertext link.' })
  .annotate({ identifier: 'Link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const WeightedFontFamilySchema = Schema.Struct({
  fontFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The rendered weight of the text. This field can have any value that is a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. Weights greater than or equal to `700` are considered bold, and weights less than `700`are not bold. The default value is `400` ("normal").',
    }),
  ),
})
  .annotate({ description: 'Represents a font family and weight used to style a TextRun.' })
  .annotate({ identifier: 'WeightedFontFamily' })

export type WeightedFontFamily = Schema.Schema.Type<typeof WeightedFontFamilySchema>

export const TextStyleSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    OptionalColorSchema.annotate({
      description:
        'The background color of the text. If set, the color is either opaque or transparent, depending on if the `opaque_color` field in it is set.',
    }),
  ),
  baselineOffset: Schema.optionalKey(
    Schema.Literals(['BASELINE_OFFSET_UNSPECIFIED', 'NONE', 'SUPERSCRIPT', 'SUBSCRIPT']).annotate({
      description:
        "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. The `font_size` itself is not affected by changes in this field.",
    }),
  ),
  bold: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the text is rendered as bold.' }),
  ),
  fontFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The font family of the text. The font family can be any font from the Font menu in Slides or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`. Some fonts can affect the weight of the text. If an update request specifies values for both `font_family` and `bold`, the explicitly-set `bold` value is used.',
    }),
  ),
  fontSize: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        "The size of the text's font. When read, the `font_size` will specified in points.",
    }),
  ),
  foregroundColor: Schema.optionalKey(
    OptionalColorSchema.annotate({
      description:
        'The color of the text itself. If set, the color is either opaque or transparent, depending on if the `opaque_color` field in it is set.',
    }),
  ),
  italic: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the text is italicized.' }),
  ),
  link: Schema.optionalKey(
    LinkSchema.annotate({
      description:
        'The hyperlink destination of the text. If unset, there is no link. Links are not inherited from parent text. Changing the link in an update request causes some other changes to the text style of the range: * When setting a link, the text foreground color will be set to ThemeColorType.HYPERLINK and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults. * Setting a link on a text range that overlaps with an existing link will also update the existing link to point to the new URL. * Links are not settable on newline characters. As a result, setting a link on a text range that crosses a paragraph boundary, such as `"ABC\\n123"`, will separate the newline character(s) into their own text runs. The link will be applied separately to the runs before and after the newline. * Removing a link will update the text style of the range to match the style of the preceding text (or the default text styles if the preceding text is another link) unless different styles are being set in the same request.',
    }),
  ),
  smallCaps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the text is in small capital letters.',
    }),
  ),
  strikethrough: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the text is struck through.' }),
  ),
  underline: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the text is underlined.' }),
  ),
  weightedFontFamily: Schema.optionalKey(
    WeightedFontFamilySchema.annotate({
      description:
        'The font family and rendered weight of the text. This field is an extension of `font_family` meant to support explicit font weights without breaking backwards compatibility. As such, when reading the style of a range of text, the value of `weighted_font_family#font_family` will always be equal to that of `font_family`. However, when writing, if both fields are included in the field mask (either explicitly or through the wildcard `"*"`), their values are reconciled as follows: * If `font_family` is set and `weighted_font_family` is not, the value of `font_family` is applied with weight `400` ("normal"). * If both fields are set, the value of `font_family` must match that of `weighted_font_family#font_family`. If so, the font family and weight of `weighted_font_family` is applied. Otherwise, a 400 bad request error is returned. * If `weighted_font_family` is set and `font_family` is not, the font family and weight of `weighted_font_family` is applied. * If neither field is set, the font family and weight of the text inherit from the parent. Note that these properties cannot inherit separately from each other. If an update request specifies values for both `weighted_font_family` and `bold`, the `weighted_font_family` is applied first, then `bold`. If `weighted_font_family#weight` is not set, it defaults to `400`. If `weighted_font_family` is set, then `weighted_font_family#font_family` must also be set with a non-empty value. Otherwise, a 400 bad request error is returned.',
    }),
  ),
})
  .annotate({
    description:
      'Represents the styling that can be applied to a TextRun. If this text is contained in a shape with a parent placeholder, then these text styles may be inherited from the parent. Which text styles are inherited depend on the nesting level of lists: * A text run in a paragraph that is not in a list will inherit its text style from the the newline character in the paragraph at the 0 nesting level of the list inside the parent placeholder. * A text run in a paragraph that is in a list will inherit its text style from the newline character in the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited text styles are represented as unset fields in this message. If text is contained in a shape without a parent placeholder, unsetting these fields will revert the style to a value matching the defaults in the Slides editor.',
  })
  .annotate({ identifier: 'TextStyle' })

export type TextStyle = Schema.Schema.Type<typeof TextStyleSchema>

export const AutoTextSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rendered content of this auto text, if available.',
    }),
  ),
  style: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The styling applied to this auto text.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'SLIDE_NUMBER']).annotate({
      description: 'The type of this auto text.',
    }),
  ),
})
  .annotate({ description: 'A TextElement kind that represents auto text.' })
  .annotate({ identifier: 'AutoText' })

export type AutoText = Schema.Schema.Type<typeof AutoTextSchema>

export const AutofitSchema = Schema.Struct({
  autofitType: Schema.optionalKey(
    Schema.Literals(['AUTOFIT_TYPE_UNSPECIFIED', 'NONE', 'TEXT_AUTOFIT', 'SHAPE_AUTOFIT']).annotate(
      {
        description:
          'The autofit type of the shape. If the autofit type is AUTOFIT_TYPE_UNSPECIFIED, the autofit type is inherited from a parent placeholder if it exists. The field is automatically set to NONE if a request is made that might affect text fitting within its bounding text box. In this case the font_scale is applied to the font_size and the line_spacing_reduction is applied to the line_spacing. Both properties are also reset to default values.',
      },
    ),
  ),
  fontScale: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The font scale applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 1. For TEXT_AUTOFIT, this value multiplied by the font_size gives the font size that is rendered in the editor. This property is read-only.',
    }),
  ),
  lineSpacingReduction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The line spacing reduction applied to the shape. For shapes with autofit_type NONE or SHAPE_AUTOFIT, this value is the default value of 0. For TEXT_AUTOFIT, this value subtracted from the line_spacing gives the line spacing that is rendered in the editor. This property is read-only.',
    }),
  ),
})
  .annotate({ description: 'The autofit properties of a Shape.' })
  .annotate({ identifier: 'Autofit' })

export type Autofit = Schema.Schema.Type<typeof AutofitSchema>

export const SizeSchema = Schema.Struct({
  height: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The height of the object.' }),
  ),
  width: Schema.optionalKey(DimensionSchema.annotate({ description: 'The width of the object.' })),
})
  .annotate({ description: 'A width and height.' })
  .annotate({ identifier: 'Size' })

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const PageElementPropertiesSchema = Schema.Struct({
  pageObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the page where the element is located.',
    }),
  ),
  size: Schema.optionalKey(SizeSchema.annotate({ description: 'The size of the element.' })),
  transform: Schema.optionalKey(
    AffineTransformSchema.annotate({ description: 'The transform for the element.' }),
  ),
})
  .annotate({
    description:
      'Common properties for a page element. Note: When you initially create a PageElement, the API may modify the values of both `size` and `transform`, but the visual size will be unchanged.',
  })
  .annotate({ identifier: 'PageElementProperties' })

export type PageElementProperties = Schema.Schema.Type<typeof PageElementPropertiesSchema>

export const CreateImageRequestSchema = Schema.Struct({
  elementProperties: Schema.optionalKey(
    PageElementPropertiesSchema.annotate({
      description:
        "The element properties for the image. When the aspect ratio of the provided size does not match the image aspect ratio, the image is scaled and centered with respect to the size in order to maintain the aspect ratio. The provided transform is applied after this operation. The PageElementProperties.size property is optional. If you don't specify the size, the default size of the image is used. The PageElementProperties.transform property is optional. If you don't specify a transform, the image will be placed at the top-left corner of the page.",
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50 MB in size, can't exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF formats. The provided URL must be publicly accessible and up to 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
    }),
  ),
})
  .annotate({ description: 'Creates an image.' })
  .annotate({ identifier: 'CreateImageRequest' })

export type CreateImageRequest = Schema.Schema.Type<typeof CreateImageRequestSchema>

export const CreateLineRequestSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED']).annotate({
      description:
        "The category of the line to be created. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence. If you do not specify a value for `category`, but specify a value for `line_category`, then the specified `line_category` value is used. If you do not specify either, then STRAIGHT is used.",
    }),
  ),
  elementProperties: Schema.optionalKey(
    PageElementPropertiesSchema.annotate({ description: 'The element properties for the line.' }),
  ),
  lineCategory: Schema.optionalKey(
    Schema.Literals(['STRAIGHT', 'BENT', 'CURVED']).annotate({
      description:
        "The category of the line to be created. *Deprecated*: use `category` instead. The exact line type created is determined based on the category and how it's routed to connect to other page elements. If you specify both a `category` and a `line_category`, the `category` takes precedence.",
      jsonSchemaDeprecated: true,
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
    }),
  ),
})
  .annotate({ description: 'Creates a line.' })
  .annotate({ identifier: 'CreateLineRequest' })

export type CreateLineRequest = Schema.Schema.Type<typeof CreateLineRequestSchema>

export const TableCellLocationSchema = Schema.Struct({
  columnIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The 0-based column index.' }),
  ),
  rowIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The 0-based row index.' }),
  ),
})
  .annotate({ description: 'A location of a single table cell within a table.' })
  .annotate({ identifier: 'TableCellLocation' })

export type TableCellLocation = Schema.Schema.Type<typeof TableCellLocationSchema>

export const RangeSchema = Schema.Struct({
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The optional zero-based index of the end of the collection. Required for `FIXED_RANGE` ranges.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The optional zero-based index of the beginning of the collection. Required for `FIXED_RANGE` and `FROM_START_INDEX` ranges.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['RANGE_TYPE_UNSPECIFIED', 'FIXED_RANGE', 'FROM_START_INDEX', 'ALL']).annotate({
      description: 'The type of range.',
    }),
  ),
})
  .annotate({
    description:
      'Specifies a contiguous range of an indexed collection, such as characters in text.',
  })
  .annotate({ identifier: 'Range' })

export type Range = Schema.Schema.Type<typeof RangeSchema>

export const CreateParagraphBulletsRequestSchema = Schema.Struct({
  bulletPreset: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The kinds of bullet glyphs to be used. Defaults to the `BULLET_DISC_CIRCLE_SQUARE` preset.',
    }),
  ),
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The optional table cell location if the text to be modified is in a table cell. If present, the object_id must refer to a table.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the shape or table containing the text to add bullets to.',
    }),
  ),
  textRange: Schema.optionalKey(
    RangeSchema.annotate({
      description:
        'The range of text to apply the bullet presets to, based on TextElement indexes.',
    }),
  ),
})
  .annotate({
    description:
      'Creates bullets for all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  })
  .annotate({ identifier: 'CreateParagraphBulletsRequest' })

export type CreateParagraphBulletsRequest = Schema.Schema.Type<
  typeof CreateParagraphBulletsRequestSchema
>

export const CreateShapeRequestSchema = Schema.Struct({
  elementProperties: Schema.optionalKey(
    PageElementPropertiesSchema.annotate({ description: 'The element properties for the shape.' }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
    }),
  ),
  shapeType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The shape type.' }),
  ),
})
  .annotate({ description: 'Creates a new shape.' })
  .annotate({ identifier: 'CreateShapeRequest' })

export type CreateShapeRequest = Schema.Schema.Type<typeof CreateShapeRequestSchema>

export const CreateSheetsChartRequestSchema = Schema.Struct({
  chartId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the specific chart in the Google Sheets spreadsheet.',
    }),
  ),
  elementProperties: Schema.optionalKey(
    PageElementPropertiesSchema.annotate({
      description:
        'The element properties for the chart. When the aspect ratio of the provided size does not match the chart aspect ratio, the chart is scaled and centered with respect to the size in order to maintain aspect ratio. The provided transform is applied after this operation.',
    }),
  ),
  linkingMode: Schema.optionalKey(
    Schema.Literals(['NOT_LINKED_IMAGE', 'LINKED']).annotate({
      description:
        'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-supplied object ID. If specified, the ID must be unique among all pages and page elements in the presentation. The ID should start with a word character [a-zA-Z0-9_] and then followed by any number of the following characters [a-zA-Z0-9_-:]. The length of the ID should not be less than 5 or greater than 50. If empty, a unique identifier will be generated.',
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Google Sheets spreadsheet that contains the chart. You might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).',
    }),
  ),
})
  .annotate({
    description:
      'Creates an embedded Google Sheets chart. NOTE: Chart creation requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, drive.file, or drive OAuth scopes.',
  })
  .annotate({ identifier: 'CreateSheetsChartRequest' })

export type CreateSheetsChartRequest = Schema.Schema.Type<typeof CreateSheetsChartRequestSchema>

export const PlaceholderSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the placeholder. If the same placeholder types are present in the same page, they would have different index values.',
    }),
  ),
  parentObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The object ID of this shape's parent placeholder. If unset, the parent placeholder shape does not exist, so the shape does not inherit properties from any other shape.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the placeholder.' }),
  ),
})
  .annotate({
    description: 'The placeholder information that uniquely identifies a placeholder shape.',
  })
  .annotate({ identifier: 'Placeholder' })

export type Placeholder = Schema.Schema.Type<typeof PlaceholderSchema>

export const LayoutPlaceholderIdMappingSchema = Schema.Struct({
  layoutPlaceholder: Schema.optionalKey(
    PlaceholderSchema.annotate({
      description:
        'The placeholder on a layout that will be applied to a slide. Only type and index are needed. For example, a predefined `TITLE_AND_BODY` layout may usually have a TITLE placeholder with index 0 and a BODY placeholder with index 0.',
    }),
  ),
  layoutPlaceholderObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the placeholder on a layout that will be applied to a slide.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-supplied object ID for the placeholder identified above that to be created onto a slide. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
    }),
  ),
})
  .annotate({
    description:
      'The user-specified ID mapping for a placeholder that will be created on a slide from a specified layout.',
  })
  .annotate({ identifier: 'LayoutPlaceholderIdMapping' })

export type LayoutPlaceholderIdMapping = Schema.Schema.Type<typeof LayoutPlaceholderIdMappingSchema>

export const LayoutReferenceSchema = Schema.Struct({
  layoutId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Layout ID: the object ID of one of the layouts in the presentation.',
    }),
  ),
  predefinedLayout: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Predefined layout.' }),
  ),
})
  .annotate({
    description:
      'Slide layout reference. This may reference either: - A predefined layout - One of the layouts in the presentation.',
  })
  .annotate({ identifier: 'LayoutReference' })

export type LayoutReference = Schema.Schema.Type<typeof LayoutReferenceSchema>

export const CreateSlideRequestSchema = Schema.Struct({
  insertionIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The optional zero-based index indicating where to insert the slides. If you don't specify an index, the slide is created at the end.",
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The ID length must be between 5 and 50 characters, inclusive. If you don't specify an ID, a unique one is generated.",
    }),
  ),
  placeholderIdMappings: Schema.optionalKey(
    Schema.Array(LayoutPlaceholderIdMappingSchema).annotate({
      description:
        'An optional list of object ID mappings from the placeholder(s) on the layout to the placeholders that are created on the slide from the specified layout. Can only be used when `slide_layout_reference` is specified.',
    }),
  ),
  slideLayoutReference: Schema.optionalKey(
    LayoutReferenceSchema.annotate({
      description:
        "Layout reference of the slide to be inserted, based on the *current master*, which is one of the following: - The master of the previous slide index. - The master of the first slide, if the insertion_index is zero. - The first master in the presentation, if there are no slides. If the LayoutReference is not found in the current master, a 400 bad request error is returned. If you don't specify a layout reference, the slide uses the predefined `BLANK` layout.",
    }),
  ),
})
  .annotate({ description: 'Creates a slide.' })
  .annotate({ identifier: 'CreateSlideRequest' })

export type CreateSlideRequest = Schema.Schema.Type<typeof CreateSlideRequestSchema>

export const CreateTableRequestSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of columns in the table.',
    }),
  ),
  elementProperties: Schema.optionalKey(
    PageElementPropertiesSchema.annotate({
      description:
        'The element properties for the table. The table will be created at the provided size, subject to a minimum size. If no size is provided, the table will be automatically sized. Table transforms must have a scale of 1 and no shear components. If no transform is provided, the table will be centered on the page.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of rows in the table.' }),
  ),
})
  .annotate({ description: 'Creates a new table.' })
  .annotate({ identifier: 'CreateTableRequest' })

export type CreateTableRequest = Schema.Schema.Type<typeof CreateTableRequestSchema>

export const CreateVideoRequestSchema = Schema.Struct({
  elementProperties: Schema.optionalKey(
    PageElementPropertiesSchema.annotate({
      description:
        "The element properties for the video. The PageElementProperties.size property is optional. If you don't specify a size, a default size is chosen by the server. The PageElementProperties.transform property is optional. The transform must not have shear components. If you don't specify a transform, the video will be placed at the top left corner of the page.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The video source's unique identifier for this video. e.g. For YouTube video https://www.youtube.com/watch?v=7U3axjORYZ0, the ID is 7U3axjORYZ0. For a Google Drive video https://drive.google.com/file/d/1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q the ID is 1xCgQLFTJi5_Xl8DgW_lcUYq5e-q6Hi5Q. To access a Google Drive video file, you might need to add a resource key to the HTTP header for a subset of old files. For more information, see [Access link-shared files using resource keys](https://developers.google.com/drive/api/v3/resource-keys).",
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-supplied object ID. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['SOURCE_UNSPECIFIED', 'YOUTUBE', 'DRIVE']).annotate({
      description: 'The video source.',
    }),
  ),
})
  .annotate({
    description:
      'Creates a video. NOTE: Creating a video from Google Drive requires that the requesting app have at least one of the drive, drive.readonly, or drive.file OAuth scopes.',
  })
  .annotate({ identifier: 'CreateVideoRequest' })

export type CreateVideoRequest = Schema.Schema.Type<typeof CreateVideoRequestSchema>

export const DeleteObjectRequestSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID of the page or page element to delete. If after a delete operation a group contains only 1 or no page elements, the group is also deleted. If a placeholder is deleted on a layout, any empty inheriting placeholders are also deleted.',
    }),
  ),
})
  .annotate({
    description: 'Deletes an object, either pages or page elements, from the presentation.',
  })
  .annotate({ identifier: 'DeleteObjectRequest' })

export type DeleteObjectRequest = Schema.Schema.Type<typeof DeleteObjectRequestSchema>

export const DeleteParagraphBulletsRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The optional table cell location if the text to be modified is in a table cell. If present, the object_id must refer to a table.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID of the shape or table containing the text to delete bullets from.',
    }),
  ),
  textRange: Schema.optionalKey(
    RangeSchema.annotate({
      description: 'The range of text to delete bullets from, based on TextElement indexes.',
    }),
  ),
})
  .annotate({
    description:
      'Deletes bullets from all of the paragraphs that overlap with the given text index range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  })
  .annotate({ identifier: 'DeleteParagraphBulletsRequest' })

export type DeleteParagraphBulletsRequest = Schema.Schema.Type<
  typeof DeleteParagraphBulletsRequestSchema
>

export const DeleteTableColumnRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The reference table cell location from which a column will be deleted. The column this cell spans will be deleted. If this is a merged cell, multiple columns will be deleted. If no columns remain in the table after this deletion, the whole table is deleted.',
    }),
  ),
  tableObjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The table to delete columns from.' }),
  ),
})
  .annotate({ description: 'Deletes a column from a table.' })
  .annotate({ identifier: 'DeleteTableColumnRequest' })

export type DeleteTableColumnRequest = Schema.Schema.Type<typeof DeleteTableColumnRequestSchema>

export const DeleteTableRowRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The reference table cell location from which a row will be deleted. The row this cell spans will be deleted. If this is a merged cell, multiple rows will be deleted. If no rows remain in the table after this deletion, the whole table is deleted.',
    }),
  ),
  tableObjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The table to delete rows from.' }),
  ),
})
  .annotate({ description: 'Deletes a row from a table.' })
  .annotate({ identifier: 'DeleteTableRowRequest' })

export type DeleteTableRowRequest = Schema.Schema.Type<typeof DeleteTableRowRequestSchema>

export const DeleteTextRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The optional table cell location if the text is to be deleted from a table cell. If present, the object_id must refer to a table.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the shape or table from which the text will be deleted.',
    }),
  ),
  textRange: Schema.optionalKey(
    RangeSchema.annotate({
      description:
        'The range of text to delete, based on TextElement indexes. There is always an implicit newline character at the end of a shape\'s or table cell\'s text that cannot be deleted. `Range.Type.ALL` will use the correct bounds, but care must be taken when specifying explicit bounds for range types `FROM_START_INDEX` and `FIXED_RANGE`. For example, if the text is "ABC", followed by an implicit newline, then the maximum value is 2 for `text_range.start_index` and 3 for `text_range.end_index`. Deleting text that crosses a paragraph boundary may result in changes to paragraph styles and lists as the two paragraphs are merged. Ranges that include only one code unit of a surrogate pair are expanded to include both code units.',
    }),
  ),
})
  .annotate({ description: 'Deletes text from a shape or a table cell.' })
  .annotate({ identifier: 'DeleteTextRequest' })

export type DeleteTextRequest = Schema.Schema.Type<typeof DeleteTextRequestSchema>

export const DuplicateObjectRequestSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the object to duplicate.' }),
  ),
  objectIds: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "The object being duplicated may contain other objects, for example when duplicating a slide or a group page element. This map defines how the IDs of duplicated objects are generated: the keys are the IDs of the original objects and its values are the IDs that will be assigned to the corresponding duplicate object. The ID of the source object's duplicate may be specified in this map as well, using the same value of the `object_id` field as a key and the newly desired ID as the value. All keys must correspond to existing IDs in the presentation. All values must be unique in the presentation and must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the new ID must not be less than 5 or greater than 50. If any IDs of source objects are omitted from the map, a new random ID will be assigned. If the map is empty or unset, all duplicate objects will receive a new random ID.",
    }),
  ),
})
  .annotate({
    description:
      'Duplicates a slide or page element. When duplicating a slide, the duplicate slide will be created immediately following the specified slide. When duplicating a page element, the duplicate will be placed on the same page at the same position as the original.',
  })
  .annotate({ identifier: 'DuplicateObjectRequest' })

export type DuplicateObjectRequest = Schema.Schema.Type<typeof DuplicateObjectRequestSchema>

export const GroupObjectsRequestSchema = Schema.Struct({
  childrenObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The object IDs of the objects to group. Only page elements can be grouped. There should be at least two page elements on the same page that are not already in another group. Some page elements, such as videos, tables and placeholders cannot be grouped.',
    }),
  ),
  groupObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-supplied object ID for the group to be created. If you specify an ID, it must be unique among all pages and page elements in the presentation. The ID must start with an alphanumeric character or an underscore (matches regex `[a-zA-Z0-9_]`); remaining characters may include those as well as a hyphen or colon (matches regex `[a-zA-Z0-9_-:]`). The length of the ID must not be less than 5 or greater than 50. If you don't specify an ID, a unique one is generated.",
    }),
  ),
})
  .annotate({
    description:
      'Groups objects to create an object group. For example, groups PageElements to create a Group on the same page as all the children.',
  })
  .annotate({ identifier: 'GroupObjectsRequest' })

export type GroupObjectsRequest = Schema.Schema.Type<typeof GroupObjectsRequestSchema>

export const InsertTableColumnsRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The reference table cell location from which columns will be inserted. A new column will be inserted to the left (or right) of the column where the reference cell is. If the reference cell is a merged cell, a new column will be inserted to the left (or right) of the merged cell.',
    }),
  ),
  insertRight: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to insert new columns to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
    }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of columns to be inserted. Maximum 20 per request.',
    }),
  ),
  tableObjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The table to insert columns into.' }),
  ),
})
  .annotate({
    description:
      'Inserts columns into a table. Other columns in the table will be resized to fit the new column.',
  })
  .annotate({ identifier: 'InsertTableColumnsRequest' })

export type InsertTableColumnsRequest = Schema.Schema.Type<typeof InsertTableColumnsRequestSchema>

export const InsertTableRowsRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The reference table cell location from which rows will be inserted. A new row will be inserted above (or below) the row where the reference cell is. If the reference cell is a merged cell, a new row will be inserted above (or below) the merged cell.',
    }),
  ),
  insertBelow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to insert new rows below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
    }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of rows to be inserted. Maximum 20 per request.',
    }),
  ),
  tableObjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The table to insert rows into.' }),
  ),
})
  .annotate({ description: 'Inserts rows into a table.' })
  .annotate({ identifier: 'InsertTableRowsRequest' })

export type InsertTableRowsRequest = Schema.Schema.Type<typeof InsertTableRowsRequestSchema>

export const InsertTextRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The optional table cell location if the text is to be inserted into a table cell. If present, the object_id must refer to a table.',
    }),
  ),
  insertionIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index where the text will be inserted, in Unicode code units, based on TextElement indexes. The index is zero-based and is computed from the start of the string. The index may be adjusted to prevent insertions inside Unicode grapheme clusters. In these cases, the text will be inserted immediately after the grapheme cluster.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the shape or table where the text will be inserted.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text to be inserted. Inserting a newline character will implicitly create a new ParagraphMarker at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text will be added to the TextRun that exists at the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
    }),
  ),
})
  .annotate({ description: 'Inserts text into a shape or a table cell.' })
  .annotate({ identifier: 'InsertTextRequest' })

export type InsertTextRequest = Schema.Schema.Type<typeof InsertTextRequestSchema>

export const TableRangeSchema = Schema.Struct({
  columnSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The column span of the table range.',
    }),
  ),
  location: Schema.optionalKey(
    TableCellLocationSchema.annotate({ description: 'The starting location of the table range.' }),
  ),
  rowSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The row span of the table range.',
    }),
  ),
})
  .annotate({
    description:
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with location = (0, 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  })
  .annotate({ identifier: 'TableRange' })

export type TableRange = Schema.Schema.Type<typeof TableRangeSchema>

export const MergeTableCellsRequestSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the table.' }),
  ),
  tableRange: Schema.optionalKey(
    TableRangeSchema.annotate({
      description:
        'The table range specifying which cells of the table to merge. Any text in the cells being merged will be concatenated and stored in the upper-left ("head") cell of the range. If the range is non-rectangular (which can occur in some cases where the range covers cells that are already merged), a 400 bad request error is returned.',
    }),
  ),
})
  .annotate({ description: 'Merges cells in a Table.' })
  .annotate({ identifier: 'MergeTableCellsRequest' })

export type MergeTableCellsRequest = Schema.Schema.Type<typeof MergeTableCellsRequestSchema>

export const RefreshSheetsChartRequestSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the chart to refresh.' }),
  ),
})
  .annotate({
    description:
      'Refreshes an embedded Google Sheets chart by replacing it with the latest version of the chart from Google Sheets. NOTE: Refreshing charts requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  })
  .annotate({ identifier: 'RefreshSheetsChartRequest' })

export type RefreshSheetsChartRequest = Schema.Schema.Type<typeof RefreshSheetsChartRequestSchema>

export const SubstringMatchCriteriaSchema = Schema.Struct({
  matchCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text to search for in the shape or table.' }),
  ),
})
  .annotate({
    description: 'A criteria that matches a specific string of text in a shape or table.',
  })
  .annotate({ identifier: 'SubstringMatchCriteria' })

export type SubstringMatchCriteria = Schema.Schema.Type<typeof SubstringMatchCriteriaSchema>

export const ReplaceAllShapesWithImageRequestSchema = Schema.Struct({
  containsText: Schema.optionalKey(
    SubstringMatchCriteriaSchema.annotate({
      description:
        'If set, this request will replace all of the shapes that contain the given text.',
    }),
  ),
  imageReplaceMethod: Schema.optionalKey(
    Schema.Literals(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_INSIDE', 'CENTER_CROP']).annotate({
      description:
        'The image replace method. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence. If you do not specify a value for `image_replace_method`, but specify a value for `replace_method`, then the specified `replace_method` value is used. If you do not specify either, then CENTER_INSIDE is used.',
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length. The URL itself is saved with the image, and exposed via the Image.source_url field.',
    }),
  ),
  pageObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
    }),
  ),
  replaceMethod: Schema.optionalKey(
    Schema.Literals(['CENTER_INSIDE', 'CENTER_CROP']).annotate({
      description:
        'The replace method. *Deprecated*: use `image_replace_method` instead. If you specify both a `replace_method` and an `image_replace_method`, the `image_replace_method` takes precedence.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({
    description:
      'Replaces all shapes that match the given criteria with the provided image. The images replacing the shapes are rectangular after being inserted into the presentation and do not take on the forms of the shapes.',
  })
  .annotate({ identifier: 'ReplaceAllShapesWithImageRequest' })

export type ReplaceAllShapesWithImageRequest = Schema.Schema.Type<
  typeof ReplaceAllShapesWithImageRequestSchema
>

export const ReplaceAllShapesWithSheetsChartRequestSchema = Schema.Struct({
  chartId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the specific chart in the Google Sheets spreadsheet.',
    }),
  ),
  containsText: Schema.optionalKey(
    SubstringMatchCriteriaSchema.annotate({
      description:
        'The criteria that the shapes must match in order to be replaced. The request will replace all of the shapes that contain the given text.',
    }),
  ),
  linkingMode: Schema.optionalKey(
    Schema.Literals(['NOT_LINKED_IMAGE', 'LINKED']).annotate({
      description:
        'The mode with which the chart is linked to the source spreadsheet. When not specified, the chart will be an image that is not linked.',
    }),
  ),
  pageObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes page or a notes master, or if a page with that object ID doesn't exist in the presentation.",
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Google Sheets spreadsheet that contains the chart.',
    }),
  ),
})
  .annotate({
    description:
      'Replaces all shapes that match the given criteria with the provided Google Sheets chart. The chart will be scaled and centered to fit within the bounds of the original shape. NOTE: Replacing shapes with a chart requires at least one of the spreadsheets.readonly, spreadsheets, drive.readonly, or drive OAuth scopes.',
  })
  .annotate({ identifier: 'ReplaceAllShapesWithSheetsChartRequest' })

export type ReplaceAllShapesWithSheetsChartRequest = Schema.Schema.Type<
  typeof ReplaceAllShapesWithSheetsChartRequestSchema
>

export const ReplaceAllTextRequestSchema = Schema.Struct({
  containsText: Schema.optionalKey(
    SubstringMatchCriteriaSchema.annotate({
      description: 'Finds text in a shape matching this substring.',
    }),
  ),
  pageObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "If non-empty, limits the matches to page elements only on the given pages. Returns a 400 bad request error if given the page object ID of a notes master, or if a page with that object ID doesn't exist in the presentation.",
    }),
  ),
  replaceText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text that will replace the matched text.' }),
  ),
})
  .annotate({
    description: 'Replaces all instances of text matching a criteria with replace text.',
  })
  .annotate({ identifier: 'ReplaceAllTextRequest' })

export type ReplaceAllTextRequest = Schema.Schema.Type<typeof ReplaceAllTextRequestSchema>

export const ReplaceImageRequestSchema = Schema.Struct({
  imageObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the existing image that will be replaced. The ID can be retrieved from the response of a get request.',
    }),
  ),
  imageReplaceMethod: Schema.optionalKey(
    Schema.Literals(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_INSIDE', 'CENTER_CROP']).annotate({
      description: 'The replacement method.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The image URL. The image is fetched once at insertion time and a copy is stored for display inside the presentation. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URL can't surpass 2 KB in length. The URL is saved with the image, and exposed through the Image.source_url field.",
    }),
  ),
})
  .annotate({
    description:
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image.',
  })
  .annotate({ identifier: 'ReplaceImageRequest' })

export type ReplaceImageRequest = Schema.Schema.Type<typeof ReplaceImageRequestSchema>

export const RerouteLineRequestSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID of the line to reroute. Only a line with a category indicating it is a "connector" can be rerouted. The start and end connections of the line must be on different page elements.',
    }),
  ),
})
  .annotate({
    description:
      "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
  })
  .annotate({ identifier: 'RerouteLineRequest' })

export type RerouteLineRequest = Schema.Schema.Type<typeof RerouteLineRequestSchema>

export const UngroupObjectsRequestSchema = Schema.Struct({
  objectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The object IDs of the objects to ungroup. Only groups that are not inside other groups can be ungrouped. All the groups should be on the same page. The group itself is deleted. The visual sizes and positions of all the children are preserved.',
    }),
  ),
})
  .annotate({ description: 'Ungroups objects, such as groups.' })
  .annotate({ identifier: 'UngroupObjectsRequest' })

export type UngroupObjectsRequest = Schema.Schema.Type<typeof UngroupObjectsRequestSchema>

export const UnmergeTableCellsRequestSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the table.' }),
  ),
  tableRange: Schema.optionalKey(
    TableRangeSchema.annotate({
      description:
        'The table range specifying which cells of the table to unmerge. All merged cells in this range will be unmerged, and cells that are already unmerged will not be affected. If the range has no merged cells, the request will do nothing. If there is text in any of the merged cells, the text will remain in the upper-left ("head") cell of the resulting block of unmerged cells.',
    }),
  ),
})
  .annotate({ description: 'Unmerges cells in a Table.' })
  .annotate({ identifier: 'UnmergeTableCellsRequest' })

export type UnmergeTableCellsRequest = Schema.Schema.Type<typeof UnmergeTableCellsRequestSchema>

export const CropPropertiesSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The rotation angle of the crop window around its center, in radians. Rotation angle is applied after the offset.',
    }),
  ),
  bottomOffset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The offset specifies the bottom edge of the crop rectangle that is located above the original bounding rectangle bottom edge, relative to the object's original height.",
    }),
  ),
  leftOffset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The offset specifies the left edge of the crop rectangle that is located to the right of the original bounding rectangle left edge, relative to the object's original width.",
    }),
  ),
  rightOffset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The offset specifies the right edge of the crop rectangle that is located to the left of the original bounding rectangle right edge, relative to the object's original width.",
    }),
  ),
  topOffset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The offset specifies the top edge of the crop rectangle that is located below the original bounding rectangle top edge, relative to the object's original height.",
    }),
  ),
})
  .annotate({
    description:
      "The crop properties of an object enclosed in a container. For example, an Image. The crop properties is represented by the offsets of four edges which define a crop rectangle. The offsets are measured in percentage from the corresponding edges of the object's original bounding rectangle towards inside, relative to the object's original dimensions. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the object's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the object's original bounding rectangle. - If the left edge of the crop rectangle is on the right side of its right edge, the object will be flipped horizontally. - If the top edge of the crop rectangle is below its bottom edge, the object will be flipped vertically. - If all offsets and rotation angle is 0, the object is not cropped. After cropping, the content in the crop rectangle will be stretched to fit its container.",
  })
  .annotate({ identifier: 'CropProperties' })

export type CropProperties = Schema.Schema.Type<typeof CropPropertiesSchema>

export const SolidFillSchema = Schema.Struct({
  alpha: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The fraction of this `color` that should be applied to the pixel. That is, the final pixel color is defined by the equation: pixel color = alpha * (color) + (1.0 - alpha) * (background color) This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color.',
    }),
  ),
  color: Schema.optionalKey(
    OpaqueColorSchema.annotate({ description: 'The color value of the solid fill.' }),
  ),
})
  .annotate({
    description:
      'A solid color fill. The page or page element is filled entirely with the specified color value. If any field is unset, its value may be inherited from a parent placeholder if it exists.',
  })
  .annotate({ identifier: 'SolidFill' })

export type SolidFill = Schema.Schema.Type<typeof SolidFillSchema>

export const OutlineFillSchema = Schema.Struct({
  solidFill: Schema.optionalKey(SolidFillSchema.annotate({ description: 'Solid color fill.' })),
})
  .annotate({ description: 'The fill of the outline.' })
  .annotate({ identifier: 'OutlineFill' })

export type OutlineFill = Schema.Schema.Type<typeof OutlineFillSchema>

export const OutlineSchema = Schema.Struct({
  dashStyle: Schema.optionalKey(
    Schema.Literals([
      'DASH_STYLE_UNSPECIFIED',
      'SOLID',
      'DOT',
      'DASH',
      'DASH_DOT',
      'LONG_DASH',
      'LONG_DASH_DOT',
    ]).annotate({ description: 'The dash style of the outline.' }),
  ),
  outlineFill: Schema.optionalKey(
    OutlineFillSchema.annotate({ description: 'The fill of the outline.' }),
  ),
  propertyState: Schema.optionalKey(
    Schema.Literals(['RENDERED', 'NOT_RENDERED', 'INHERIT']).annotate({
      description:
        'The outline property state. Updating the outline on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no outline on a page element, set this field to `NOT_RENDERED`. In this case, any other outline fields set in the same request will be ignored.',
    }),
  ),
  weight: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The thickness of the outline.' }),
  ),
})
  .annotate({
    description:
      'The outline of a PageElement. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  })
  .annotate({ identifier: 'Outline' })

export type Outline = Schema.Schema.Type<typeof OutlineSchema>

export const ColorStopSchema = Schema.Struct({
  alpha: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The alpha value of this color in the gradient band. Defaults to 1.0, fully opaque.',
    }),
  ),
  color: Schema.optionalKey(
    OpaqueColorSchema.annotate({ description: 'The color of the gradient stop.' }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The relative position of the color stop in the gradient band measured in percentage. The value should be in the interval [0.0, 1.0].',
    }),
  ),
})
  .annotate({ description: 'A color and position in a gradient band.' })
  .annotate({ identifier: 'ColorStop' })

export type ColorStop = Schema.Schema.Type<typeof ColorStopSchema>

export const RecolorSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The name of the recolor effect. The name is determined from the `recolor_stops` by matching the gradient against the colors in the page's current color scheme. This property is read-only.",
    }),
  ),
  recolorStops: Schema.optionalKey(
    Schema.Array(ColorStopSchema).annotate({
      description:
        'The recolor effect is represented by a gradient, which is a list of color stops. The colors in the gradient will replace the corresponding colors at the same position in the color palette and apply to the image. This property is read-only.',
    }),
  ),
})
  .annotate({ description: 'A recolor effect applied on an image.' })
  .annotate({ identifier: 'Recolor' })

export type Recolor = Schema.Schema.Type<typeof RecolorSchema>

export const ShadowSchema = Schema.Struct({
  alignment: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The alignment point of the shadow, that sets the origin for translate, scale and skew of the shadow. This property is read-only.',
    }),
  ),
  alpha: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: "The alpha of the shadow's color, from 0.0 to 1.0." }),
  ),
  blurRadius: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The radius of the shadow blur. The larger the radius, the more diffuse the shadow becomes.',
    }),
  ),
  color: Schema.optionalKey(OpaqueColorSchema.annotate({ description: 'The shadow color value.' })),
  propertyState: Schema.optionalKey(
    Schema.Literals(['RENDERED', 'NOT_RENDERED', 'INHERIT']).annotate({
      description:
        'The shadow property state. Updating the shadow on a page element will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no shadow on a page element, set this field to `NOT_RENDERED`. In this case, any other shadow fields set in the same request will be ignored.',
    }),
  ),
  rotateWithShape: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the shadow should rotate with the shape. This property is read-only.',
    }),
  ),
  transform: Schema.optionalKey(
    AffineTransformSchema.annotate({
      description:
        'Transform that encodes the translate, scale, and skew of the shadow, relative to the alignment position.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['SHADOW_TYPE_UNSPECIFIED', 'OUTER']).annotate({
      description: 'The type of the shadow. This property is read-only.',
    }),
  ),
})
  .annotate({
    description:
      'The shadow properties of a page element. If these fields are unset, they may be inherited from a parent placeholder if it exists. If there is no parent, the fields will default to the value used for new page elements created in the Slides editor, which may depend on the page element kind.',
  })
  .annotate({ identifier: 'Shadow' })

export type Shadow = Schema.Schema.Type<typeof ShadowSchema>

export const ImagePropertiesSchema = Schema.Struct({
  brightness: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
    }),
  ),
  contrast: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect. This property is read-only.',
    }),
  ),
  cropProperties: Schema.optionalKey(
    CropPropertiesSchema.annotate({
      description:
        'The crop properties of the image. If not set, the image is not cropped. This property is read-only.',
    }),
  ),
  link: Schema.optionalKey(
    LinkSchema.annotate({
      description: 'The hyperlink destination of the image. If unset, there is no link.',
    }),
  ),
  outline: Schema.optionalKey(
    OutlineSchema.annotate({
      description: 'The outline of the image. If not set, the image has no outline.',
    }),
  ),
  recolor: Schema.optionalKey(
    RecolorSchema.annotate({
      description:
        'The recolor effect of the image. If not set, the image is not recolored. This property is read-only.',
    }),
  ),
  shadow: Schema.optionalKey(
    ShadowSchema.annotate({
      description:
        'The shadow of the image. If not set, the image has no shadow. This property is read-only.',
    }),
  ),
  transparency: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means completely transparent. This property is read-only.',
    }),
  ),
})
  .annotate({ description: 'The properties of the Image.' })
  .annotate({ identifier: 'ImageProperties' })

export type ImageProperties = Schema.Schema.Type<typeof ImagePropertiesSchema>

export const UpdateImagePropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `imageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the image outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  imageProperties: Schema.optionalKey(
    ImagePropertiesSchema.annotate({ description: 'The image properties to update.' }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the image the updates are applied to.',
    }),
  ),
})
  .annotate({ description: 'Update the properties of an Image.' })
  .annotate({ identifier: 'UpdateImagePropertiesRequest' })

export type UpdateImagePropertiesRequest = Schema.Schema.Type<
  typeof UpdateImagePropertiesRequestSchema
>

export const UpdateLineCategoryRequestSchema = Schema.Struct({
  lineCategory: Schema.optionalKey(
    Schema.Literals(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED']).annotate({
      description:
        "The line category to update to. The exact line type is determined based on the category to update to and how it's routed to connect to other page elements.",
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID of the line the update is applied to. Only a line with a category indicating it is a "connector" can be updated. The line may be rerouted after updating its category.',
    }),
  ),
})
  .annotate({ description: 'Updates the category of a line.' })
  .annotate({ identifier: 'UpdateLineCategoryRequest' })

export type UpdateLineCategoryRequest = Schema.Schema.Type<typeof UpdateLineCategoryRequestSchema>

export const LineConnectionSchema = Schema.Struct({
  connectedObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID of the connected page element. Some page elements, such as groups, tables, and lines do not have connection sites and therefore cannot be connected to a connector line.',
    }),
  ),
  connectionSiteIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the connection site on the connected page element. In most cases, it corresponds to the predefined connection site index from the ECMA-376 standard. More information on those connection sites can be found in the description of the "cnx" attribute in section 20.1.9.9 and Annex H. "Predefined DrawingML Shape and Text Geometries" of "Office Open XML File Formats-Fundamentals and Markup Language Reference", part 1 of [ECMA-376 5th edition] (http://www.ecma-international.org/publications/standards/Ecma-376.htm). The position of each connection site can also be viewed from Slides editor.',
    }),
  ),
})
  .annotate({ description: 'The properties for one end of a Line connection.' })
  .annotate({ identifier: 'LineConnection' })

export type LineConnection = Schema.Schema.Type<typeof LineConnectionSchema>

export const LineFillSchema = Schema.Struct({
  solidFill: Schema.optionalKey(SolidFillSchema.annotate({ description: 'Solid color fill.' })),
})
  .annotate({ description: 'The fill of the line.' })
  .annotate({ identifier: 'LineFill' })

export type LineFill = Schema.Schema.Type<typeof LineFillSchema>

export const LinePropertiesSchema = Schema.Struct({
  dashStyle: Schema.optionalKey(
    Schema.Literals([
      'DASH_STYLE_UNSPECIFIED',
      'SOLID',
      'DOT',
      'DASH',
      'DASH_DOT',
      'LONG_DASH',
      'LONG_DASH_DOT',
    ]).annotate({ description: 'The dash style of the line.' }),
  ),
  endArrow: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The style of the arrow at the end of the line.' }),
  ),
  endConnection: Schema.optionalKey(
    LineConnectionSchema.annotate({
      description:
        'The connection at the end of the line. If unset, there is no connection. Only lines with a Type indicating it is a "connector" can have an `end_connection`.',
    }),
  ),
  lineFill: Schema.optionalKey(
    LineFillSchema.annotate({
      description:
        'The fill of the line. The default line fill matches the defaults for new lines created in the Slides editor.',
    }),
  ),
  link: Schema.optionalKey(
    LinkSchema.annotate({
      description: 'The hyperlink destination of the line. If unset, there is no link.',
    }),
  ),
  startArrow: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The style of the arrow at the beginning of the line.' }),
  ),
  startConnection: Schema.optionalKey(
    LineConnectionSchema.annotate({
      description:
        'The connection at the beginning of the line. If unset, there is no connection. Only lines with a Type indicating it is a "connector" can have a `start_connection`.',
    }),
  ),
  weight: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The thickness of the line.' }),
  ),
})
  .annotate({
    description:
      'The properties of the Line. When unset, these fields default to values that match the appearance of new lines created in the Slides editor.',
  })
  .annotate({ identifier: 'LineProperties' })

export type LineProperties = Schema.Schema.Type<typeof LinePropertiesSchema>

export const UpdateLinePropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `lineProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the line solid fill color, set `fields` to `"lineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  lineProperties: Schema.optionalKey(
    LinePropertiesSchema.annotate({ description: 'The line properties to update.' }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the line the update is applied to.' }),
  ),
})
  .annotate({ description: 'Updates the properties of a Line.' })
  .annotate({ identifier: 'UpdateLinePropertiesRequest' })

export type UpdateLinePropertiesRequest = Schema.Schema.Type<
  typeof UpdateLinePropertiesRequestSchema
>

export const UpdatePageElementAltTextRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The updated alt text description of the page element. If unset the existing value will be maintained. The description is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the page element the updates are applied to.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The updated alt text title of the page element. If unset the existing value will be maintained. The title is exposed to screen readers and other accessibility interfaces. Only use human readable values related to the content of the page element.',
    }),
  ),
})
  .annotate({ description: 'Updates the alt text title and/or description of a page element.' })
  .annotate({ identifier: 'UpdatePageElementAltTextRequest' })

export type UpdatePageElementAltTextRequest = Schema.Schema.Type<
  typeof UpdatePageElementAltTextRequestSchema
>

export const UpdatePageElementTransformRequestSchema = Schema.Struct({
  applyMode: Schema.optionalKey(
    Schema.Literals(['APPLY_MODE_UNSPECIFIED', 'RELATIVE', 'ABSOLUTE']).annotate({
      description: 'The apply mode of the transform update.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the page element to update.' }),
  ),
  transform: Schema.optionalKey(
    AffineTransformSchema.annotate({
      description: 'The input transform matrix used to update the page element.',
    }),
  ),
})
  .annotate({
    description:
      'Updates the transform of a page element. Updating the transform of a group will change the absolute transform of the page elements in that group, which can change their visual appearance. See the documentation for PageElement.transform for more details.',
  })
  .annotate({ identifier: 'UpdatePageElementTransformRequest' })

export type UpdatePageElementTransformRequest = Schema.Schema.Type<
  typeof UpdatePageElementTransformRequestSchema
>

export const UpdatePageElementsZOrderRequestSchema = Schema.Struct({
  operation: Schema.optionalKey(
    Schema.Literals([
      'Z_ORDER_OPERATION_UNSPECIFIED',
      'BRING_TO_FRONT',
      'BRING_FORWARD',
      'SEND_BACKWARD',
      'SEND_TO_BACK',
    ]).annotate({
      description:
        'The Z-order operation to apply on the page elements. When applying the operation on multiple page elements, the relative Z-orders within these page elements before the operation is maintained.',
    }),
  ),
  pageElementObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The object IDs of the page elements to update. All the page elements must be on the same page and must not be grouped.',
    }),
  ),
})
  .annotate({
    description:
      'Updates the Z-order of page elements. Z-order is an ordering of the elements on the page from back to front. The page element in the front may cover the elements that are behind it.',
  })
  .annotate({ identifier: 'UpdatePageElementsZOrderRequest' })

export type UpdatePageElementsZOrderRequest = Schema.Schema.Type<
  typeof UpdatePageElementsZOrderRequestSchema
>

export const ThemeColorPairSchema = Schema.Struct({
  color: Schema.optionalKey(
    RgbColorSchema.annotate({
      description: 'The concrete color corresponding to the theme color type above.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the theme color.' }),
  ),
})
  .annotate({
    description: 'A pair mapping a theme color type to the concrete color it represents.',
  })
  .annotate({ identifier: 'ThemeColorPair' })

export type ThemeColorPair = Schema.Schema.Type<typeof ThemeColorPairSchema>

export const ColorSchemeSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Array(ThemeColorPairSchema).annotate({
      description: 'The ThemeColorType and corresponding concrete color pairs.',
    }),
  ),
})
  .annotate({ description: 'The palette of predefined colors for a page.' })
  .annotate({ identifier: 'ColorScheme' })

export type ColorScheme = Schema.Schema.Type<typeof ColorSchemeSchema>

export const StretchedPictureFillSchema = Schema.Struct({
  contentUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Reading the content_url: An URL to a picture with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the picture as the original requester. Access to the picture may be lost if the presentation's sharing settings change. Writing the content_url: The picture is fetched once at insertion time and a copy is stored for display inside the presentation. Pictures must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URL can be at most 2 kB in length.",
    }),
  ),
  size: Schema.optionalKey(
    SizeSchema.annotate({
      description: 'The original size of the picture fill. This field is read-only.',
    }),
  ),
})
  .annotate({
    description:
      'The stretched picture fill. The page or page element is filled entirely with the specified picture. The picture is stretched to fit its container.',
  })
  .annotate({ identifier: 'StretchedPictureFill' })

export type StretchedPictureFill = Schema.Schema.Type<typeof StretchedPictureFillSchema>

export const PageBackgroundFillSchema = Schema.Struct({
  propertyState: Schema.optionalKey(
    Schema.Literals(['RENDERED', 'NOT_RENDERED', 'INHERIT']).annotate({
      description:
        'The background fill property state. Updating the fill on a page will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a page, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
    }),
  ),
  solidFill: Schema.optionalKey(SolidFillSchema.annotate({ description: 'Solid color fill.' })),
  stretchedPictureFill: Schema.optionalKey(
    StretchedPictureFillSchema.annotate({ description: 'Stretched picture fill.' }),
  ),
})
  .annotate({ description: 'The page background fill.' })
  .annotate({ identifier: 'PageBackgroundFill' })

export type PageBackgroundFill = Schema.Schema.Type<typeof PageBackgroundFillSchema>

export const PagePropertiesSchema = Schema.Struct({
  colorScheme: Schema.optionalKey(
    ColorSchemeSchema.annotate({
      description:
        'The color scheme of the page. If unset, the color scheme is inherited from a parent page. If the page has no parent, the color scheme uses a default Slides color scheme, matching the defaults in the Slides editor. Only the concrete colors of the first 12 ThemeColorTypes are editable. In addition, only the color scheme on `Master` pages can be updated. To update the field, a color scheme containing mappings from all the first 12 ThemeColorTypes to their concrete colors must be provided. Colors for the remaining ThemeColorTypes will be ignored.',
    }),
  ),
  pageBackgroundFill: Schema.optionalKey(
    PageBackgroundFillSchema.annotate({
      description:
        'The background fill of the page. If unset, the background fill is inherited from a parent page if it exists. If the page has no parent, then the background fill defaults to the corresponding fill in the Slides editor.',
    }),
  ),
})
  .annotate({
    description:
      'The properties of the Page. The page will inherit properties from the parent page. Depending on the page type the hierarchy is defined in either SlideProperties or LayoutProperties.',
  })
  .annotate({ identifier: 'PageProperties' })

export type PageProperties = Schema.Schema.Type<typeof PagePropertiesSchema>

export const UpdatePagePropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `pageProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the page background solid fill color, set `fields` to `"pageBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the page the update is applied to.' }),
  ),
  pageProperties: Schema.optionalKey(
    PagePropertiesSchema.annotate({ description: 'The page properties to update.' }),
  ),
})
  .annotate({ description: 'Updates the properties of a Page.' })
  .annotate({ identifier: 'UpdatePagePropertiesRequest' })

export type UpdatePagePropertiesRequest = Schema.Schema.Type<
  typeof UpdatePagePropertiesRequestSchema
>

export const ParagraphStyleSchema = Schema.Struct({
  alignment: Schema.optionalKey(
    Schema.Literals(['ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END', 'JUSTIFIED']).annotate({
      description: 'The text alignment for this paragraph.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Literals(['TEXT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT']).annotate({
      description:
        'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since text direction is not inherited.',
    }),
  ),
  indentEnd: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount indentation for the paragraph on the side that corresponds to the end of the text, based on the current text direction. If unset, the value is inherited from the parent.',
    }),
  ),
  indentFirstLine: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of indentation for the start of the first line of the paragraph. If unset, the value is inherited from the parent.',
    }),
  ),
  indentStart: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount indentation for the paragraph on the side that corresponds to the start of the text, based on the current text direction. If unset, the value is inherited from the parent.',
    }),
  ),
  lineSpacing: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
    }),
  ),
  spaceAbove: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of extra space above the paragraph. If unset, the value is inherited from the parent.',
    }),
  ),
  spaceBelow: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of extra space below the paragraph. If unset, the value is inherited from the parent.',
    }),
  ),
  spacingMode: Schema.optionalKey(
    Schema.Literals(['SPACING_MODE_UNSPECIFIED', 'NEVER_COLLAPSE', 'COLLAPSE_LISTS']).annotate({
      description: 'The spacing mode for the paragraph.',
    }),
  ),
})
  .annotate({
    description:
      'Styles that apply to a whole paragraph. If this text is contained in a shape with a parent placeholder, then these paragraph styles may be inherited from the parent. Which paragraph styles are inherited depend on the nesting level of lists: * A paragraph not in a list will inherit its paragraph style from the paragraph at the 0 nesting level of the list inside the parent placeholder. * A paragraph in a list will inherit its paragraph style from the paragraph at its corresponding nesting level of the list inside the parent placeholder. Inherited paragraph styles are represented as unset fields in this message.',
  })
  .annotate({ identifier: 'ParagraphStyle' })

export type ParagraphStyle = Schema.Schema.Type<typeof ParagraphStyleSchema>

export const UpdateParagraphStyleRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The location of the cell in the table containing the paragraph(s) to style. If `object_id` refers to a table, `cell_location` must have a value. Otherwise, it must not.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph alignment, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the shape or table with the text to be styled.',
    }),
  ),
  style: Schema.optionalKey(
    ParagraphStyleSchema.annotate({ description: "The paragraph's style." }),
  ),
  textRange: Schema.optionalKey(
    RangeSchema.annotate({
      description: 'The range of text containing the paragraph(s) to style.',
    }),
  ),
})
  .annotate({
    description:
      'Updates the styling for all of the paragraphs within a Shape or Table that overlap with the given text index range.',
  })
  .annotate({ identifier: 'UpdateParagraphStyleRequest' })

export type UpdateParagraphStyleRequest = Schema.Schema.Type<
  typeof UpdateParagraphStyleRequestSchema
>

export const ShapeBackgroundFillSchema = Schema.Struct({
  propertyState: Schema.optionalKey(
    Schema.Literals(['RENDERED', 'NOT_RENDERED', 'INHERIT']).annotate({
      description:
        'The background fill property state. Updating the fill on a shape will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a shape, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
    }),
  ),
  solidFill: Schema.optionalKey(SolidFillSchema.annotate({ description: 'Solid color fill.' })),
})
  .annotate({ description: 'The shape background fill.' })
  .annotate({ identifier: 'ShapeBackgroundFill' })

export type ShapeBackgroundFill = Schema.Schema.Type<typeof ShapeBackgroundFillSchema>

export const ShapePropertiesSchema = Schema.Struct({
  autofit: Schema.optionalKey(
    AutofitSchema.annotate({
      description:
        'The autofit properties of the shape. This property is only set for shapes that allow text.',
    }),
  ),
  contentAlignment: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_ALIGNMENT_UNSPECIFIED',
      'CONTENT_ALIGNMENT_UNSUPPORTED',
      'TOP',
      'MIDDLE',
      'BOTTOM',
    ]).annotate({
      description:
        'The alignment of the content in the shape. If unspecified, the alignment is inherited from a parent placeholder if it exists. If the shape has no parent, the default alignment matches the alignment for new shapes created in the Slides editor.',
    }),
  ),
  link: Schema.optionalKey(
    LinkSchema.annotate({
      description:
        'The hyperlink destination of the shape. If unset, there is no link. Links are not inherited from parent placeholders.',
    }),
  ),
  outline: Schema.optionalKey(
    OutlineSchema.annotate({
      description:
        'The outline of the shape. If unset, the outline is inherited from a parent placeholder if it exists. If the shape has no parent, then the default outline depends on the shape type, matching the defaults for new shapes created in the Slides editor.',
    }),
  ),
  shadow: Schema.optionalKey(
    ShadowSchema.annotate({
      description:
        'The shadow properties of the shape. If unset, the shadow is inherited from a parent placeholder if it exists. If the shape has no parent, then the default shadow matches the defaults for new shapes created in the Slides editor. This property is read-only.',
    }),
  ),
  shapeBackgroundFill: Schema.optionalKey(
    ShapeBackgroundFillSchema.annotate({
      description:
        'The background fill of the shape. If unset, the background fill is inherited from a parent placeholder if it exists. If the shape has no parent, then the default background fill depends on the shape type, matching the defaults for new shapes created in the Slides editor.',
    }),
  ),
})
  .annotate({
    description:
      'The properties of a Shape. If the shape is a placeholder shape as determined by the placeholder field, then these properties may be inherited from a parent placeholder shape. Determining the rendered value of the property depends on the corresponding property_state field value. Any text autofit settings on the shape are automatically deactivated by requests that can impact how text fits in the shape.',
  })
  .annotate({ identifier: 'ShapeProperties' })

export type ShapeProperties = Schema.Schema.Type<typeof ShapePropertiesSchema>

export const UpdateShapePropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `shapeProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the shape background solid fill color, set `fields` to `"shapeBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the shape the updates are applied to.',
    }),
  ),
  shapeProperties: Schema.optionalKey(
    ShapePropertiesSchema.annotate({ description: 'The shape properties to update.' }),
  ),
})
  .annotate({ description: 'Update the properties of a Shape.' })
  .annotate({ identifier: 'UpdateShapePropertiesRequest' })

export type UpdateShapePropertiesRequest = Schema.Schema.Type<
  typeof UpdateShapePropertiesRequestSchema
>

export const LayoutPropertiesSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the layout.' }),
  ),
  masterObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the master that this layout is based on.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the layout.' })),
})
  .annotate({
    description: 'The properties of Page are only relevant for pages with page_type LAYOUT.',
  })
  .annotate({ identifier: 'LayoutProperties' })

export type LayoutProperties = Schema.Schema.Type<typeof LayoutPropertiesSchema>

export const MasterPropertiesSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the master.' }),
  ),
})
  .annotate({
    description: 'The properties of Page that are only relevant for pages with page_type MASTER.',
  })
  .annotate({ identifier: 'MasterProperties' })

export type MasterProperties = Schema.Schema.Type<typeof MasterPropertiesSchema>

export const NotesPropertiesSchema = Schema.Struct({
  speakerNotesObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID of the shape on this notes page that contains the speaker notes for the corresponding slide. The actual shape may not always exist on the notes page. Inserting text using this object ID will automatically create the shape. In this case, the actual shape may have different object ID. The `GetPresentation` or `GetPage` action will always return the latest object ID.',
    }),
  ),
})
  .annotate({
    description: 'The properties of Page that are only relevant for pages with page_type NOTES.',
  })
  .annotate({ identifier: 'NotesProperties' })

export type NotesProperties = Schema.Schema.Type<typeof NotesPropertiesSchema>

export const ImageSchema = Schema.Struct({
  contentUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An URL to an image with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
    }),
  ),
  imageProperties: Schema.optionalKey(
    ImagePropertiesSchema.annotate({ description: 'The properties of the image.' }),
  ),
  placeholder: Schema.optionalKey(
    PlaceholderSchema.annotate({
      description:
        'Placeholders are page elements that inherit from corresponding placeholders on layouts and masters. If set, the image is a placeholder image and any inherited properties can be resolved by looking at the parent placeholder identified by the Placeholder.parent_object_id field.',
    }),
  ),
  sourceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source URL is the URL used to insert the image. The source URL can be empty.',
    }),
  ),
})
  .annotate({ description: 'A PageElement kind representing an image.' })
  .annotate({ identifier: 'Image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const LineSchema = Schema.Struct({
  lineCategory: Schema.optionalKey(
    Schema.Literals(['LINE_CATEGORY_UNSPECIFIED', 'STRAIGHT', 'BENT', 'CURVED']).annotate({
      description:
        'The category of the line. It matches the `category` specified in CreateLineRequest, and can be updated with UpdateLineCategoryRequest.',
    }),
  ),
  lineProperties: Schema.optionalKey(
    LinePropertiesSchema.annotate({ description: 'The properties of the line.' }),
  ),
  lineType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the line.' }),
  ),
})
  .annotate({
    description:
      'A PageElement kind representing a non-connector line, straight connector, curved connector, or bent connector.',
  })
  .annotate({ identifier: 'Line' })

export type Line = Schema.Schema.Type<typeof LineSchema>

export const NestingLevelSchema = Schema.Struct({
  bulletStyle: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The style of a bullet at this level of nesting.' }),
  ),
})
  .annotate({
    description:
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  })
  .annotate({ identifier: 'NestingLevel' })

export type NestingLevel = Schema.Schema.Type<typeof NestingLevelSchema>

export const ListSchema = Schema.Struct({
  listId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the list.' })),
  nestingLevel: Schema.optionalKey(
    Schema.Record(Schema.String, NestingLevelSchema).annotate({
      description:
        'A map of nesting levels to the properties of bullets at the associated level. A list has at most nine levels of nesting, so the possible values for the keys of this map are 0 through 8, inclusive.',
    }),
  ),
})
  .annotate({
    description:
      "A List describes the look and feel of bullets belonging to paragraphs associated with a list. A paragraph that is part of a list has an implicit reference to that list's ID.",
  })
  .annotate({ identifier: 'List' })

export type List = Schema.Schema.Type<typeof ListSchema>

export const BulletSchema = Schema.Struct({
  bulletStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description: 'The paragraph specific text style applied to this bullet.',
    }),
  ),
  glyph: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rendered bullet glyph for this paragraph.' }),
  ),
  listId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the list this paragraph belongs to.' }),
  ),
  nestingLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The nesting level of this paragraph in the list.',
    }),
  ),
})
  .annotate({ description: 'Describes the bullet of a paragraph.' })
  .annotate({ identifier: 'Bullet' })

export type Bullet = Schema.Schema.Type<typeof BulletSchema>

export const ParagraphMarkerSchema = Schema.Struct({
  bullet: Schema.optionalKey(
    BulletSchema.annotate({
      description:
        'The bullet for this paragraph. If not present, the paragraph does not belong to a list.',
    }),
  ),
  style: Schema.optionalKey(
    ParagraphStyleSchema.annotate({ description: "The paragraph's style" }),
  ),
})
  .annotate({ description: 'A TextElement kind that represents the beginning of a new paragraph.' })
  .annotate({ identifier: 'ParagraphMarker' })

export type ParagraphMarker = Schema.Schema.Type<typeof ParagraphMarkerSchema>

export const TextRunSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String.annotate({ description: 'The text of this run.' })),
  style: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The styling applied to this run.' }),
  ),
})
  .annotate({
    description: 'A TextElement kind that represents a run of text that all has the same styling.',
  })
  .annotate({ identifier: 'TextRun' })

export type TextRun = Schema.Schema.Type<typeof TextRunSchema>

export const TextElementSchema = Schema.Struct({
  autoText: Schema.optionalKey(
    AutoTextSchema.annotate({
      description:
        'A TextElement representing a spot in the text that is dynamically replaced with content that can change over time.',
    }),
  ),
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based end index of this text element, exclusive, in Unicode code units.',
    }),
  ),
  paragraphMarker: Schema.optionalKey(
    ParagraphMarkerSchema.annotate({
      description:
        "A marker representing the beginning of a new paragraph. The `start_index` and `end_index` of this TextElement represent the range of the paragraph. Other TextElements with an index range contained inside this paragraph's range are considered to be part of this paragraph. The range of indices of two separate paragraphs will never overlap.",
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based start index of this text element, in Unicode code units.',
    }),
  ),
  textRun: Schema.optionalKey(
    TextRunSchema.annotate({
      description:
        'A TextElement representing a run of text where all of the characters in the run have the same TextStyle. The `start_index` and `end_index` of TextRuns will always be fully contained in the index range of a single `paragraph_marker` TextElement. In other words, a TextRun will never span multiple paragraphs.',
    }),
  ),
})
  .annotate({
    description:
      'A TextElement describes the content of a range of indices in the text content of a Shape or TableCell.',
  })
  .annotate({ identifier: 'TextElement' })

export type TextElement = Schema.Schema.Type<typeof TextElementSchema>

export const TextContentSchema = Schema.Struct({
  lists: Schema.optionalKey(
    Schema.Record(Schema.String, ListSchema).annotate({
      description: 'The bulleted lists contained in this text, keyed by list ID.',
    }),
  ),
  textElements: Schema.optionalKey(
    Schema.Array(TextElementSchema).annotate({
      description:
        'The text contents broken down into its component parts, including styling information. This property is read-only.',
    }),
  ),
})
  .annotate({
    description:
      'The general text content. The text must reside in a compatible shape (e.g. text box or rectangle) or a table cell in a page.',
  })
  .annotate({ identifier: 'TextContent' })

export type TextContent = Schema.Schema.Type<typeof TextContentSchema>

export const ShapeSchema = Schema.Struct({
  placeholder: Schema.optionalKey(
    PlaceholderSchema.annotate({
      description:
        'Placeholders are page elements that inherit from corresponding placeholders on layouts and masters. If set, the shape is a placeholder shape and any inherited properties can be resolved by looking at the parent placeholder identified by the Placeholder.parent_object_id field.',
    }),
  ),
  shapeProperties: Schema.optionalKey(
    ShapePropertiesSchema.annotate({ description: 'The properties of the shape.' }),
  ),
  shapeType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the shape.' }),
  ),
  text: Schema.optionalKey(
    TextContentSchema.annotate({ description: 'The text content of the shape.' }),
  ),
})
  .annotate({
    description:
      'A PageElement kind representing a generic shape that does not have a more specific classification.',
  })
  .annotate({ identifier: 'Shape' })

export type Shape = Schema.Schema.Type<typeof ShapeSchema>

export const SheetsChartPropertiesSchema = Schema.Struct({
  chartImageProperties: Schema.optionalKey(
    ImagePropertiesSchema.annotate({ description: 'The properties of the embedded chart image.' }),
  ),
})
  .annotate({ description: 'The properties of the SheetsChart.' })
  .annotate({ identifier: 'SheetsChartProperties' })

export type SheetsChartProperties = Schema.Schema.Type<typeof SheetsChartPropertiesSchema>

export const SheetsChartSchema = Schema.Struct({
  chartId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The ID of the specific chart in the Google Sheets spreadsheet that is embedded.',
    }),
  ),
  contentUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of an image of the embedded chart, with a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change.",
    }),
  ),
  sheetsChartProperties: Schema.optionalKey(
    SheetsChartPropertiesSchema.annotate({ description: 'The properties of the Sheets chart.' }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Google Sheets spreadsheet that contains the source chart.',
    }),
  ),
})
  .annotate({
    description: 'A PageElement kind representing a linked chart embedded from Google Sheets.',
  })
  .annotate({ identifier: 'SheetsChart' })

export type SheetsChart = Schema.Schema.Type<typeof SheetsChartSchema>

export const TableBorderFillSchema = Schema.Struct({
  solidFill: Schema.optionalKey(SolidFillSchema.annotate({ description: 'Solid fill.' })),
})
  .annotate({ description: 'The fill of the border.' })
  .annotate({ identifier: 'TableBorderFill' })

export type TableBorderFill = Schema.Schema.Type<typeof TableBorderFillSchema>

export const TableBorderPropertiesSchema = Schema.Struct({
  dashStyle: Schema.optionalKey(
    Schema.Literals([
      'DASH_STYLE_UNSPECIFIED',
      'SOLID',
      'DOT',
      'DASH',
      'DASH_DOT',
      'LONG_DASH',
      'LONG_DASH_DOT',
    ]).annotate({ description: 'The dash style of the border.' }),
  ),
  tableBorderFill: Schema.optionalKey(
    TableBorderFillSchema.annotate({ description: 'The fill of the table border.' }),
  ),
  weight: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The thickness of the border.' }),
  ),
})
  .annotate({ description: 'The border styling properties of the TableBorderCell.' })
  .annotate({ identifier: 'TableBorderProperties' })

export type TableBorderProperties = Schema.Schema.Type<typeof TableBorderPropertiesSchema>

export const TableBorderCellSchema = Schema.Struct({
  location: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description: 'The location of the border within the border table.',
    }),
  ),
  tableBorderProperties: Schema.optionalKey(
    TableBorderPropertiesSchema.annotate({ description: 'The border properties.' }),
  ),
})
  .annotate({ description: 'The properties of each border cell.' })
  .annotate({ identifier: 'TableBorderCell' })

export type TableBorderCell = Schema.Schema.Type<typeof TableBorderCellSchema>

export const TableBorderRowSchema = Schema.Struct({
  tableBorderCells: Schema.optionalKey(
    Schema.Array(TableBorderCellSchema).annotate({
      description:
        "Properties of each border cell. When a border's adjacent table cells are merged, it is not included in the response.",
    }),
  ),
})
  .annotate({ description: 'Contents of each border row in a table.' })
  .annotate({ identifier: 'TableBorderRow' })

export type TableBorderRow = Schema.Schema.Type<typeof TableBorderRowSchema>

export const TableColumnPropertiesSchema = Schema.Struct({
  columnWidth: Schema.optionalKey(DimensionSchema.annotate({ description: 'Width of a column.' })),
})
  .annotate({ description: 'Properties of each column in a table.' })
  .annotate({ identifier: 'TableColumnProperties' })

export type TableColumnProperties = Schema.Schema.Type<typeof TableColumnPropertiesSchema>

export const TableCellBackgroundFillSchema = Schema.Struct({
  propertyState: Schema.optionalKey(
    Schema.Literals(['RENDERED', 'NOT_RENDERED', 'INHERIT']).annotate({
      description:
        'The background fill property state. Updating the fill on a table cell will implicitly update this field to `RENDERED`, unless another value is specified in the same request. To have no fill on a table cell, set this field to `NOT_RENDERED`. In this case, any other fill fields set in the same request will be ignored.',
    }),
  ),
  solidFill: Schema.optionalKey(SolidFillSchema.annotate({ description: 'Solid color fill.' })),
})
  .annotate({ description: 'The table cell background fill.' })
  .annotate({ identifier: 'TableCellBackgroundFill' })

export type TableCellBackgroundFill = Schema.Schema.Type<typeof TableCellBackgroundFillSchema>

export const TableCellPropertiesSchema = Schema.Struct({
  contentAlignment: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_ALIGNMENT_UNSPECIFIED',
      'CONTENT_ALIGNMENT_UNSUPPORTED',
      'TOP',
      'MIDDLE',
      'BOTTOM',
    ]).annotate({
      description:
        'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Slides editor.',
    }),
  ),
  tableCellBackgroundFill: Schema.optionalKey(
    TableCellBackgroundFillSchema.annotate({
      description:
        'The background fill of the table cell. The default fill matches the fill for newly created table cells in the Slides editor.',
    }),
  ),
})
  .annotate({ description: 'The properties of the TableCell.' })
  .annotate({ identifier: 'TableCellProperties' })

export type TableCellProperties = Schema.Schema.Type<typeof TableCellPropertiesSchema>

export const TableCellSchema = Schema.Struct({
  columnSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Column span of the cell.' }),
  ),
  location: Schema.optionalKey(
    TableCellLocationSchema.annotate({ description: 'The location of the cell within the table.' }),
  ),
  rowSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Row span of the cell.' }),
  ),
  tableCellProperties: Schema.optionalKey(
    TableCellPropertiesSchema.annotate({ description: 'The properties of the table cell.' }),
  ),
  text: Schema.optionalKey(
    TextContentSchema.annotate({ description: 'The text content of the cell.' }),
  ),
})
  .annotate({ description: 'Properties and contents of each table cell.' })
  .annotate({ identifier: 'TableCell' })

export type TableCell = Schema.Schema.Type<typeof TableCellSchema>

export const TableRowPropertiesSchema = Schema.Struct({
  minRowHeight: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        "Minimum height of the row. The row will be rendered in the Slides editor at a height equal to or greater than this value in order to show all the text in the row's cell(s).",
    }),
  ),
})
  .annotate({ description: 'Properties of each row in a table.' })
  .annotate({ identifier: 'TableRowProperties' })

export type TableRowProperties = Schema.Schema.Type<typeof TableRowPropertiesSchema>

export const TableRowSchema = Schema.Struct({
  rowHeight: Schema.optionalKey(DimensionSchema.annotate({ description: 'Height of a row.' })),
  tableCells: Schema.optionalKey(
    Schema.Array(TableCellSchema).annotate({
      description:
        'Properties and contents of each cell. Cells that span multiple columns are represented only once with a column_span greater than 1. As a result, the length of this collection does not always match the number of columns of the entire table.',
    }),
  ),
  tableRowProperties: Schema.optionalKey(
    TableRowPropertiesSchema.annotate({ description: 'Properties of the row.' }),
  ),
})
  .annotate({ description: 'Properties and contents of each row in a table.' })
  .annotate({ identifier: 'TableRow' })

export type TableRow = Schema.Schema.Type<typeof TableRowSchema>

export const TableSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of columns in the table.',
    }),
  ),
  horizontalBorderRows: Schema.optionalKey(
    Schema.Array(TableBorderRowSchema).annotate({
      description:
        "Properties of horizontal cell borders. A table's horizontal cell borders are represented as a grid. The grid has one more row than the number of rows in the table and the same number of columns as the table. For example, if the table is 3 x 3, its horizontal borders will be represented as a grid with 4 rows and 3 columns.",
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of rows in the table.' }),
  ),
  tableColumns: Schema.optionalKey(
    Schema.Array(TableColumnPropertiesSchema).annotate({
      description: 'Properties of each column.',
    }),
  ),
  tableRows: Schema.optionalKey(
    Schema.Array(TableRowSchema).annotate({
      description:
        'Properties and contents of each row. Cells that span multiple rows are contained in only one of these rows and have a row_span greater than 1.',
    }),
  ),
  verticalBorderRows: Schema.optionalKey(
    Schema.Array(TableBorderRowSchema).annotate({
      description:
        "Properties of vertical cell borders. A table's vertical cell borders are represented as a grid. The grid has the same number of rows as the table and one more column than the number of columns in the table. For example, if the table is 3 x 3, its vertical borders will be represented as a grid with 3 rows and 4 columns.",
    }),
  ),
})
  .annotate({ description: 'A PageElement kind representing a table.' })
  .annotate({ identifier: 'Table' })

export type Table = Schema.Schema.Type<typeof TableSchema>

export const VideoPropertiesSchema = Schema.Struct({
  autoPlay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to enable video autoplay when the page is displayed in present mode. Defaults to false.',
    }),
  ),
  end: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        "The time at which to end playback, measured in seconds from the beginning of the video. If set, the end time should be after the start time. If not set or if you set this to a value that exceeds the video's length, the video will be played until its end.",
    }),
  ),
  mute: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to mute the audio during video playback. Defaults to false.',
    }),
  ),
  outline: Schema.optionalKey(
    OutlineSchema.annotate({
      description:
        'The outline of the video. The default outline matches the defaults for new videos created in the Slides editor.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        "The time at which to start playback, measured in seconds from the beginning of the video. If set, the start time should be before the end time. If you set this to a value that exceeds the video's length in seconds, the video will be played from the last second. If not set, the video will be played from the beginning.",
    }),
  ),
})
  .annotate({ description: 'The properties of the Video.' })
  .annotate({ identifier: 'VideoProperties' })

export type VideoProperties = Schema.Schema.Type<typeof VideoPropertiesSchema>

export const VideoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The video source's unique identifier for this video." }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['SOURCE_UNSPECIFIED', 'YOUTUBE', 'DRIVE']).annotate({
      description: 'The video source.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An URL to a video. The URL is valid as long as the source video exists and sharing settings do not change.',
    }),
  ),
  videoProperties: Schema.optionalKey(
    VideoPropertiesSchema.annotate({ description: 'The properties of the video.' }),
  ),
})
  .annotate({ description: 'A PageElement kind representing a video.' })
  .annotate({ identifier: 'Video' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const WordArtSchema = Schema.Struct({
  renderedText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text rendered as word art.' }),
  ),
})
  .annotate({ description: 'A PageElement kind representing word art.' })
  .annotate({ identifier: 'WordArt' })

export type WordArt = Schema.Schema.Type<typeof WordArtSchema>

type PageElementType = {
  description?: string
  elementGroup?: Schema.Schema.Type<typeof GroupSchema>
  image?: Schema.Schema.Type<typeof ImageSchema>
  line?: Schema.Schema.Type<typeof LineSchema>
  objectId?: string
  shape?: Schema.Schema.Type<typeof ShapeSchema>
  sheetsChart?: Schema.Schema.Type<typeof SheetsChartSchema>
  size?: Schema.Schema.Type<typeof SizeSchema>
  table?: Schema.Schema.Type<typeof TableSchema>
  title?: string
  transform?: Schema.Schema.Type<typeof AffineTransformSchema>
  video?: Schema.Schema.Type<typeof VideoSchema>
  wordArt?: Schema.Schema.Type<typeof WordArtSchema>
}

export const PageElementSchema: Schema.Codec<PageElementType, unknown> = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the page element. Combined with title to display alt text. The field is not supported for Group elements.',
    }),
  ),
  elementGroup: Schema.optionalKey(
    Schema.suspend(() => GroupSchema).annotate({
      description: 'A collection of page elements joined as a single unit.',
    }),
  ),
  image: Schema.optionalKey(ImageSchema.annotate({ description: 'An image page element.' })),
  line: Schema.optionalKey(LineSchema.annotate({ description: 'A line page element.' })),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID for this page element. Object IDs used by google.apps.slides.v1.Page and google.apps.slides.v1.PageElement share the same namespace.',
    }),
  ),
  shape: Schema.optionalKey(ShapeSchema.annotate({ description: 'A generic shape.' })),
  sheetsChart: Schema.optionalKey(
    SheetsChartSchema.annotate({
      description:
        'A linked chart embedded from Google Sheets. Unlinked charts are represented as images.',
    }),
  ),
  size: Schema.optionalKey(SizeSchema.annotate({ description: 'The size of the page element.' })),
  table: Schema.optionalKey(TableSchema.annotate({ description: 'A table page element.' })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the page element. Combined with description to display alt text. The field is not supported for Group elements.',
    }),
  ),
  transform: Schema.optionalKey(
    AffineTransformSchema.annotate({
      description:
        "The transform of the page element. The visual appearance of the page element is determined by its absolute transform. To compute the absolute transform, preconcatenate a page element's transform with the transforms of all of its parent groups. If the page element is not in a group, its absolute transform is the same as the value in this field. The initial transform for the newly created Group is always the identity transform.",
    }),
  ),
  video: Schema.optionalKey(VideoSchema.annotate({ description: 'A video page element.' })),
  wordArt: Schema.optionalKey(WordArtSchema.annotate({ description: 'A word art page element.' })),
})
  .annotate({ description: 'A visual element rendered on a page.' })
  .annotate({ identifier: 'PageElement' })

export type PageElement = Schema.Schema.Type<typeof PageElementSchema>

type GroupType = { children?: readonly Schema.Schema.Type<typeof PageElementSchema>[] }

export const GroupSchema: Schema.Codec<GroupType, unknown> = Schema.Struct({
  children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PageElementSchema)).annotate({
      description: 'The collection of elements in the group. The minimum size of a group is 2.',
    }),
  ),
})
  .annotate({ description: 'A PageElement kind representing a joined collection of PageElements.' })
  .annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

type SlidePropertiesType = {
  isSkipped?: boolean
  layoutObjectId?: string
  masterObjectId?: string
  notesPage?: Schema.Schema.Type<typeof PageSchema>
}

export const SlidePropertiesSchema: Schema.Codec<SlidePropertiesType, unknown> = Schema.Struct({
  isSkipped: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the slide is skipped in the presentation mode. Defaults to false.',
    }),
  ),
  layoutObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID of the layout that this slide is based on. This property is read-only.',
    }),
  ),
  masterObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID of the master that this slide is based on. This property is read-only.',
    }),
  ),
  notesPage: Schema.optionalKey(
    Schema.suspend(() => PageSchema).annotate({
      description:
        'The notes page that this slide is associated with. It defines the visual appearance of a notes page when printing or exporting slides with speaker notes. A notes page inherits properties from the notes master. The placeholder shape with type BODY on the notes page contains the speaker notes for this slide. The ID of this shape is identified by the speakerNotesObjectId field. The notes page is read-only except for the text content and styles of the speaker notes shape. This property is read-only.',
    }),
  ),
})
  .annotate({
    description: 'The properties of Page that are only relevant for pages with page_type SLIDE.',
  })
  .annotate({ identifier: 'SlideProperties' })

export type SlideProperties = Schema.Schema.Type<typeof SlidePropertiesSchema>

type PageType = {
  layoutProperties?: Schema.Schema.Type<typeof LayoutPropertiesSchema>
  masterProperties?: Schema.Schema.Type<typeof MasterPropertiesSchema>
  notesProperties?: Schema.Schema.Type<typeof NotesPropertiesSchema>
  objectId?: string
  pageElements?: readonly Schema.Schema.Type<typeof PageElementSchema>[]
  pageProperties?: Schema.Schema.Type<typeof PagePropertiesSchema>
  pageType?: 'SLIDE' | 'MASTER' | 'LAYOUT' | 'NOTES' | 'NOTES_MASTER'
  revisionId?: string
  slideProperties?: Schema.Schema.Type<typeof SlidePropertiesSchema>
}

export const PageSchema: Schema.Codec<PageType, unknown> = Schema.Struct({
  layoutProperties: Schema.optionalKey(
    LayoutPropertiesSchema.annotate({
      description: 'Layout specific properties. Only set if page_type = LAYOUT.',
    }),
  ),
  masterProperties: Schema.optionalKey(
    MasterPropertiesSchema.annotate({
      description: 'Master specific properties. Only set if page_type = MASTER.',
    }),
  ),
  notesProperties: Schema.optionalKey(
    NotesPropertiesSchema.annotate({
      description: 'Notes specific properties. Only set if page_type = NOTES.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object ID for this page. Object IDs used by Page and PageElement share the same namespace.',
    }),
  ),
  pageElements: Schema.optionalKey(
    Schema.Array(PageElementSchema).annotate({
      description: 'The page elements rendered on the page.',
    }),
  ),
  pageProperties: Schema.optionalKey(
    PagePropertiesSchema.annotate({ description: 'The properties of the page.' }),
  ),
  pageType: Schema.optionalKey(
    Schema.Literals(['SLIDE', 'MASTER', 'LAYOUT', 'NOTES', 'NOTES_MASTER']).annotate({
      description: 'The type of the page.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
    }),
  ),
  slideProperties: Schema.optionalKey(
    Schema.suspend(() => SlidePropertiesSchema).annotate({
      description: 'Slide specific properties. Only set if page_type = SLIDE.',
    }),
  ),
})
  .annotate({ description: 'A page in a presentation.' })
  .annotate({ identifier: 'Page' })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const UpdateSlidePropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root \'slideProperties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update whether a slide is skipped, set `fields` to `"isSkipped"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the slide the update is applied to.' }),
  ),
  slideProperties: Schema.optionalKey(
    SlidePropertiesSchema.annotate({ description: 'The slide properties to update.' }),
  ),
})
  .annotate({ description: 'Updates the properties of a Slide.' })
  .annotate({ identifier: 'UpdateSlidePropertiesRequest' })

export type UpdateSlidePropertiesRequest = Schema.Schema.Type<
  typeof UpdateSlidePropertiesRequestSchema
>

export const UpdateSlidesPositionRequestSchema = Schema.Struct({
  insertionIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index where the slides should be inserted, based on the slide arrangement before the move takes place. Must be between zero and the number of slides in the presentation, inclusive.',
    }),
  ),
  slideObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of the slides in the presentation that should be moved. The slides in this list must be in existing presentation order, without duplicates.',
    }),
  ),
})
  .annotate({ description: 'Updates the position of slides in the presentation.' })
  .annotate({ identifier: 'UpdateSlidesPositionRequest' })

export type UpdateSlidesPositionRequest = Schema.Schema.Type<
  typeof UpdateSlidesPositionRequestSchema
>

export const UpdateTableBorderPropertiesRequestSchema = Schema.Struct({
  borderPosition: Schema.optionalKey(
    Schema.Literals([
      'ALL',
      'BOTTOM',
      'INNER',
      'INNER_HORIZONTAL',
      'INNER_VERTICAL',
      'LEFT',
      'OUTER',
      'RIGHT',
      'TOP',
    ]).annotate({
      description:
        'The border position in the table range the updates should apply to. If a border position is not specified, the updates will apply to all borders in the table range.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `tableBorderProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table border solid fill color, set `fields` to `"tableBorderFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the table.' }),
  ),
  tableBorderProperties: Schema.optionalKey(
    TableBorderPropertiesSchema.annotate({ description: 'The table border properties to update.' }),
  ),
  tableRange: Schema.optionalKey(
    TableRangeSchema.annotate({
      description:
        'The table range representing the subset of the table to which the updates are applied. If a table range is not specified, the updates will apply to the entire table.',
    }),
  ),
})
  .annotate({ description: 'Updates the properties of the table borders in a Table.' })
  .annotate({ identifier: 'UpdateTableBorderPropertiesRequest' })

export type UpdateTableBorderPropertiesRequest = Schema.Schema.Type<
  typeof UpdateTableBorderPropertiesRequestSchema
>

export const UpdateTableCellPropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `tableCellProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background solid fill color, set `fields` to `"tableCellBackgroundFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the table.' }),
  ),
  tableCellProperties: Schema.optionalKey(
    TableCellPropertiesSchema.annotate({ description: 'The table cell properties to update.' }),
  ),
  tableRange: Schema.optionalKey(
    TableRangeSchema.annotate({
      description:
        'The table range representing the subset of the table to which the updates are applied. If a table range is not specified, the updates will apply to the entire table.',
    }),
  ),
})
  .annotate({ description: 'Update the properties of a TableCell.' })
  .annotate({ identifier: 'UpdateTableCellPropertiesRequest' })

export type UpdateTableCellPropertiesRequest = Schema.Schema.Type<
  typeof UpdateTableCellPropertiesRequestSchema
>

export const UpdateTableColumnPropertiesRequestSchema = Schema.Struct({
  columnIndices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The list of zero-based indices specifying which columns to update. If no indices are provided, all columns in the table will be updated.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"column_width"`. If \'"column_width"\' is included in the field mask but the property is left unset, the column width will default to 406,400 EMU (32 points).',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the table.' }),
  ),
  tableColumnProperties: Schema.optionalKey(
    TableColumnPropertiesSchema.annotate({
      description:
        'The table column properties to update. If the value of `table_column_properties#column_width` in the request is less than 406,400 EMU (32 points), a 400 bad request error is returned.',
    }),
  ),
})
  .annotate({ description: 'Updates the properties of a Table column.' })
  .annotate({ identifier: 'UpdateTableColumnPropertiesRequest' })

export type UpdateTableColumnPropertiesRequest = Schema.Schema.Type<
  typeof UpdateTableColumnPropertiesRequestSchema
>

export const UpdateTableRowPropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `tableRowProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`. If \'"min_row_height"\' is included in the field mask but the property is left unset, the minimum row height will default to 0.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the table.' }),
  ),
  rowIndices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The list of zero-based indices specifying which rows to update. If no indices are provided, all rows in the table will be updated.',
    }),
  ),
  tableRowProperties: Schema.optionalKey(
    TableRowPropertiesSchema.annotate({ description: 'The table row properties to update.' }),
  ),
})
  .annotate({ description: 'Updates the properties of a Table row.' })
  .annotate({ identifier: 'UpdateTableRowPropertiesRequest' })

export type UpdateTableRowPropertiesRequest = Schema.Schema.Type<
  typeof UpdateTableRowPropertiesRequestSchema
>

export const UpdateTextStyleRequestSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The location of the cell in the table containing the text to style. If `object_id` refers to a table, `cell_location` must have a value. Otherwise, it must not.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the shape or table with the text to be styled.',
    }),
  ),
  style: Schema.optionalKey(
    TextStyleSchema.annotate({
      description:
        'The style(s) to set on the text. If the value for a particular style matches that of the parent, that style will be set to inherit. Certain text style changes may cause other changes meant to mirror the behavior of the Slides editor. See the documentation of TextStyle for more information.',
    }),
  ),
  textRange: Schema.optionalKey(
    RangeSchema.annotate({
      description:
        "The range of text to style. The range may be extended to include adjacent newlines. If the range fully contains a paragraph belonging to a list, the paragraph's bullet is also updated with the matching text style.",
    }),
  ),
})
  .annotate({ description: 'Update the styling of text in a Shape or Table.' })
  .annotate({ identifier: 'UpdateTextStyleRequest' })

export type UpdateTextStyleRequest = Schema.Schema.Type<typeof UpdateTextStyleRequestSchema>

export const UpdateVideoPropertiesRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `videoProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the video outline color, set `fields` to `"outline.outlineFill.solidFill.color"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object ID of the video the updates are applied to.',
    }),
  ),
  videoProperties: Schema.optionalKey(
    VideoPropertiesSchema.annotate({ description: 'The video properties to update.' }),
  ),
})
  .annotate({ description: 'Update the properties of a Video.' })
  .annotate({ identifier: 'UpdateVideoPropertiesRequest' })

export type UpdateVideoPropertiesRequest = Schema.Schema.Type<
  typeof UpdateVideoPropertiesRequestSchema
>

export const RequestSchema = Schema.Struct({
  createImage: Schema.optionalKey(
    CreateImageRequestSchema.annotate({ description: 'Creates an image.' }),
  ),
  createLine: Schema.optionalKey(
    CreateLineRequestSchema.annotate({ description: 'Creates a line.' }),
  ),
  createParagraphBullets: Schema.optionalKey(
    CreateParagraphBulletsRequestSchema.annotate({
      description: 'Creates bullets for paragraphs.',
    }),
  ),
  createShape: Schema.optionalKey(
    CreateShapeRequestSchema.annotate({ description: 'Creates a new shape.' }),
  ),
  createSheetsChart: Schema.optionalKey(
    CreateSheetsChartRequestSchema.annotate({
      description: 'Creates an embedded Google Sheets chart.',
    }),
  ),
  createSlide: Schema.optionalKey(
    CreateSlideRequestSchema.annotate({ description: 'Creates a new slide.' }),
  ),
  createTable: Schema.optionalKey(
    CreateTableRequestSchema.annotate({ description: 'Creates a new table.' }),
  ),
  createVideo: Schema.optionalKey(
    CreateVideoRequestSchema.annotate({ description: 'Creates a video.' }),
  ),
  deleteObject: Schema.optionalKey(
    DeleteObjectRequestSchema.annotate({
      description: 'Deletes a page or page element from the presentation.',
    }),
  ),
  deleteParagraphBullets: Schema.optionalKey(
    DeleteParagraphBulletsRequestSchema.annotate({
      description: 'Deletes bullets from paragraphs.',
    }),
  ),
  deleteTableColumn: Schema.optionalKey(
    DeleteTableColumnRequestSchema.annotate({ description: 'Deletes a column from a table.' }),
  ),
  deleteTableRow: Schema.optionalKey(
    DeleteTableRowRequestSchema.annotate({ description: 'Deletes a row from a table.' }),
  ),
  deleteText: Schema.optionalKey(
    DeleteTextRequestSchema.annotate({ description: 'Deletes text from a shape or a table cell.' }),
  ),
  duplicateObject: Schema.optionalKey(
    DuplicateObjectRequestSchema.annotate({ description: 'Duplicates a slide or page element.' }),
  ),
  groupObjects: Schema.optionalKey(
    GroupObjectsRequestSchema.annotate({ description: 'Groups objects, such as page elements.' }),
  ),
  insertTableColumns: Schema.optionalKey(
    InsertTableColumnsRequestSchema.annotate({ description: 'Inserts columns into a table.' }),
  ),
  insertTableRows: Schema.optionalKey(
    InsertTableRowsRequestSchema.annotate({ description: 'Inserts rows into a table.' }),
  ),
  insertText: Schema.optionalKey(
    InsertTextRequestSchema.annotate({ description: 'Inserts text into a shape or table cell.' }),
  ),
  mergeTableCells: Schema.optionalKey(
    MergeTableCellsRequestSchema.annotate({ description: 'Merges cells in a Table.' }),
  ),
  refreshSheetsChart: Schema.optionalKey(
    RefreshSheetsChartRequestSchema.annotate({ description: 'Refreshes a Google Sheets chart.' }),
  ),
  replaceAllShapesWithImage: Schema.optionalKey(
    ReplaceAllShapesWithImageRequestSchema.annotate({
      description: 'Replaces all shapes matching some criteria with an image.',
    }),
  ),
  replaceAllShapesWithSheetsChart: Schema.optionalKey(
    ReplaceAllShapesWithSheetsChartRequestSchema.annotate({
      description: 'Replaces all shapes matching some criteria with a Google Sheets chart.',
    }),
  ),
  replaceAllText: Schema.optionalKey(
    ReplaceAllTextRequestSchema.annotate({
      description: 'Replaces all instances of specified text.',
    }),
  ),
  replaceImage: Schema.optionalKey(
    ReplaceImageRequestSchema.annotate({
      description: 'Replaces an existing image with a new image.',
    }),
  ),
  rerouteLine: Schema.optionalKey(
    RerouteLineRequestSchema.annotate({
      description:
        "Reroutes a line such that it's connected at the two closest connection sites on the connected page elements.",
    }),
  ),
  ungroupObjects: Schema.optionalKey(
    UngroupObjectsRequestSchema.annotate({ description: 'Ungroups objects, such as groups.' }),
  ),
  unmergeTableCells: Schema.optionalKey(
    UnmergeTableCellsRequestSchema.annotate({ description: 'Unmerges cells in a Table.' }),
  ),
  updateImageProperties: Schema.optionalKey(
    UpdateImagePropertiesRequestSchema.annotate({
      description: 'Updates the properties of an Image.',
    }),
  ),
  updateLineCategory: Schema.optionalKey(
    UpdateLineCategoryRequestSchema.annotate({ description: 'Updates the category of a line.' }),
  ),
  updateLineProperties: Schema.optionalKey(
    UpdateLinePropertiesRequestSchema.annotate({
      description: 'Updates the properties of a Line.',
    }),
  ),
  updatePageElementAltText: Schema.optionalKey(
    UpdatePageElementAltTextRequestSchema.annotate({
      description: 'Updates the alt text title and/or description of a page element.',
    }),
  ),
  updatePageElementTransform: Schema.optionalKey(
    UpdatePageElementTransformRequestSchema.annotate({
      description: 'Updates the transform of a page element.',
    }),
  ),
  updatePageElementsZOrder: Schema.optionalKey(
    UpdatePageElementsZOrderRequestSchema.annotate({
      description: 'Updates the Z-order of page elements.',
    }),
  ),
  updatePageProperties: Schema.optionalKey(
    UpdatePagePropertiesRequestSchema.annotate({
      description: 'Updates the properties of a Page.',
    }),
  ),
  updateParagraphStyle: Schema.optionalKey(
    UpdateParagraphStyleRequestSchema.annotate({
      description: 'Updates the styling of paragraphs within a Shape or Table.',
    }),
  ),
  updateShapeProperties: Schema.optionalKey(
    UpdateShapePropertiesRequestSchema.annotate({
      description: 'Updates the properties of a Shape.',
    }),
  ),
  updateSlideProperties: Schema.optionalKey(
    UpdateSlidePropertiesRequestSchema.annotate({
      description: 'Updates the properties of a Slide',
    }),
  ),
  updateSlidesPosition: Schema.optionalKey(
    UpdateSlidesPositionRequestSchema.annotate({
      description: 'Updates the position of a set of slides in the presentation.',
    }),
  ),
  updateTableBorderProperties: Schema.optionalKey(
    UpdateTableBorderPropertiesRequestSchema.annotate({
      description: 'Updates the properties of the table borders in a Table.',
    }),
  ),
  updateTableCellProperties: Schema.optionalKey(
    UpdateTableCellPropertiesRequestSchema.annotate({
      description: 'Updates the properties of a TableCell.',
    }),
  ),
  updateTableColumnProperties: Schema.optionalKey(
    UpdateTableColumnPropertiesRequestSchema.annotate({
      description: 'Updates the properties of a Table column.',
    }),
  ),
  updateTableRowProperties: Schema.optionalKey(
    UpdateTableRowPropertiesRequestSchema.annotate({
      description: 'Updates the properties of a Table row.',
    }),
  ),
  updateTextStyle: Schema.optionalKey(
    UpdateTextStyleRequestSchema.annotate({
      description: 'Updates the styling of text within a Shape or Table.',
    }),
  ),
  updateVideoProperties: Schema.optionalKey(
    UpdateVideoPropertiesRequestSchema.annotate({
      description: 'Updates the properties of a Video.',
    }),
  ),
})
  .annotate({ description: 'A single kind of update to apply to a presentation.' })
  .annotate({ identifier: 'Request' })

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const WriteControlSchema = Schema.Struct({
  requiredRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The revision ID of the presentation required for the write request. If specified and the required revision ID doesn't match the presentation's current revision ID, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.",
    }),
  ),
})
  .annotate({ description: 'Provides control over how write requests are executed.' })
  .annotate({ identifier: 'WriteControl' })

export type WriteControl = Schema.Schema.Type<typeof WriteControlSchema>

export const BatchUpdatePresentationRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(RequestSchema).annotate({
      description: 'A list of updates to apply to the presentation.',
    }),
  ),
  writeControl: Schema.optionalKey(
    WriteControlSchema.annotate({
      description: 'Provides control over how write requests are executed.',
    }),
  ),
})
  .annotate({ description: 'Request message for PresentationsService.BatchUpdatePresentation.' })
  .annotate({ identifier: 'BatchUpdatePresentationRequest' })

export type BatchUpdatePresentationRequest = Schema.Schema.Type<
  typeof BatchUpdatePresentationRequestSchema
>

export const CreateImageResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the created image.' }),
  ),
})
  .annotate({ description: 'The result of creating an image.' })
  .annotate({ identifier: 'CreateImageResponse' })

export type CreateImageResponse = Schema.Schema.Type<typeof CreateImageResponseSchema>

export const CreateLineResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the created line.' }),
  ),
})
  .annotate({ description: 'The result of creating a line.' })
  .annotate({ identifier: 'CreateLineResponse' })

export type CreateLineResponse = Schema.Schema.Type<typeof CreateLineResponseSchema>

export const CreateShapeResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the created shape.' }),
  ),
})
  .annotate({ description: 'The result of creating a shape.' })
  .annotate({ identifier: 'CreateShapeResponse' })

export type CreateShapeResponse = Schema.Schema.Type<typeof CreateShapeResponseSchema>

export const CreateSheetsChartResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the created chart.' }),
  ),
})
  .annotate({ description: 'The result of creating an embedded Google Sheets chart.' })
  .annotate({ identifier: 'CreateSheetsChartResponse' })

export type CreateSheetsChartResponse = Schema.Schema.Type<typeof CreateSheetsChartResponseSchema>

export const CreateSlideResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the created slide.' }),
  ),
})
  .annotate({ description: 'The result of creating a slide.' })
  .annotate({ identifier: 'CreateSlideResponse' })

export type CreateSlideResponse = Schema.Schema.Type<typeof CreateSlideResponseSchema>

export const CreateTableResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the created table.' }),
  ),
})
  .annotate({ description: 'The result of creating a table.' })
  .annotate({ identifier: 'CreateTableResponse' })

export type CreateTableResponse = Schema.Schema.Type<typeof CreateTableResponseSchema>

export const CreateVideoResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the created video.' }),
  ),
})
  .annotate({ description: 'The result of creating a video.' })
  .annotate({ identifier: 'CreateVideoResponse' })

export type CreateVideoResponse = Schema.Schema.Type<typeof CreateVideoResponseSchema>

export const DuplicateObjectResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the new duplicate object.' }),
  ),
})
  .annotate({ description: 'The response of duplicating an object.' })
  .annotate({ identifier: 'DuplicateObjectResponse' })

export type DuplicateObjectResponse = Schema.Schema.Type<typeof DuplicateObjectResponseSchema>

export const GroupObjectsResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the created group.' }),
  ),
})
  .annotate({ description: 'The result of grouping objects.' })
  .annotate({ identifier: 'GroupObjectsResponse' })

export type GroupObjectsResponse = Schema.Schema.Type<typeof GroupObjectsResponseSchema>

export const ReplaceAllShapesWithImageResponseSchema = Schema.Struct({
  occurrencesChanged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of shapes replaced with images.',
    }),
  ),
})
  .annotate({ description: 'The result of replacing shapes with an image.' })
  .annotate({ identifier: 'ReplaceAllShapesWithImageResponse' })

export type ReplaceAllShapesWithImageResponse = Schema.Schema.Type<
  typeof ReplaceAllShapesWithImageResponseSchema
>

export const ReplaceAllShapesWithSheetsChartResponseSchema = Schema.Struct({
  occurrencesChanged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of shapes replaced with charts.',
    }),
  ),
})
  .annotate({ description: 'The result of replacing shapes with a Google Sheets chart.' })
  .annotate({ identifier: 'ReplaceAllShapesWithSheetsChartResponse' })

export type ReplaceAllShapesWithSheetsChartResponse = Schema.Schema.Type<
  typeof ReplaceAllShapesWithSheetsChartResponseSchema
>

export const ReplaceAllTextResponseSchema = Schema.Struct({
  occurrencesChanged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of occurrences changed by replacing all text.',
    }),
  ),
})
  .annotate({ description: 'The result of replacing text.' })
  .annotate({ identifier: 'ReplaceAllTextResponse' })

export type ReplaceAllTextResponse = Schema.Schema.Type<typeof ReplaceAllTextResponseSchema>

export const ResponseSchema = Schema.Struct({
  createImage: Schema.optionalKey(
    CreateImageResponseSchema.annotate({ description: 'The result of creating an image.' }),
  ),
  createLine: Schema.optionalKey(
    CreateLineResponseSchema.annotate({ description: 'The result of creating a line.' }),
  ),
  createShape: Schema.optionalKey(
    CreateShapeResponseSchema.annotate({ description: 'The result of creating a shape.' }),
  ),
  createSheetsChart: Schema.optionalKey(
    CreateSheetsChartResponseSchema.annotate({
      description: 'The result of creating a Google Sheets chart.',
    }),
  ),
  createSlide: Schema.optionalKey(
    CreateSlideResponseSchema.annotate({ description: 'The result of creating a slide.' }),
  ),
  createTable: Schema.optionalKey(
    CreateTableResponseSchema.annotate({ description: 'The result of creating a table.' }),
  ),
  createVideo: Schema.optionalKey(
    CreateVideoResponseSchema.annotate({ description: 'The result of creating a video.' }),
  ),
  duplicateObject: Schema.optionalKey(
    DuplicateObjectResponseSchema.annotate({ description: 'The result of duplicating an object.' }),
  ),
  groupObjects: Schema.optionalKey(
    GroupObjectsResponseSchema.annotate({ description: 'The result of grouping objects.' }),
  ),
  replaceAllShapesWithImage: Schema.optionalKey(
    ReplaceAllShapesWithImageResponseSchema.annotate({
      description: 'The result of replacing all shapes matching some criteria with an image.',
    }),
  ),
  replaceAllShapesWithSheetsChart: Schema.optionalKey(
    ReplaceAllShapesWithSheetsChartResponseSchema.annotate({
      description:
        'The result of replacing all shapes matching some criteria with a Google Sheets chart.',
    }),
  ),
  replaceAllText: Schema.optionalKey(
    ReplaceAllTextResponseSchema.annotate({ description: 'The result of replacing text.' }),
  ),
})
  .annotate({ description: 'A single response from an update.' })
  .annotate({ identifier: 'Response' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const BatchUpdatePresentationResponseSchema = Schema.Struct({
  presentationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The presentation the updates were applied to.' }),
  ),
  replies: Schema.optionalKey(
    Schema.Array(ResponseSchema).annotate({
      description:
        'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
    }),
  ),
  writeControl: Schema.optionalKey(
    WriteControlSchema.annotate({
      description: 'The updated write control after applying the request.',
    }),
  ),
})
  .annotate({ description: 'Response message from a batch update.' })
  .annotate({ identifier: 'BatchUpdatePresentationResponse' })

export type BatchUpdatePresentationResponse = Schema.Schema.Type<
  typeof BatchUpdatePresentationResponseSchema
>

export const PresentationSchema = Schema.Struct({
  layouts: Schema.optionalKey(
    Schema.Array(PageSchema).annotate({
      description:
        'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the presentation, as an IETF BCP 47 language tag.',
    }),
  ),
  masters: Schema.optionalKey(
    Schema.Array(PageSchema).annotate({
      description:
        'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
    }),
  ),
  notesMaster: Schema.optionalKey(
    PageSchema.annotate({
      description:
        'The notes master in the presentation. It serves three purposes: - Placeholder shapes on a notes master contain the default text styles and shape properties of all placeholder shapes on notes pages. Specifically, a `SLIDE_IMAGE` placeholder shape contains the slide thumbnail, and a `BODY` placeholder shape contains the speaker notes. - The notes master page properties define the common page properties inherited by all notes pages. - Any other shapes on the notes master appear on all notes pages. The notes master is read-only.',
    }),
  ),
  pageSize: Schema.optionalKey(
    SizeSchema.annotate({ description: 'The size of pages in the presentation.' }),
  ),
  presentationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the presentation.' }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
    }),
  ),
  slides: Schema.optionalKey(
    Schema.Array(PageSchema).annotate({
      description:
        'The slides in the presentation. A slide inherits properties from a slide layout.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the presentation.' }),
  ),
})
  .annotate({ description: 'A Google Slides presentation.' })
  .annotate({ identifier: 'Presentation' })

export type Presentation = Schema.Schema.Type<typeof PresentationSchema>

export const ThumbnailSchema = Schema.Struct({
  contentUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The content URL of the thumbnail image. The URL to the image has a default lifetime of 30 minutes. This URL is tagged with the account of the requester. Anyone with the URL effectively accesses the image as the original requester. Access to the image may be lost if the presentation's sharing settings change. The mime type of the thumbnail image is the same as specified in the `GetPageThumbnailRequest`.",
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The positive height in pixels of the thumbnail image.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The positive width in pixels of the thumbnail image.',
    }),
  ),
})
  .annotate({ description: 'The thumbnail of a page.' })
  .annotate({ identifier: 'Thumbnail' })

export type Thumbnail = Schema.Schema.Type<typeof ThumbnailSchema>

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
