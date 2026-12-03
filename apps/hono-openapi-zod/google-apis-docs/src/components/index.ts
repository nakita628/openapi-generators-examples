import { resolver } from 'hono-openapi'
import * as z from 'zod'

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

export const ColorSchema = z
  .object({
    rgbColor: RgbColorSchema.meta({ description: 'The RGB color value.' }).exactOptional(),
  })
  .meta({ description: 'A solid color.' })
  .meta({ ref: 'Color' })

export type Color = z.infer<typeof ColorSchema>

export const OptionalColorSchema = z
  .object({
    color: ColorSchema.meta({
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
      .enum(['UNIT_UNSPECIFIED', 'PT'])
      .meta({ description: 'The units for magnitude.' })
      .exactOptional(),
  })
  .meta({ description: 'A magnitude in a single direction in the specified units.' })
  .meta({ ref: 'Dimension' })

export type Dimension = z.infer<typeof DimensionSchema>

export const LinkSchema = z
  .object({
    bookmarkId: z
      .string()
      .meta({ description: 'The ID of a bookmark in this document.' })
      .exactOptional(),
    headingId: z
      .string()
      .meta({ description: 'The ID of a heading in this document.' })
      .exactOptional(),
    url: z.string().meta({ description: 'An external URL.' }).exactOptional(),
  })
  .meta({
    description: 'A reference to another portion of a document or an external URL resource.',
  })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const WeightedFontFamilySchema = z
  .object({
    fontFamily: z
      .string()
      .meta({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Docs or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
      })
      .exactOptional(),
    weight: z
      .int32()
      .meta({
        description:
          'The weight of the font. This field can have any value that\'s a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. The default value is `400` ("normal"). The font weight makes up just one component of the rendered font weight. A combination of the `weight` and the text style\'s resolved `bold` value determine the rendered weight, after accounting for inheritance: * If the text is bold and the weight is less than `400`, the rendered weight is 400. * If the text is bold and the weight is greater than or equal to `400` but is less than `700`, the rendered weight is `700`. * If the weight is greater than or equal to `700`, the rendered weight is equal to the weight. * If the text is not bold, the rendered weight is equal to the weight.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a font family and weight of text.' })
  .meta({ ref: 'WeightedFontFamily' })

export type WeightedFontFamily = z.infer<typeof WeightedFontFamilySchema>

export const TextStyleSchema = z
  .object({
    backgroundColor: OptionalColorSchema.meta({
      description:
        'The background color of the text. If set, the color is either an RGB color or transparent, depending on the `color` field.',
    }).exactOptional(),
    baselineOffset: z
      .enum(['BASELINE_OFFSET_UNSPECIFIED', 'NONE', 'SUPERSCRIPT', 'SUBSCRIPT'])
      .meta({
        description:
          "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. Changes in this field don't affect the `font_size`.",
      })
      .exactOptional(),
    bold: z
      .boolean()
      .meta({ description: 'Whether or not the text is rendered as bold.' })
      .exactOptional(),
    fontSize: DimensionSchema.meta({ description: "The size of the text's font." }).exactOptional(),
    foregroundColor: OptionalColorSchema.meta({
      description:
        'The foreground color of the text. If set, the color is either an RGB color or transparent, depending on the `color` field.',
    }).exactOptional(),
    italic: z
      .boolean()
      .meta({ description: 'Whether or not the text is italicized.' })
      .exactOptional(),
    link: LinkSchema.meta({
      description:
        'The hyperlink destination of the text. If unset, there\'s no link. Links are not inherited from parent text. Changing the link in an update request causes some other changes to the text style of the range: * When setting a link, the text foreground color will be updated to the default link color and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults. * Setting a link on a text range that overlaps with an existing link will also update the existing link to point to the new URL. * Links are not settable on newline characters. As a result, setting a link on a text range that crosses a paragraph boundary, such as `"ABC\\n123"`, will separate the newline character(s) into their own text runs. The link will be applied separately to the runs before and after the newline. * Removing a link will update the text style of the range to match the style of the preceding text (or the default text styles if the preceding text is another link) unless different styles are being set in the same request.',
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
        'The font family and rendered weight of the text. If an update request specifies values for both `weighted_font_family` and `bold`, the `weighted_font_family` is applied first, then `bold`. If `weighted_font_family#weight` is not set, it defaults to `400`. If `weighted_font_family` is set, then `weighted_font_family#font_family` must also be set with a non-empty value. Otherwise, a 400 bad request error is returned.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Represents the styling that can be applied to text. Inherited text styles are represented as unset fields in this message. A text style's parent depends on where the text style is defined: * The TextStyle of text in a Paragraph inherits from the paragraph's corresponding named style type. * The TextStyle on a named style inherits from the normal text named style. * The TextStyle of the normal text named style inherits from the default text style in the Docs editor. * The TextStyle on a Paragraph element that's contained in a table may inherit its text style from the table style. If the text style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  })
  .meta({ ref: 'TextStyle' })

export type TextStyle = z.infer<typeof TextStyleSchema>

export const TextStyleSuggestionStateSchema = z
  .object({
    backgroundColorSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to background_color.' })
      .exactOptional(),
    baselineOffsetSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to baseline_offset.' })
      .exactOptional(),
    boldSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to bold.' })
      .exactOptional(),
    fontSizeSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to font_size.' })
      .exactOptional(),
    foregroundColorSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to foreground_color.' })
      .exactOptional(),
    italicSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to italic.' })
      .exactOptional(),
    linkSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to link.' })
      .exactOptional(),
    smallCapsSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to small_caps.' })
      .exactOptional(),
    strikethroughSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to strikethrough.' })
      .exactOptional(),
    underlineSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to underline.' })
      .exactOptional(),
    weightedFontFamilySuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to weighted_font_family.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'TextStyleSuggestionState' })

export type TextStyleSuggestionState = z.infer<typeof TextStyleSuggestionStateSchema>

export const SuggestedTextStyleSchema = z
  .object({
    textStyle: TextStyleSchema.meta({
      description:
        'A TextStyle that only includes the changes made in this suggestion. This can be used along with the text_style_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    textStyleSuggestionState: TextStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to a TextStyle.' })
  .meta({ ref: 'SuggestedTextStyle' })

export type SuggestedTextStyle = z.infer<typeof SuggestedTextStyleSchema>

export const AutoTextSchema = z
  .object({
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. An AutoText may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description: 'The suggested text style changes to this AutoText, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description: 'The text style of this AutoText.',
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'PAGE_NUMBER', 'PAGE_COUNT'])
      .meta({ description: 'The type of this auto text.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A ParagraphElement representing a spot in the text that's dynamically replaced with content that can change over time, like a page number.",
  })
  .meta({ ref: 'AutoText' })

export type AutoText = z.infer<typeof AutoTextSchema>

export const BackgroundSchema = z
  .object({
    color: OptionalColorSchema.meta({ description: 'The background color.' }).exactOptional(),
  })
  .meta({ description: 'Represents the background of a document.' })
  .meta({ ref: 'Background' })

export type Background = z.infer<typeof BackgroundSchema>

export const BackgroundSuggestionStateSchema = z
  .object({
    backgroundColorSuggested: z
      .boolean()
      .meta({
        description:
          'Indicates whether the current background color has been modified in this suggestion.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A mask that indicates which of the fields on the base Background have been changed in this suggestion. For any field set to true, the Backgound has a new suggested value.',
  })
  .meta({ ref: 'BackgroundSuggestionState' })

export type BackgroundSuggestionState = z.infer<typeof BackgroundSuggestionStateSchema>

export const LocationSchema = z
  .object({
    index: z
      .int32()
      .meta({
        description:
          'The zero-based index, in UTF-16 code units. The index is relative to the beginning of the segment specified by segment_id.',
      })
      .exactOptional(),
    segmentId: z
      .string()
      .meta({
        description:
          "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A particular location in the document.' })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const CreateFooterRequestSchema = z
  .object({
    sectionBreakLocation: LocationSchema.meta({
      description:
        'The location of the SectionBreak immediately preceding the section whose SectionStyle this footer should belong to. If this is unset or refers to the first section break in the document, the footer applies to the document style.',
    }).exactOptional(),
    type: z
      .enum(['HEADER_FOOTER_TYPE_UNSPECIFIED', 'DEFAULT'])
      .meta({ description: 'The type of footer to create.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Creates a Footer. The new footer is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a footer of the specified type already exists, a 400 bad request error is returned.',
  })
  .meta({ ref: 'CreateFooterRequest' })

export type CreateFooterRequest = z.infer<typeof CreateFooterRequestSchema>

export const EndOfSegmentLocationSchema = z
  .object({
    segmentId: z
      .string()
      .meta({
        description:
          "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Location at the end of a body, header, footer or footnote. The location is immediately before the last newline in the document segment.',
  })
  .meta({ ref: 'EndOfSegmentLocation' })

export type EndOfSegmentLocation = z.infer<typeof EndOfSegmentLocationSchema>

export const CreateFootnoteRequestSchema = z
  .object({
    endOfSegmentLocation: EndOfSegmentLocationSchema.meta({
      description:
        'Inserts the footnote reference at the end of the document body. Footnote references cannot be inserted inside a header, footer or footnote. Since footnote references can only be inserted in the body, the segment ID field must be empty.',
    }).exactOptional(),
    location: LocationSchema.meta({
      description:
        "Inserts the footnote reference at a specific index in the document. The footnote reference must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Footnote references cannot be inserted inside an equation, header, footer or footnote. Since footnote references can only be inserted in the body, the segment ID field must be empty.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Creates a Footnote segment and inserts a new FootnoteReference to it at the given location. The new Footnote segment will contain a space followed by a newline character.',
  })
  .meta({ ref: 'CreateFootnoteRequest' })

export type CreateFootnoteRequest = z.infer<typeof CreateFootnoteRequestSchema>

export const CreateHeaderRequestSchema = z
  .object({
    sectionBreakLocation: LocationSchema.meta({
      description:
        "The location of the SectionBreak which begins the section this header should belong to. If `section_break_location' is unset or if it refers to the first section break in the document body, the header applies to the DocumentStyle",
    }).exactOptional(),
    type: z
      .enum(['HEADER_FOOTER_TYPE_UNSPECIFIED', 'DEFAULT'])
      .meta({ description: 'The type of header to create.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Creates a Header. The new header is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a header of the specified type already exists, a 400 bad request error is returned.',
  })
  .meta({ ref: 'CreateHeaderRequest' })

export type CreateHeaderRequest = z.infer<typeof CreateHeaderRequestSchema>

export const RangeSchema = z
  .object({
    endIndex: z
      .int32()
      .meta({
        description:
          'The zero-based end index of this range, exclusive, in UTF-16 code units. In all current uses, an end index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
      })
      .exactOptional(),
    segmentId: z
      .string()
      .meta({
        description:
          "The ID of the header, footer, or footnote that this range is contained in. An empty segment ID signifies the document's body.",
      })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The zero-based start index of this range, in UTF-16 code units. In all current uses, a start index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies a contiguous range of text.' })
  .meta({ ref: 'Range' })

export type Range = z.infer<typeof RangeSchema>

export const CreateNamedRangeRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the NamedRange. Names do not need to be unique. Names must be at least 1 character and no more than 256 characters, measured in UTF-16 code units.',
      })
      .exactOptional(),
    range: RangeSchema.meta({ description: 'The range to apply the name to.' }).exactOptional(),
  })
  .meta({ description: 'Creates a NamedRange referencing the given range.' })
  .meta({ ref: 'CreateNamedRangeRequest' })

export type CreateNamedRangeRequest = z.infer<typeof CreateNamedRangeRequestSchema>

export const CreateParagraphBulletsRequestSchema = z
  .object({
    bulletPreset: z
      .enum([
        'BULLET_GLYPH_PRESET_UNSPECIFIED',
        'BULLET_DISC_CIRCLE_SQUARE',
        'BULLET_DIAMONDX_ARROW3D_SQUARE',
        'BULLET_CHECKBOX',
        'BULLET_ARROW_DIAMOND_DISC',
        'BULLET_STAR_CIRCLE_SQUARE',
        'BULLET_ARROW3D_CIRCLE_SQUARE',
        'BULLET_LEFTTRIANGLE_DIAMOND_DISC',
        'BULLET_DIAMONDX_HOLLOWDIAMOND_SQUARE',
        'BULLET_DIAMOND_CIRCLE_SQUARE',
        'NUMBERED_DECIMAL_ALPHA_ROMAN',
        'NUMBERED_DECIMAL_ALPHA_ROMAN_PARENS',
        'NUMBERED_DECIMAL_NESTED',
        'NUMBERED_UPPERALPHA_ALPHA_ROMAN',
        'NUMBERED_UPPERROMAN_UPPERALPHA_DECIMAL',
        'NUMBERED_ZERODECIMAL_ALPHA_ROMAN',
      ])
      .meta({ description: 'The kinds of bullet glyphs to be used.' })
      .exactOptional(),
    range: RangeSchema.meta({
      description: 'The range to apply the bullet preset to.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Creates bullets for all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  })
  .meta({ ref: 'CreateParagraphBulletsRequest' })

export type CreateParagraphBulletsRequest = z.infer<typeof CreateParagraphBulletsRequestSchema>

export const DeleteContentRangeRequestSchema = z
  .object({
    range: RangeSchema.meta({
      description:
        'The range of content to delete. Deleting text that crosses a paragraph boundary may result in changes to paragraph styles, lists, positioned objects and bookmarks as the two paragraphs are merged. Attempting to delete certain ranges can result in an invalid document structure in which case a 400 bad request error is returned. Some examples of invalid delete requests include: * Deleting one code unit of a surrogate pair. * Deleting the last newline character of a Body, Header, Footer, Footnote, TableCell or TableOfContents. * Deleting the start or end of a Table, TableOfContents or Equation without deleting the entire element. * Deleting the newline character before a Table, TableOfContents or SectionBreak without deleting the element. * Deleting individual rows or cells of a table. Deleting the content within a table cell is allowed.',
    }).exactOptional(),
  })
  .meta({ description: 'Deletes content from the document.' })
  .meta({ ref: 'DeleteContentRangeRequest' })

export type DeleteContentRangeRequest = z.infer<typeof DeleteContentRangeRequestSchema>

export const DeleteFooterRequestSchema = z
  .object({
    footerId: z
      .string()
      .meta({
        description:
          'The id of the footer to delete. If this footer is defined on DocumentStyle, the reference to this footer is removed, resulting in no footer of that type for the first section of the document. If this footer is defined on a SectionStyle, the reference to this footer is removed and the footer of that type is now continued from the previous section.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deletes a Footer from the document.' })
  .meta({ ref: 'DeleteFooterRequest' })

export type DeleteFooterRequest = z.infer<typeof DeleteFooterRequestSchema>

export const DeleteHeaderRequestSchema = z
  .object({
    headerId: z
      .string()
      .meta({
        description:
          'The id of the header to delete. If this header is defined on DocumentStyle, the reference to this header is removed, resulting in no header of that type for the first section of the document. If this header is defined on a SectionStyle, the reference to this header is removed and the header of that type is now continued from the previous section.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deletes a Header from the document.' })
  .meta({ ref: 'DeleteHeaderRequest' })

export type DeleteHeaderRequest = z.infer<typeof DeleteHeaderRequestSchema>

export const DeleteNamedRangeRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the range(s) to delete. All named ranges with the given name will be deleted.',
      })
      .exactOptional(),
    namedRangeId: z
      .string()
      .meta({ description: 'The ID of the named range to delete.' })
      .exactOptional(),
  })
  .meta({ description: 'Deletes a NamedRange.' })
  .meta({ ref: 'DeleteNamedRangeRequest' })

export type DeleteNamedRangeRequest = z.infer<typeof DeleteNamedRangeRequestSchema>

export const DeleteParagraphBulletsRequestSchema = z
  .object({
    range: RangeSchema.meta({ description: 'The range to delete bullets from.' }).exactOptional(),
  })
  .meta({
    description:
      'Deletes bullets from all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  })
  .meta({ ref: 'DeleteParagraphBulletsRequest' })

export type DeleteParagraphBulletsRequest = z.infer<typeof DeleteParagraphBulletsRequestSchema>

export const DeletePositionedObjectRequestSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The ID of the positioned object to delete.' })
      .exactOptional(),
  })
  .meta({ description: 'Deletes a PositionedObject from the document.' })
  .meta({ ref: 'DeletePositionedObjectRequest' })

export type DeletePositionedObjectRequest = z.infer<typeof DeletePositionedObjectRequestSchema>

export const TableCellLocationSchema = z
  .object({
    columnIndex: z
      .int32()
      .meta({
        description:
          'The zero-based column index. For example, the second column in the table has a column index of 1.',
      })
      .exactOptional(),
    rowIndex: z
      .int32()
      .meta({
        description:
          'The zero-based row index. For example, the second row in the table has a row index of 1.',
      })
      .exactOptional(),
    tableStartLocation: LocationSchema.meta({
      description: 'The location where the table starts in the document.',
    }).exactOptional(),
  })
  .meta({ description: 'Location of a single cell within a table.' })
  .meta({ ref: 'TableCellLocation' })

export type TableCellLocation = z.infer<typeof TableCellLocationSchema>

export const DeleteTableColumnRequestSchema = z
  .object({
    tableCellLocation: TableCellLocationSchema.meta({
      description:
        'The reference table cell location from which the column will be deleted. The column this cell spans will be deleted. If this is a merged cell that spans multiple columns, all columns that the cell spans will be deleted. If no columns remain in the table after this deletion, the whole table is deleted.',
    }).exactOptional(),
  })
  .meta({ description: 'Deletes a column from a table.' })
  .meta({ ref: 'DeleteTableColumnRequest' })

export type DeleteTableColumnRequest = z.infer<typeof DeleteTableColumnRequestSchema>

export const DeleteTableRowRequestSchema = z
  .object({
    tableCellLocation: TableCellLocationSchema.meta({
      description:
        'The reference table cell location from which the row will be deleted. The row this cell spans will be deleted. If this is a merged cell that spans multiple rows, all rows that the cell spans will be deleted. If no rows remain in the table after this deletion, the whole table is deleted.',
    }).exactOptional(),
  })
  .meta({ description: 'Deletes a row from a table.' })
  .meta({ ref: 'DeleteTableRowRequest' })

export type DeleteTableRowRequest = z.infer<typeof DeleteTableRowRequestSchema>

export const SizeSchema = z
  .object({
    height: DimensionSchema.meta({ description: 'The height of the object.' }).exactOptional(),
    width: DimensionSchema.meta({ description: 'The width of the object.' }).exactOptional(),
  })
  .meta({ description: 'A width and height.' })
  .meta({ ref: 'Size' })

export type Size = z.infer<typeof SizeSchema>

export const InsertInlineImageRequestSchema = z
  .object({
    endOfSegmentLocation: EndOfSegmentLocationSchema.meta({
      description:
        'Inserts the text at the end of a header, footer or the document body. Inline images cannot be inserted inside a footnote.',
    }).exactOptional(),
    location: LocationSchema.meta({
      description:
        "Inserts the image at a specific index in the document. The image must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Inline images cannot be inserted inside a footnote or equation.",
    }).exactOptional(),
    objectSize: SizeSchema.meta({
      description:
        'The size that the image should appear as in the document. This property is optional and the final size of the image in the document is determined by the following rules: * If neither width nor height is specified, then a default size of the image is calculated based on its resolution. * If one dimension is specified then the other dimension is calculated to preserve the aspect ratio of the image. * If both width and height are specified, the image is scaled to fit within the provided dimensions while maintaining its aspect ratio.',
    }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The image URI. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URI must be publicly accessible and at most 2 kB in length. The URI itself is saved with the image, and exposed via the ImageProperties.content_uri field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Inserts an InlineObject containing an image at the given location.' })
  .meta({ ref: 'InsertInlineImageRequest' })

export type InsertInlineImageRequest = z.infer<typeof InsertInlineImageRequestSchema>

export const InsertPageBreakRequestSchema = z
  .object({
    endOfSegmentLocation: EndOfSegmentLocationSchema.meta({
      description:
        'Inserts the page break at the end of the document body. Page breaks cannot be inserted inside a footnote, header or footer. Since page breaks can only be inserted inside the body, the segment ID field must be empty.',
    }).exactOptional(),
    location: LocationSchema.meta({
      description:
        "Inserts the page break at a specific index in the document. The page break must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Page breaks cannot be inserted inside a table, equation, footnote, header or footer. Since page breaks can only be inserted inside the body, the segment ID field must be empty.",
    }).exactOptional(),
  })
  .meta({ description: 'Inserts a page break followed by a newline at the specified location.' })
  .meta({ ref: 'InsertPageBreakRequest' })

export type InsertPageBreakRequest = z.infer<typeof InsertPageBreakRequestSchema>

export const InsertSectionBreakRequestSchema = z
  .object({
    endOfSegmentLocation: EndOfSegmentLocationSchema.meta({
      description:
        'Inserts a newline and a section break at the end of the document body. Section breaks cannot be inserted inside a footnote, header or footer. Because section breaks can only be inserted inside the body, the segment ID field must be empty.',
    }).exactOptional(),
    location: LocationSchema.meta({
      description:
        "Inserts a newline and a section break at a specific index in the document. The section break must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Section breaks cannot be inserted inside a table, equation, footnote, header, or footer. Since section breaks can only be inserted inside the body, the segment ID field must be empty.",
    }).exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'CONTINUOUS', 'NEXT_PAGE'])
      .meta({ description: 'The type of section to insert.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Inserts a section break at the given location. A newline character will be inserted before the section break.',
  })
  .meta({ ref: 'InsertSectionBreakRequest' })

export type InsertSectionBreakRequest = z.infer<typeof InsertSectionBreakRequestSchema>

export const InsertTableRequestSchema = z
  .object({
    columns: z.int32().meta({ description: 'The number of columns in the table.' }).exactOptional(),
    endOfSegmentLocation: EndOfSegmentLocationSchema.meta({
      description:
        'Inserts the table at the end of the given header, footer or document body. A newline character will be inserted before the inserted table. Tables cannot be inserted inside a footnote.',
    }).exactOptional(),
    location: LocationSchema.meta({
      description:
        "Inserts the table at a specific model index. A newline character will be inserted before the inserted table, therefore the table start index will be at the specified location index + 1. The table must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between an existing table and its preceding paragraph). Tables cannot be inserted inside a footnote or equation.",
    }).exactOptional(),
    rows: z.int32().meta({ description: 'The number of rows in the table.' }).exactOptional(),
  })
  .meta({
    description:
      'Inserts a table at the specified location. A newline character will be inserted before the inserted table.',
  })
  .meta({ ref: 'InsertTableRequest' })

export type InsertTableRequest = z.infer<typeof InsertTableRequestSchema>

export const InsertTableColumnRequestSchema = z
  .object({
    insertRight: z
      .boolean()
      .meta({
        description:
          'Whether to insert new column to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
      })
      .exactOptional(),
    tableCellLocation: TableCellLocationSchema.meta({
      description:
        'The reference table cell location from which columns will be inserted. A new column will be inserted to the left (or right) of the column where the reference cell is. If the reference cell is a merged cell, a new column will be inserted to the left (or right) of the merged cell.',
    }).exactOptional(),
  })
  .meta({ description: 'Inserts an empty column into a table.' })
  .meta({ ref: 'InsertTableColumnRequest' })

export type InsertTableColumnRequest = z.infer<typeof InsertTableColumnRequestSchema>

export const InsertTableRowRequestSchema = z
  .object({
    insertBelow: z
      .boolean()
      .meta({
        description:
          'Whether to insert new row below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
      })
      .exactOptional(),
    tableCellLocation: TableCellLocationSchema.meta({
      description:
        'The reference table cell location from which rows will be inserted. A new row will be inserted above (or below) the row where the reference cell is. If the reference cell is a merged cell, a new row will be inserted above (or below) the merged cell.',
    }).exactOptional(),
  })
  .meta({ description: 'Inserts an empty row into a table.' })
  .meta({ ref: 'InsertTableRowRequest' })

export type InsertTableRowRequest = z.infer<typeof InsertTableRowRequestSchema>

export const InsertTextRequestSchema = z
  .object({
    endOfSegmentLocation: EndOfSegmentLocationSchema.meta({
      description:
        'Inserts the text at the end of a header, footer, footnote or the document body.',
    }).exactOptional(),
    location: LocationSchema.meta({
      description:
        "Inserts the text at a specific index in the document. Text must be inserted inside the bounds of an existing Paragraph. For instance, text cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). The text must be inserted in the preceding paragraph.",
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'The text to be inserted. Inserting a newline character will implicitly create a new Paragraph at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text style for the inserted text will match the text immediately before the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Inserts text at the specified location.' })
  .meta({ ref: 'InsertTextRequest' })

export type InsertTextRequest = z.infer<typeof InsertTextRequestSchema>

export const TableRangeSchema = z
  .object({
    columnSpan: z
      .int32()
      .meta({ description: 'The column span of the table range.' })
      .exactOptional(),
    rowSpan: z.int32().meta({ description: 'The row span of the table range.' }).exactOptional(),
    tableCellLocation: TableCellLocationSchema.meta({
      description: 'The cell location where the table range starts.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with table cell location = (table_start_location, row = 0, column = 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  })
  .meta({ ref: 'TableRange' })

export type TableRange = z.infer<typeof TableRangeSchema>

export const MergeTableCellsRequestSchema = z
  .object({
    tableRange: TableRangeSchema.meta({
      description:
        'The table range specifying which cells of the table to merge. Any text in the cells being merged will be concatenated and stored in the "head" cell of the range. This is the upper-left cell of the range when the content direction is left to right, and the upper-right cell of the range otherwise. If the range is non-rectangular (which can occur in some cases where the range covers cells that are already merged or where the table is non-rectangular), a 400 bad request error is returned.',
    }).exactOptional(),
  })
  .meta({ description: 'Merges cells in a Table.' })
  .meta({ ref: 'MergeTableCellsRequest' })

export type MergeTableCellsRequest = z.infer<typeof MergeTableCellsRequestSchema>

export const PinTableHeaderRowsRequestSchema = z
  .object({
    pinnedHeaderRowsCount: z
      .int32()
      .meta({
        description: 'The number of table rows to pin, where 0 implies that all rows are unpinned.',
      })
      .exactOptional(),
    tableStartLocation: LocationSchema.meta({
      description: 'The location where the table starts in the document.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the number of pinned table header rows in a table.' })
  .meta({ ref: 'PinTableHeaderRowsRequest' })

export type PinTableHeaderRowsRequest = z.infer<typeof PinTableHeaderRowsRequestSchema>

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
      .meta({ description: 'The text to search for in the document.' })
      .exactOptional(),
  })
  .meta({ description: 'A criteria that matches a specific string of text in the document.' })
  .meta({ ref: 'SubstringMatchCriteria' })

export type SubstringMatchCriteria = z.infer<typeof SubstringMatchCriteriaSchema>

export const ReplaceAllTextRequestSchema = z
  .object({
    containsText: SubstringMatchCriteriaSchema.meta({
      description: 'Finds text in the document matching this substring.',
    }).exactOptional(),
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
      .enum(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_CROP'])
      .meta({ description: 'The replacement method.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          "The URI of the new image. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URI can't surpass 2 KB in length. The URI is saved with the image, and exposed through the ImageProperties.source_uri field.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image in order to mirror the behavior of the Docs editor.',
  })
  .meta({ ref: 'ReplaceImageRequest' })

export type ReplaceImageRequest = z.infer<typeof ReplaceImageRequestSchema>

export const ReplaceNamedRangeContentRequestSchema = z
  .object({
    namedRangeId: z
      .string()
      .meta({
        description:
          'The ID of the named range whose content will be replaced. If there is no named range with the given ID a 400 bad request error is returned.',
      })
      .exactOptional(),
    namedRangeName: z
      .string()
      .meta({
        description:
          'The name of the NamedRanges whose content will be replaced. If there are multiple named ranges with the given name, then the content of each one will be replaced. If there are no named ranges with the given name, then the request will be a no-op.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Replaces the content of the specified named range(s) with the given text.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Replaces the contents of the specified NamedRange or NamedRanges with the given replacement content. Note that an individual NamedRange may consist of multiple discontinuous ranges. In this case, only the content in the first range will be replaced. The other ranges and their content will be deleted. In cases where replacing or deleting any ranges would result in an invalid document structure, a 400 bad request error is returned.',
  })
  .meta({ ref: 'ReplaceNamedRangeContentRequest' })

export type ReplaceNamedRangeContentRequest = z.infer<typeof ReplaceNamedRangeContentRequestSchema>

export const UnmergeTableCellsRequestSchema = z
  .object({
    tableRange: TableRangeSchema.meta({
      description:
        'The table range specifying which cells of the table to unmerge. All merged cells in this range will be unmerged, and cells that are already unmerged will not be affected. If the range has no merged cells, the request will do nothing. If there is text in any of the merged cells, the text will remain in the "head" cell of the resulting block of unmerged cells. The "head" cell is the upper-left cell when the content direction is from left to right, and the upper-right otherwise.',
    }).exactOptional(),
  })
  .meta({ description: 'Unmerges cells in a Table.' })
  .meta({ ref: 'UnmergeTableCellsRequest' })

export type UnmergeTableCellsRequest = z.infer<typeof UnmergeTableCellsRequestSchema>

export const DocumentStyleSchema = z
  .object({
    background: BackgroundSchema.meta({
      description:
        'The background of the document. Documents cannot have a transparent background color.',
    }).exactOptional(),
    defaultFooterId: z
      .string()
      .meta({
        description:
          "The ID of the default footer. If not set, there's no default footer. This property is read-only.",
      })
      .exactOptional(),
    defaultHeaderId: z
      .string()
      .meta({
        description:
          "The ID of the default header. If not set, there's no default header. This property is read-only.",
      })
      .exactOptional(),
    evenPageFooterId: z
      .string()
      .meta({
        description:
          "The ID of the footer used only for even pages. The value of use_even_page_header_footer determines whether to use the default_footer_id or this value for the footer on even pages. If not set, there's no even page footer. This property is read-only.",
      })
      .exactOptional(),
    evenPageHeaderId: z
      .string()
      .meta({
        description:
          "The ID of the header used only for even pages. The value of use_even_page_header_footer determines whether to use the default_header_id or this value for the header on even pages. If not set, there's no even page header. This property is read-only.",
      })
      .exactOptional(),
    firstPageFooterId: z
      .string()
      .meta({
        description:
          "The ID of the footer used only for the first page. If not set then a unique footer for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_footer_id or this value for the footer on the first page. If not set, there's no first page footer. This property is read-only.",
      })
      .exactOptional(),
    firstPageHeaderId: z
      .string()
      .meta({
        description:
          "The ID of the header used only for the first page. If not set then a unique header for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_header_id or this value for the header on the first page. If not set, there's no first page header. This property is read-only.",
      })
      .exactOptional(),
    flipPageOrientation: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether to flip the dimensions of the page_size, which allows changing the page orientation between portrait and landscape.',
      })
      .exactOptional(),
    marginBottom: DimensionSchema.meta({
      description:
        'The bottom page margin. Updating the bottom page margin on the document style clears the bottom page margin on all section styles.',
    }).exactOptional(),
    marginFooter: DimensionSchema.meta({
      description:
        'The amount of space between the bottom of the page and the contents of the footer.',
    }).exactOptional(),
    marginHeader: DimensionSchema.meta({
      description:
        'The amount of space between the top of the page and the contents of the header.',
    }).exactOptional(),
    marginLeft: DimensionSchema.meta({
      description:
        'The left page margin. Updating the left page margin on the document style clears the left page margin on all section styles. It may also cause columns to resize in all sections.',
    }).exactOptional(),
    marginRight: DimensionSchema.meta({
      description:
        'The right page margin. Updating the right page margin on the document style clears the right page margin on all section styles. It may also cause columns to resize in all sections.',
    }).exactOptional(),
    marginTop: DimensionSchema.meta({
      description:
        'The top page margin. Updating the top page margin on the document style clears the top page margin on all section styles.',
    }).exactOptional(),
    pageNumberStart: z
      .int32()
      .meta({ description: 'The page number from which to start counting the number of pages.' })
      .exactOptional(),
    pageSize: SizeSchema.meta({
      description: 'The size of a page in the document.',
    }).exactOptional(),
    useCustomHeaderFooterMargins: z
      .boolean()
      .meta({
        description:
          'Indicates whether DocumentStyle margin_header, SectionStyle margin_header and DocumentStyle margin_footer, SectionStyle margin_footer are respected. When false, the default values in the Docs editor for header and footer margin are used. This property is read-only.',
      })
      .exactOptional(),
    useEvenPageHeaderFooter: z
      .boolean()
      .meta({
        description:
          'Indicates whether to use the even page header / footer IDs for the even pages.',
      })
      .exactOptional(),
    useFirstPageHeaderFooter: z
      .boolean()
      .meta({
        description:
          'Indicates whether to use the first page header / footer IDs for the first page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The style of the document.' })
  .meta({ ref: 'DocumentStyle' })

export type DocumentStyle = z.infer<typeof DocumentStyleSchema>

export const UpdateDocumentStyleRequestSchema = z
  .object({
    documentStyle: DocumentStyleSchema.meta({
      description:
        'The styles to set on the document. Certain document style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of DocumentStyle for more information.',
    }).exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `document_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the background, set `fields` to `"background"`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Updates the DocumentStyle.' })
  .meta({ ref: 'UpdateDocumentStyleRequest' })

export type UpdateDocumentStyleRequest = z.infer<typeof UpdateDocumentStyleRequestSchema>

export const ParagraphBorderSchema = z
  .object({
    color: OptionalColorSchema.meta({ description: 'The color of the border.' }).exactOptional(),
    dashStyle: z
      .enum(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH'])
      .meta({ description: 'The dash style of the border.' })
      .exactOptional(),
    padding: DimensionSchema.meta({ description: 'The padding of the border.' }).exactOptional(),
    width: DimensionSchema.meta({ description: 'The width of the border.' }).exactOptional(),
  })
  .meta({ description: 'A border around a paragraph.' })
  .meta({ ref: 'ParagraphBorder' })

export type ParagraphBorder = z.infer<typeof ParagraphBorderSchema>

export const ShadingSchema = z
  .object({
    backgroundColor: OptionalColorSchema.meta({
      description: 'The background color of this paragraph shading.',
    }).exactOptional(),
  })
  .meta({ description: 'The shading of a paragraph.' })
  .meta({ ref: 'Shading' })

export type Shading = z.infer<typeof ShadingSchema>

export const TabStopSchema = z
  .object({
    alignment: z
      .enum(['TAB_STOP_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
      .meta({
        description: 'The alignment of this tab stop. If unset, the value defaults to START.',
      })
      .exactOptional(),
    offset: DimensionSchema.meta({
      description: 'The offset between this tab stop and the start margin.',
    }).exactOptional(),
  })
  .meta({ description: 'A tab stop within a paragraph.' })
  .meta({ ref: 'TabStop' })

export type TabStop = z.infer<typeof TabStopSchema>

export const ParagraphStyleSchema = z
  .object({
    alignment: z
      .enum(['ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END', 'JUSTIFIED'])
      .meta({ description: 'The text alignment for this paragraph.' })
      .exactOptional(),
    avoidWidowAndOrphan: z
      .boolean()
      .meta({
        description:
          'Whether to avoid widows and orphans for the paragraph. If unset, the value is inherited from the parent.',
      })
      .exactOptional(),
    borderBetween: ParagraphBorderSchema.meta({
      description:
        'The border between this paragraph and the next and previous paragraphs. If unset, the value is inherited from the parent. The between border is rendered when the adjacent paragraph has the same border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }).exactOptional(),
    borderBottom: ParagraphBorderSchema.meta({
      description:
        'The border at the bottom of this paragraph. If unset, the value is inherited from the parent. The bottom border is rendered when the paragraph below has different border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }).exactOptional(),
    borderLeft: ParagraphBorderSchema.meta({
      description:
        'The border to the left of this paragraph. If unset, the value is inherited from the parent. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }).exactOptional(),
    borderRight: ParagraphBorderSchema.meta({
      description:
        'The border to the right of this paragraph. If unset, the value is inherited from the parent. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }).exactOptional(),
    borderTop: ParagraphBorderSchema.meta({
      description:
        'The border at the top of this paragraph. If unset, the value is inherited from the parent. The top border is rendered when the paragraph above has different border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }).exactOptional(),
    direction: z
      .enum(['CONTENT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT'])
      .meta({
        description:
          'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since paragraph direction is not inherited.',
      })
      .exactOptional(),
    headingId: z
      .string()
      .meta({
        description:
          'The heading ID of the paragraph. If empty, then this paragraph is not a heading. This property is read-only.',
      })
      .exactOptional(),
    indentEnd: DimensionSchema.meta({
      description:
        'The amount of indentation for the paragraph on the side that corresponds to the end of the text, based on the current paragraph direction. If unset, the value is inherited from the parent.',
    }).exactOptional(),
    indentFirstLine: DimensionSchema.meta({
      description:
        'The amount of indentation for the first line of the paragraph. If unset, the value is inherited from the parent.',
    }).exactOptional(),
    indentStart: DimensionSchema.meta({
      description:
        'The amount of indentation for the paragraph on the side that corresponds to the start of the text, based on the current paragraph direction. If unset, the value is inherited from the parent.',
    }).exactOptional(),
    keepLinesTogether: z
      .boolean()
      .meta({
        description:
          'Whether all lines of the paragraph should be laid out on the same page or column if possible. If unset, the value is inherited from the parent.',
      })
      .exactOptional(),
    keepWithNext: z
      .boolean()
      .meta({
        description:
          'Whether at least a part of this paragraph should be laid out on the same page or column as the next paragraph if possible. If unset, the value is inherited from the parent.',
      })
      .exactOptional(),
    lineSpacing: z
      .float32()
      .meta({
        description:
          'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
      })
      .exactOptional(),
    namedStyleType: z
      .enum([
        'NAMED_STYLE_TYPE_UNSPECIFIED',
        'NORMAL_TEXT',
        'TITLE',
        'SUBTITLE',
        'HEADING_1',
        'HEADING_2',
        'HEADING_3',
        'HEADING_4',
        'HEADING_5',
        'HEADING_6',
      ])
      .meta({
        description:
          'The named style type of the paragraph. Since updating the named style type affects other properties within ParagraphStyle, the named style type is applied before the other properties are updated.',
      })
      .exactOptional(),
    pageBreakBefore: z
      .boolean()
      .meta({
        description:
          'Whether the current paragraph should always start at the beginning of a page. If unset, the value is inherited from the parent. Attempting to update page_break_before for paragraphs in unsupported regions, including Table, Header, Footer and Footnote, can result in an invalid document state that returns a 400 bad request error.',
      })
      .exactOptional(),
    shading: ShadingSchema.meta({
      description:
        'The shading of the paragraph. If unset, the value is inherited from the parent.',
    }).exactOptional(),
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
    tabStops: z
      .array(TabStopSchema)
      .meta({
        description:
          'A list of the tab stops for this paragraph. The list of tab stops is not inherited. This property is read-only.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Styles that apply to a whole paragraph. Inherited paragraph styles are represented as unset fields in this message. A paragraph style's parent depends on where the paragraph style is defined: * The ParagraphStyle on a Paragraph inherits from the paragraph's corresponding named style type. * The ParagraphStyle on a named style inherits from the normal text named style. * The ParagraphStyle of the normal text named style inherits from the default paragraph style in the Docs editor. * The ParagraphStyle on a Paragraph element that's contained in a table may inherit its paragraph style from the table style. If the paragraph style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  })
  .meta({ ref: 'ParagraphStyle' })

export type ParagraphStyle = z.infer<typeof ParagraphStyleSchema>

export const UpdateParagraphStyleRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `paragraph_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph style\'s alignment property, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    paragraphStyle: ParagraphStyleSchema.meta({
      description:
        'The styles to set on the paragraphs. Certain paragraph style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of ParagraphStyle for more information.',
    }).exactOptional(),
    range: RangeSchema.meta({
      description: 'The range overlapping the paragraphs to style.',
    }).exactOptional(),
  })
  .meta({ description: 'Update the styling of all paragraphs that overlap with the given range.' })
  .meta({ ref: 'UpdateParagraphStyleRequest' })

export type UpdateParagraphStyleRequest = z.infer<typeof UpdateParagraphStyleRequestSchema>

export const SectionColumnPropertiesSchema = z
  .object({
    paddingEnd: DimensionSchema.meta({
      description: 'The padding at the end of the column.',
    }).exactOptional(),
    width: DimensionSchema.meta({
      description: 'Output only. The width of the column.',
    }).exactOptional(),
  })
  .meta({ description: "Properties that apply to a section's column." })
  .meta({ ref: 'SectionColumnProperties' })

export type SectionColumnProperties = z.infer<typeof SectionColumnPropertiesSchema>

export const SectionStyleSchema = z
  .object({
    columnProperties: z
      .array(SectionColumnPropertiesSchema)
      .meta({
        description:
          "The section's columns properties. If empty, the section contains one column with the default properties in the Docs editor. A section can be updated to have no more than 3 columns. When updating this property, setting a concrete value is required. Unsetting this property will result in a 400 bad request error.",
      })
      .exactOptional(),
    columnSeparatorStyle: z
      .enum(['COLUMN_SEPARATOR_STYLE_UNSPECIFIED', 'NONE', 'BETWEEN_EACH_COLUMN'])
      .meta({
        description:
          "The style of column separators. This style can be set even when there's one column in the section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      })
      .exactOptional(),
    contentDirection: z
      .enum(['CONTENT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT'])
      .meta({
        description:
          'The content direction of this section. If unset, the value defaults to LEFT_TO_RIGHT. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
      })
      .exactOptional(),
    defaultFooterId: z
      .string()
      .meta({
        description:
          "The ID of the default footer. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_footer_id. This property is read-only.",
      })
      .exactOptional(),
    defaultHeaderId: z
      .string()
      .meta({
        description:
          "The ID of the default header. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_header_id. This property is read-only.",
      })
      .exactOptional(),
    evenPageFooterId: z
      .string()
      .meta({
        description:
          "The ID of the footer used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the footers on even pages in the section. If it is false, the footers on even pages use the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_footer_id. This property is read-only.",
      })
      .exactOptional(),
    evenPageHeaderId: z
      .string()
      .meta({
        description:
          "The ID of the header used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the headers on even pages in the section. If it is false, the headers on even pages use the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_header_id. This property is read-only.",
      })
      .exactOptional(),
    firstPageFooterId: z
      .string()
      .meta({
        description:
          "The ID of the footer used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the footer on the first page of the section. If it's false, the footer on the first page of the section uses the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_footer_id. This property is read-only.",
      })
      .exactOptional(),
    firstPageHeaderId: z
      .string()
      .meta({
        description:
          "The ID of the header used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the header on the first page of the section. If it's false, the header on the first page of the section uses the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_header_id. This property is read-only.",
      })
      .exactOptional(),
    flipPageOrientation: z
      .boolean()
      .meta({
        description:
          "Optional. Indicates whether to flip the dimensions of DocumentStyle's page_size for this section, which allows changing the page orientation between portrait and landscape. If unset, the value inherits from DocumentStyle's flip_page_orientation. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      })
      .exactOptional(),
    marginBottom: DimensionSchema.meta({
      description:
        'The bottom page margin of the section. If unset, the value defaults to margin_bottom from DocumentStyle. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }).exactOptional(),
    marginFooter: DimensionSchema.meta({
      description:
        'The footer margin of the section. If unset, the value defaults to margin_footer from DocumentStyle. If updated, use_custom_header_footer_margins is set to true on DocumentStyle. The value of use_custom_header_footer_margins on DocumentStyle indicates if a footer margin is being respected for this section When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }).exactOptional(),
    marginHeader: DimensionSchema.meta({
      description:
        'The header margin of the section. If unset, the value defaults to margin_header from DocumentStyle. If updated, use_custom_header_footer_margins is set to true on DocumentStyle. The value of use_custom_header_footer_margins on DocumentStyle indicates if a header margin is being respected for this section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }).exactOptional(),
    marginLeft: DimensionSchema.meta({
      description:
        "The left page margin of the section. If unset, the value defaults to margin_left from DocumentStyle. Updating the left margin causes columns in this section to resize. Since the margin affects column width, it's applied before column properties. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
    }).exactOptional(),
    marginRight: DimensionSchema.meta({
      description:
        "The right page margin of the section. If unset, the value defaults to margin_right from DocumentStyle. Updating the right margin causes columns in this section to resize. Since the margin affects column width, it's applied before column properties. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
    }).exactOptional(),
    marginTop: DimensionSchema.meta({
      description:
        'The top page margin of the section. If unset, the value defaults to margin_top from DocumentStyle. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }).exactOptional(),
    pageNumberStart: z
      .int32()
      .meta({
        description:
          "The page number from which to start counting the number of pages for this section. If unset, page numbering continues from the previous section. If the value is unset in the first SectionBreak, refer to DocumentStyle's page_number_start. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      })
      .exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'CONTINUOUS', 'NEXT_PAGE'])
      .meta({ description: 'Output only. The type of section.' })
      .exactOptional(),
    useFirstPageHeaderFooter: z
      .boolean()
      .meta({
        description:
          "Indicates whether to use the first page header / footer IDs for the first page of the section. If unset, it inherits from DocumentStyle's use_first_page_header_footer for the first section. If the value is unset for subsequent sectors, it should be interpreted as false. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The styling that applies to a section.' })
  .meta({ ref: 'SectionStyle' })

export type SectionStyle = z.infer<typeof SectionStyleSchema>

export const UpdateSectionStyleRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `section_style` is implied and must not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the left margin, set `fields` to `"margin_left"`.',
      })
      .exactOptional(),
    range: RangeSchema.meta({
      description:
        'The range overlapping the sections to style. Because section breaks can only be inserted inside the body, the segment ID field must be empty.',
    }).exactOptional(),
    sectionStyle: SectionStyleSchema.meta({
      description:
        'The styles to be set on the section. Certain section style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of SectionStyle for more information.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the SectionStyle.' })
  .meta({ ref: 'UpdateSectionStyleRequest' })

export type UpdateSectionStyleRequest = z.infer<typeof UpdateSectionStyleRequestSchema>

export const TableCellBorderSchema = z
  .object({
    color: OptionalColorSchema.meta({
      description: 'The color of the border. This color cannot be transparent.',
    }).exactOptional(),
    dashStyle: z
      .enum(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH'])
      .meta({ description: 'The dash style of the border.' })
      .exactOptional(),
    width: DimensionSchema.meta({ description: 'The width of the border.' }).exactOptional(),
  })
  .meta({
    description:
      'A border around a table cell. Table cell borders cannot be transparent. To hide a table cell border, make its width 0.',
  })
  .meta({ ref: 'TableCellBorder' })

export type TableCellBorder = z.infer<typeof TableCellBorderSchema>

export const TableCellStyleSchema = z
  .object({
    backgroundColor: OptionalColorSchema.meta({
      description: 'The background color of the cell.',
    }).exactOptional(),
    borderBottom: TableCellBorderSchema.meta({
      description: 'The bottom border of the cell.',
    }).exactOptional(),
    borderLeft: TableCellBorderSchema.meta({
      description: 'The left border of the cell.',
    }).exactOptional(),
    borderRight: TableCellBorderSchema.meta({
      description: 'The right border of the cell.',
    }).exactOptional(),
    borderTop: TableCellBorderSchema.meta({
      description: 'The top border of the cell.',
    }).exactOptional(),
    columnSpan: z
      .int32()
      .meta({ description: 'The column span of the cell. This property is read-only.' })
      .exactOptional(),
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
          'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Docs editor.',
      })
      .exactOptional(),
    paddingBottom: DimensionSchema.meta({
      description: 'The bottom padding of the cell.',
    }).exactOptional(),
    paddingLeft: DimensionSchema.meta({
      description: 'The left padding of the cell.',
    }).exactOptional(),
    paddingRight: DimensionSchema.meta({
      description: 'The right padding of the cell.',
    }).exactOptional(),
    paddingTop: DimensionSchema.meta({
      description: 'The top padding of the cell.',
    }).exactOptional(),
    rowSpan: z
      .int32()
      .meta({ description: 'The row span of the cell. This property is read-only.' })
      .exactOptional(),
  })
  .meta({
    description:
      "The style of a TableCell. Inherited table cell styles are represented as unset fields in this message. A table cell style can inherit from the table's style.",
  })
  .meta({ ref: 'TableCellStyle' })

export type TableCellStyle = z.infer<typeof TableCellStyleSchema>

export const UpdateTableCellStyleRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableCellStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background color, set `fields` to `"backgroundColor"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    tableCellStyle: TableCellStyleSchema.meta({
      description:
        'The style to set on the table cells. When updating borders, if a cell shares a border with an adjacent cell, the corresponding border property of the adjacent cell is updated as well. Borders that are merged and invisible are not updated. Since updating a border shared by adjacent cells in the same request can cause conflicting border updates, border updates are applied in the following order: - `border_right` - `border_left` - `border_bottom` - `border_top`',
    }).exactOptional(),
    tableRange: TableRangeSchema.meta({
      description:
        'The table range representing the subset of the table to which the updates are applied.',
    }).exactOptional(),
    tableStartLocation: LocationSchema.meta({
      description:
        'The location where the table starts in the document. When specified, the updates are applied to all the cells in the table.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the style of a range of table cells.' })
  .meta({ ref: 'UpdateTableCellStyleRequest' })

export type UpdateTableCellStyleRequest = z.infer<typeof UpdateTableCellStyleRequestSchema>

export const TableColumnPropertiesSchema = z
  .object({
    width: DimensionSchema.meta({
      description: "The width of the column. Set when the column's `width_type` is FIXED_WIDTH.",
    }).exactOptional(),
    widthType: z
      .enum(['WIDTH_TYPE_UNSPECIFIED', 'EVENLY_DISTRIBUTED', 'FIXED_WIDTH'])
      .meta({ description: 'The width type of the column.' })
      .exactOptional(),
  })
  .meta({ description: 'The properties of a column in a table.' })
  .meta({ ref: 'TableColumnProperties' })

export type TableColumnProperties = z.infer<typeof TableColumnPropertiesSchema>

export const UpdateTableColumnPropertiesRequestSchema = z
  .object({
    columnIndices: z
      .array(z.int32())
      .meta({
        description:
          'The list of zero-based column indices whose property should be updated. If no indices are specified, all columns will be updated.',
      })
      .exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"width"`.',
      })
      .exactOptional(),
    tableColumnProperties: TableColumnPropertiesSchema.meta({
      description:
        'The table column properties to update. If the value of `table_column_properties#width` is less than 5 points (5/72 inch), a 400 bad request error is returned.',
    }).exactOptional(),
    tableStartLocation: LocationSchema.meta({
      description: 'The location where the table starts in the document.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the TableColumnProperties of columns in a table.' })
  .meta({ ref: 'UpdateTableColumnPropertiesRequest' })

export type UpdateTableColumnPropertiesRequest = z.infer<
  typeof UpdateTableColumnPropertiesRequestSchema
>

export const TableRowStyleSchema = z
  .object({
    minRowHeight: DimensionSchema.meta({
      description:
        "The minimum height of the row. The row will be rendered in the Docs editor at a height equal to or greater than this value in order to show all the content in the row's cells.",
    }).exactOptional(),
    preventOverflow: z
      .boolean()
      .meta({ description: 'Whether the row cannot overflow across page or column boundaries.' })
      .exactOptional(),
    tableHeader: z
      .boolean()
      .meta({ description: 'Whether the row is a table header.' })
      .exactOptional(),
  })
  .meta({ description: 'Styles that apply to a table row.' })
  .meta({ ref: 'TableRowStyle' })

export type TableRowStyle = z.infer<typeof TableRowStyleSchema>

export const UpdateTableRowStyleRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableRowStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`.',
      })
      .exactOptional(),
    rowIndices: z
      .array(z.int32())
      .meta({
        description:
          'The list of zero-based row indices whose style should be updated. If no indices are specified, all rows will be updated.',
      })
      .exactOptional(),
    tableRowStyle: TableRowStyleSchema.meta({
      description: 'The styles to be set on the rows.',
    }).exactOptional(),
    tableStartLocation: LocationSchema.meta({
      description: 'The location where the table starts in the document.',
    }).exactOptional(),
  })
  .meta({ description: 'Updates the TableRowStyle of rows in a table.' })
  .meta({ ref: 'UpdateTableRowStyleRequest' })

export type UpdateTableRowStyleRequest = z.infer<typeof UpdateTableRowStyleRequestSchema>

export const UpdateTextStyleRequestSchema = z
  .object({
    fields: z
      .string()
      .meta({
        description:
          'The fields that should be updated. At least one field must be specified. The root `text_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      })
      .exactOptional(),
    range: RangeSchema.meta({
      description:
        "The range of text to style. The range may be extended to include adjacent newlines. If the range fully contains a paragraph belonging to a list, the paragraph's bullet is also updated with the matching text style. Ranges cannot be inserted inside a relative UpdateTextStyleRequest.",
    }).exactOptional(),
    textStyle: TextStyleSchema.meta({
      description:
        'The styles to set on the text. If the value for a particular style matches that of the parent, that style will be set to inherit. Certain text style changes may cause other changes in order to to mirror the behavior of the Docs editor. See the documentation of TextStyle for more information.',
    }).exactOptional(),
  })
  .meta({ description: 'Update the styling of text.' })
  .meta({ ref: 'UpdateTextStyleRequest' })

export type UpdateTextStyleRequest = z.infer<typeof UpdateTextStyleRequestSchema>

export const RequestSchema = z
  .object({
    createFooter: CreateFooterRequestSchema.meta({
      description: 'Creates a footer.',
    }).exactOptional(),
    createFootnote: CreateFootnoteRequestSchema.meta({
      description: 'Creates a footnote.',
    }).exactOptional(),
    createHeader: CreateHeaderRequestSchema.meta({
      description: 'Creates a header.',
    }).exactOptional(),
    createNamedRange: CreateNamedRangeRequestSchema.meta({
      description: 'Creates a named range.',
    }).exactOptional(),
    createParagraphBullets: CreateParagraphBulletsRequestSchema.meta({
      description: 'Creates bullets for paragraphs.',
    }).exactOptional(),
    deleteContentRange: DeleteContentRangeRequestSchema.meta({
      description: 'Deletes content from the document.',
    }).exactOptional(),
    deleteFooter: DeleteFooterRequestSchema.meta({
      description: 'Deletes a footer from the document.',
    }).exactOptional(),
    deleteHeader: DeleteHeaderRequestSchema.meta({
      description: 'Deletes a header from the document.',
    }).exactOptional(),
    deleteNamedRange: DeleteNamedRangeRequestSchema.meta({
      description: 'Deletes a named range.',
    }).exactOptional(),
    deleteParagraphBullets: DeleteParagraphBulletsRequestSchema.meta({
      description: 'Deletes bullets from paragraphs.',
    }).exactOptional(),
    deletePositionedObject: DeletePositionedObjectRequestSchema.meta({
      description: 'Deletes a positioned object from the document.',
    }).exactOptional(),
    deleteTableColumn: DeleteTableColumnRequestSchema.meta({
      description: 'Deletes a column from a table.',
    }).exactOptional(),
    deleteTableRow: DeleteTableRowRequestSchema.meta({
      description: 'Deletes a row from a table.',
    }).exactOptional(),
    insertInlineImage: InsertInlineImageRequestSchema.meta({
      description: 'Inserts an inline image at the specified location.',
    }).exactOptional(),
    insertPageBreak: InsertPageBreakRequestSchema.meta({
      description: 'Inserts a page break at the specified location.',
    }).exactOptional(),
    insertSectionBreak: InsertSectionBreakRequestSchema.meta({
      description: 'Inserts a section break at the specified location.',
    }).exactOptional(),
    insertTable: InsertTableRequestSchema.meta({
      description: 'Inserts a table at the specified location.',
    }).exactOptional(),
    insertTableColumn: InsertTableColumnRequestSchema.meta({
      description: 'Inserts an empty column into a table.',
    }).exactOptional(),
    insertTableRow: InsertTableRowRequestSchema.meta({
      description: 'Inserts an empty row into a table.',
    }).exactOptional(),
    insertText: InsertTextRequestSchema.meta({
      description: 'Inserts text at the specified location.',
    }).exactOptional(),
    mergeTableCells: MergeTableCellsRequestSchema.meta({
      description: 'Merges cells in a table.',
    }).exactOptional(),
    pinTableHeaderRows: PinTableHeaderRowsRequestSchema.meta({
      description: 'Updates the number of pinned header rows in a table.',
    }).exactOptional(),
    replaceAllText: ReplaceAllTextRequestSchema.meta({
      description: 'Replaces all instances of the specified text.',
    }).exactOptional(),
    replaceImage: ReplaceImageRequestSchema.meta({
      description: 'Replaces an image in the document.',
    }).exactOptional(),
    replaceNamedRangeContent: ReplaceNamedRangeContentRequestSchema.meta({
      description: 'Replaces the content in a named range.',
    }).exactOptional(),
    unmergeTableCells: UnmergeTableCellsRequestSchema.meta({
      description: 'Unmerges cells in a table.',
    }).exactOptional(),
    updateDocumentStyle: UpdateDocumentStyleRequestSchema.meta({
      description: 'Updates the style of the document.',
    }).exactOptional(),
    updateParagraphStyle: UpdateParagraphStyleRequestSchema.meta({
      description: 'Updates the paragraph style at the specified range.',
    }).exactOptional(),
    updateSectionStyle: UpdateSectionStyleRequestSchema.meta({
      description: 'Updates the section style of the specified range.',
    }).exactOptional(),
    updateTableCellStyle: UpdateTableCellStyleRequestSchema.meta({
      description: 'Updates the style of table cells.',
    }).exactOptional(),
    updateTableColumnProperties: UpdateTableColumnPropertiesRequestSchema.meta({
      description: 'Updates the properties of columns in a table.',
    }).exactOptional(),
    updateTableRowStyle: UpdateTableRowStyleRequestSchema.meta({
      description: 'Updates the row style in a table.',
    }).exactOptional(),
    updateTextStyle: UpdateTextStyleRequestSchema.meta({
      description: 'Updates the text style at the specified range.',
    }).exactOptional(),
  })
  .meta({ description: 'A single update to apply to a document.' })
  .meta({ ref: 'Request' })

export type Request = z.infer<typeof RequestSchema>

export const WriteControlSchema = z
  .object({
    requiredRevisionId: z
      .string()
      .meta({
        description:
          'The optional revision ID of the document the write request is applied to. If this is not the latest revision of the document, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.',
      })
      .exactOptional(),
    targetRevisionId: z
      .string()
      .meta({
        description:
          "The optional target revision ID of the document the write request is applied to. If collaborator changes have occurred after the document was read using the API, the changes produced by this write request are applied against the collaborator changes. This results in a new revision of the document that incorporates both the collaborator changes and the changes in the request, with the Docs server resolving conflicting changes. When using target revision ID, the API client can be thought of as another collaborator of the document. The target revision ID can only be used to write to recent versions of a document. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 bad request error. The request should be tried again after retrieving the latest version of the document. Usually a revision ID remains valid for use as a target revision for several minutes after it's read, but for frequently edited documents this window might be shorter.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Provides control over how write requests are executed.' })
  .meta({ ref: 'WriteControl' })

export type WriteControl = z.infer<typeof WriteControlSchema>

export const BatchUpdateDocumentRequestSchema = z
  .object({
    requests: z
      .array(RequestSchema)
      .meta({ description: 'A list of updates to apply to the document.' })
      .exactOptional(),
    writeControl: WriteControlSchema.meta({
      description: 'Provides control over how write requests are executed.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for BatchUpdateDocument.' })
  .meta({ ref: 'BatchUpdateDocumentRequest' })

export type BatchUpdateDocumentRequest = z.infer<typeof BatchUpdateDocumentRequestSchema>

export const CreateFooterResponseSchema = z
  .object({
    footerId: z.string().meta({ description: 'The ID of the created footer.' }).exactOptional(),
  })
  .meta({ description: 'The result of creating a footer.' })
  .meta({ ref: 'CreateFooterResponse' })

export type CreateFooterResponse = z.infer<typeof CreateFooterResponseSchema>

export const CreateFootnoteResponseSchema = z
  .object({
    footnoteId: z.string().meta({ description: 'The ID of the created footnote.' }).exactOptional(),
  })
  .meta({ description: 'The result of creating a footnote.' })
  .meta({ ref: 'CreateFootnoteResponse' })

export type CreateFootnoteResponse = z.infer<typeof CreateFootnoteResponseSchema>

export const CreateHeaderResponseSchema = z
  .object({
    headerId: z.string().meta({ description: 'The ID of the created header.' }).exactOptional(),
  })
  .meta({ description: 'The result of creating a header.' })
  .meta({ ref: 'CreateHeaderResponse' })

export type CreateHeaderResponse = z.infer<typeof CreateHeaderResponseSchema>

export const CreateNamedRangeResponseSchema = z
  .object({
    namedRangeId: z
      .string()
      .meta({ description: 'The ID of the created named range.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating a named range.' })
  .meta({ ref: 'CreateNamedRangeResponse' })

export type CreateNamedRangeResponse = z.infer<typeof CreateNamedRangeResponseSchema>

export const InsertInlineImageResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The ID of the created InlineObject.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of inserting an inline image.' })
  .meta({ ref: 'InsertInlineImageResponse' })

export type InsertInlineImageResponse = z.infer<typeof InsertInlineImageResponseSchema>

export const InsertInlineSheetsChartResponseSchema = z
  .object({
    objectId: z
      .string()
      .meta({ description: 'The object ID of the inserted chart.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of inserting an embedded Google Sheets chart.' })
  .meta({ ref: 'InsertInlineSheetsChartResponse' })

export type InsertInlineSheetsChartResponse = z.infer<typeof InsertInlineSheetsChartResponseSchema>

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
    createFooter: CreateFooterResponseSchema.meta({
      description: 'The result of creating a footer.',
    }).exactOptional(),
    createFootnote: CreateFootnoteResponseSchema.meta({
      description: 'The result of creating a footnote.',
    }).exactOptional(),
    createHeader: CreateHeaderResponseSchema.meta({
      description: 'The result of creating a header.',
    }).exactOptional(),
    createNamedRange: CreateNamedRangeResponseSchema.meta({
      description: 'The result of creating a named range.',
    }).exactOptional(),
    insertInlineImage: InsertInlineImageResponseSchema.meta({
      description: 'The result of inserting an inline image.',
    }).exactOptional(),
    insertInlineSheetsChart: InsertInlineSheetsChartResponseSchema.meta({
      description: 'The result of inserting an inline Google Sheets chart.',
    }).exactOptional(),
    replaceAllText: ReplaceAllTextResponseSchema.meta({
      description: 'The result of replacing text.',
    }).exactOptional(),
  })
  .meta({ description: 'A single response from an update.' })
  .meta({ ref: 'Response' })

export type Response = z.infer<typeof ResponseSchema>

export const BatchUpdateDocumentResponseSchema = z
  .object({
    documentId: z
      .string()
      .meta({ description: 'The ID of the document to which the updates were applied to.' })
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
  .meta({ description: 'Response message from a BatchUpdateDocument request.' })
  .meta({ ref: 'BatchUpdateDocumentResponse' })

export type BatchUpdateDocumentResponse = z.infer<typeof BatchUpdateDocumentResponseSchema>

export const BulletSchema = z
  .object({
    listId: z
      .string()
      .meta({ description: 'The ID of the list this paragraph belongs to.' })
      .exactOptional(),
    nestingLevel: z
      .int32()
      .meta({ description: 'The nesting level of this paragraph in the list.' })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description: 'The paragraph-specific text style applied to this bullet.',
    }).exactOptional(),
  })
  .meta({ description: 'Describes the bullet of a paragraph.' })
  .meta({ ref: 'Bullet' })

export type Bullet = z.infer<typeof BulletSchema>

export const ColumnBreakSchema = z
  .object({
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. A ColumnBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description:
          'The suggested text style changes to this ColumnBreak, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description:
        'The text style of this ColumnBreak. Similar to text content, like text runs and footnote references, the text style of a column break can affect content layout as well as the styling of text inserted next to it.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A ParagraphElement representing a column break. A column break makes the subsequent text start at the top of the next column.',
  })
  .meta({ ref: 'ColumnBreak' })

export type ColumnBreak = z.infer<typeof ColumnBreakSchema>

export const EquationSchema = z
  .object({
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. An Equation may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A ParagraphElement representing an equation.' })
  .meta({ ref: 'Equation' })

export type Equation = z.infer<typeof EquationSchema>

export const FootnoteReferenceSchema = z
  .object({
    footnoteId: z
      .string()
      .meta({
        description: 'The ID of the footnote that contains the content of this footnote reference.',
      })
      .exactOptional(),
    footnoteNumber: z
      .string()
      .meta({ description: 'The rendered number of this footnote.' })
      .exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. A FootnoteReference may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description:
          'The suggested text style changes to this FootnoteReference, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description: 'The text style of this FootnoteReference.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A ParagraphElement representing a footnote reference. A footnote reference is the inline content rendered with a number and is used to identify the footnote.',
  })
  .meta({ ref: 'FootnoteReference' })

export type FootnoteReference = z.infer<typeof FootnoteReferenceSchema>

export const HorizontalRuleSchema = z
  .object({
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested insertion IDs. A HorizontalRule may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description:
          'The suggested text style changes to this HorizontalRule, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description:
        'The text style of this HorizontalRule. Similar to text content, like text runs and footnote references, the text style of a horizontal rule can affect content layout as well as the styling of text inserted next to it.',
    }).exactOptional(),
  })
  .meta({ description: 'A ParagraphElement representing a horizontal line.' })
  .meta({ ref: 'HorizontalRule' })

export type HorizontalRule = z.infer<typeof HorizontalRuleSchema>

export const InlineObjectElementSchema = z
  .object({
    inlineObjectId: z
      .string()
      .meta({ description: 'The ID of the InlineObject this element contains.' })
      .exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. An InlineObjectElement may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description:
          'The suggested text style changes to this InlineObject, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description:
        'The text style of this InlineObjectElement. Similar to text content, like text runs and footnote references, the text style of an inline object element can affect content layout as well as the styling of text inserted next to it.',
    }).exactOptional(),
  })
  .meta({ description: 'A ParagraphElement that contains an InlineObject.' })
  .meta({ ref: 'InlineObjectElement' })

export type InlineObjectElement = z.infer<typeof InlineObjectElementSchema>

export const PageBreakSchema = z
  .object({
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. A PageBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description: 'The suggested text style changes to this PageBreak, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description:
        'The text style of this PageBreak. Similar to text content, like text runs and footnote references, the text style of a page break can affect content layout as well as the styling of text inserted next to it.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A ParagraphElement representing a page break. A page break makes the subsequent text start at the top of the next page.',
  })
  .meta({ ref: 'PageBreak' })

export type PageBreak = z.infer<typeof PageBreakSchema>

export const PersonPropertiesSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'Output only. The email address linked to this Person. This field is always present.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. The name of the person if it's displayed in the link text instead of the person's email address.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Properties specific to a linked Person.' })
  .meta({ ref: 'PersonProperties' })

export type PersonProperties = z.infer<typeof PersonPropertiesSchema>

export const PersonSchema = z
  .object({
    personId: z
      .string()
      .meta({ description: 'Output only. The unique ID of this link.', readOnly: true })
      .exactOptional(),
    personProperties: PersonPropertiesSchema.meta({
      description: 'Output only. The properties of this Person. This field is always present.',
      readOnly: true,
    }).exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          "IDs for suggestions that remove this person link from the document. A Person might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "IDs for suggestions that insert this person link into the document. A Person might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description: 'The suggested text style changes to this Person, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description: 'The text style of this Person.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A person or email address mentioned in a document. These mentions behave as a single, immutable element containing the person's name or email address.",
  })
  .meta({ ref: 'Person' })

export type Person = z.infer<typeof PersonSchema>

export const RichLinkPropertiesSchema = z
  .object({
    mimeType: z
      .string()
      .meta({
        description:
          "Output only. The [MIME type](https://developers.google.com/drive/api/v3/mime-types) of the RichLink, if there's one (for example, when it's a file in Drive).",
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Output only. The title of the RichLink as displayed in the link. This title matches the title of the linked resource at the time of the insertion or last update of the link. This field is always present.',
        readOnly: true,
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description: 'Output only. The URI to the RichLink. This is always present.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Properties specific to a RichLink.' })
  .meta({ ref: 'RichLinkProperties' })

export type RichLinkProperties = z.infer<typeof RichLinkPropertiesSchema>

export const RichLinkSchema = z
  .object({
    richLinkId: z
      .string()
      .meta({ description: 'Output only. The ID of this link.', readOnly: true })
      .exactOptional(),
    richLinkProperties: RichLinkPropertiesSchema.meta({
      description: 'Output only. The properties of this RichLink. This field is always present.',
      readOnly: true,
    }).exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          "IDs for suggestions that remove this link from the document. A RichLink might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "IDs for suggestions that insert this link into the document. A RichLink might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description: 'The suggested text style changes to this RichLink, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description: 'The text style of this RichLink.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A link to a Google resource (such as a file in Drive, a YouTube video, or a Calendar event).',
  })
  .meta({ ref: 'RichLink' })

export type RichLink = z.infer<typeof RichLinkSchema>

export const TextRunSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'The text of this run. Any non-text elements in the run are replaced with the Unicode character U+E907.',
      })
      .exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. A TextRun may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    suggestedTextStyleChanges: z
      .record(z.string(), SuggestedTextStyleSchema)
      .meta({
        description: 'The suggested text style changes to this run, keyed by suggestion ID.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({ description: 'The text style of this run.' }).exactOptional(),
  })
  .meta({
    description: 'A ParagraphElement that represents a run of text that all has the same styling.',
  })
  .meta({ ref: 'TextRun' })

export type TextRun = z.infer<typeof TextRunSchema>

export const ParagraphElementSchema = z
  .object({
    autoText: AutoTextSchema.meta({
      description: 'An auto text paragraph element.',
    }).exactOptional(),
    columnBreak: ColumnBreakSchema.meta({
      description: 'A column break paragraph element.',
    }).exactOptional(),
    endIndex: z
      .int32()
      .meta({
        description:
          'The zero-base end index of this paragraph element, exclusive, in UTF-16 code units.',
      })
      .exactOptional(),
    equation: EquationSchema.meta({
      description: 'An equation paragraph element.',
    }).exactOptional(),
    footnoteReference: FootnoteReferenceSchema.meta({
      description: 'A footnote reference paragraph element.',
    }).exactOptional(),
    horizontalRule: HorizontalRuleSchema.meta({
      description: 'A horizontal rule paragraph element.',
    }).exactOptional(),
    inlineObjectElement: InlineObjectElementSchema.meta({
      description: 'An inline object paragraph element.',
    }).exactOptional(),
    pageBreak: PageBreakSchema.meta({
      description: 'A page break paragraph element.',
    }).exactOptional(),
    person: PersonSchema.meta({
      description: 'A paragraph element that links to a person or email address.',
    }).exactOptional(),
    richLink: RichLinkSchema.meta({
      description:
        'A paragraph element that links to a Google resource (such as a file in Google Drive, a YouTube video, or a Calendar event.)',
    }).exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description: 'The zero-based start index of this paragraph element, in UTF-16 code units.',
      })
      .exactOptional(),
    textRun: TextRunSchema.meta({ description: 'A text run paragraph element.' }).exactOptional(),
  })
  .meta({ description: 'A ParagraphElement describes content within a Paragraph.' })
  .meta({ ref: 'ParagraphElement' })

export type ParagraphElement = z.infer<typeof ParagraphElementSchema>

export const BulletSuggestionStateSchema = z
  .object({
    listIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to the list_id.' })
      .exactOptional(),
    nestingLevelSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to the nesting_level.' })
      .exactOptional(),
    textStyleSuggestionState: TextStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in text style have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base Bullet have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'BulletSuggestionState' })

export type BulletSuggestionState = z.infer<typeof BulletSuggestionStateSchema>

export const SuggestedBulletSchema = z
  .object({
    bullet: BulletSchema.meta({
      description:
        'A Bullet that only includes the changes made in this suggestion. This can be used along with the bullet_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    bulletSuggestionState: BulletSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base Bullet have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to a Bullet.' })
  .meta({ ref: 'SuggestedBullet' })

export type SuggestedBullet = z.infer<typeof SuggestedBulletSchema>

export const ShadingSuggestionStateSchema = z
  .object({
    backgroundColorSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to the Shading.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base Shading have been changed in this suggested change. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'ShadingSuggestionState' })

export type ShadingSuggestionState = z.infer<typeof ShadingSuggestionStateSchema>

export const ParagraphStyleSuggestionStateSchema = z
  .object({
    alignmentSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to alignment.' })
      .exactOptional(),
    avoidWidowAndOrphanSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to avoid_widow_and_orphan.' })
      .exactOptional(),
    borderBetweenSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_between.' })
      .exactOptional(),
    borderBottomSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_bottom.' })
      .exactOptional(),
    borderLeftSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_left.' })
      .exactOptional(),
    borderRightSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_right.' })
      .exactOptional(),
    borderTopSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_top.' })
      .exactOptional(),
    directionSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to direction.' })
      .exactOptional(),
    headingIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to heading_id.' })
      .exactOptional(),
    indentEndSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to indent_end.' })
      .exactOptional(),
    indentFirstLineSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to indent_first_line.' })
      .exactOptional(),
    indentStartSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to indent_start.' })
      .exactOptional(),
    keepLinesTogetherSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to keep_lines_together.' })
      .exactOptional(),
    keepWithNextSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to keep_with_next.' })
      .exactOptional(),
    lineSpacingSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to line_spacing.' })
      .exactOptional(),
    namedStyleTypeSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to named_style_type.' })
      .exactOptional(),
    pageBreakBeforeSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to page_break_before.' })
      .exactOptional(),
    shadingSuggestionState: ShadingSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in shading have been changed in this suggestion.',
    }).exactOptional(),
    spaceAboveSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to space_above.' })
      .exactOptional(),
    spaceBelowSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to space_below.' })
      .exactOptional(),
    spacingModeSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to spacing_mode.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'ParagraphStyleSuggestionState' })

export type ParagraphStyleSuggestionState = z.infer<typeof ParagraphStyleSuggestionStateSchema>

export const SuggestedParagraphStyleSchema = z
  .object({
    paragraphStyle: ParagraphStyleSchema.meta({
      description:
        'A ParagraphStyle that only includes the changes made in this suggestion. This can be used along with the paragraph_style_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    paragraphStyleSuggestionState: ParagraphStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to a ParagraphStyle.' })
  .meta({ ref: 'SuggestedParagraphStyle' })

export type SuggestedParagraphStyle = z.infer<typeof SuggestedParagraphStyleSchema>

export const ObjectReferencesSchema = z
  .object({
    objectIds: z.array(z.string()).meta({ description: 'The object IDs.' }).exactOptional(),
  })
  .meta({ description: 'A collection of object IDs.' })
  .meta({ ref: 'ObjectReferences' })

export type ObjectReferences = z.infer<typeof ObjectReferencesSchema>

export const ParagraphSchema = z
  .object({
    bullet: BulletSchema.meta({
      description:
        'The bullet for this paragraph. If not present, the paragraph does not belong to a list.',
    }).exactOptional(),
    elements: z
      .array(ParagraphElementSchema)
      .meta({ description: 'The content of the paragraph, broken down into its component parts.' })
      .exactOptional(),
    paragraphStyle: ParagraphStyleSchema.meta({
      description: 'The style of this paragraph.',
    }).exactOptional(),
    positionedObjectIds: z
      .array(z.string())
      .meta({ description: 'The IDs of the positioned objects tethered to this paragraph.' })
      .exactOptional(),
    suggestedBulletChanges: z
      .record(z.string(), SuggestedBulletSchema)
      .meta({ description: "The suggested changes to this paragraph's bullet." })
      .exactOptional(),
    suggestedParagraphStyleChanges: z
      .record(z.string(), SuggestedParagraphStyleSchema)
      .meta({
        description:
          'The suggested paragraph style changes to this paragraph, keyed by suggestion ID.',
      })
      .exactOptional(),
    suggestedPositionedObjectIds: z
      .record(z.string(), ObjectReferencesSchema)
      .meta({
        description:
          'The IDs of the positioned objects suggested to be attached to this paragraph, keyed by suggestion ID.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A StructuralElement representing a paragraph. A paragraph is a range of content that's terminated with a newline character.",
  })
  .meta({ ref: 'Paragraph' })

export type Paragraph = z.infer<typeof ParagraphSchema>

export const SectionBreakSchema = z
  .object({
    sectionStyle: SectionStyleSchema.meta({
      description: 'The style of the section after this section break.',
    }).exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. A SectionBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A StructuralElement representing a section break. A section is a range of content that has the same SectionStyle. A section break represents the start of a new section, and the section style applies to the section after the section break. The document body always begins with a section break.',
  })
  .meta({ ref: 'SectionBreak' })

export type SectionBreak = z.infer<typeof SectionBreakSchema>

export const TableRowStyleSuggestionStateSchema = z
  .object({
    minRowHeightSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to min_row_height.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'TableRowStyleSuggestionState' })

export type TableRowStyleSuggestionState = z.infer<typeof TableRowStyleSuggestionStateSchema>

export const SuggestedTableRowStyleSchema = z
  .object({
    tableRowStyle: TableRowStyleSchema.meta({
      description:
        'A TableRowStyle that only includes the changes made in this suggestion. This can be used along with the table_row_style_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    tableRowStyleSuggestionState: TableRowStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to a TableRowStyle.' })
  .meta({ ref: 'SuggestedTableRowStyle' })

export type SuggestedTableRowStyle = z.infer<typeof SuggestedTableRowStyleSchema>

export const TableCellStyleSuggestionStateSchema = z
  .object({
    backgroundColorSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to background_color.' })
      .exactOptional(),
    borderBottomSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_bottom.' })
      .exactOptional(),
    borderLeftSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_left.' })
      .exactOptional(),
    borderRightSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_right.' })
      .exactOptional(),
    borderTopSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to border_top.' })
      .exactOptional(),
    columnSpanSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to column_span.' })
      .exactOptional(),
    contentAlignmentSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to content_alignment.' })
      .exactOptional(),
    paddingBottomSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to padding_bottom.' })
      .exactOptional(),
    paddingLeftSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to padding_left.' })
      .exactOptional(),
    paddingRightSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to padding_right.' })
      .exactOptional(),
    paddingTopSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to padding_top.' })
      .exactOptional(),
    rowSpanSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to row_span.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'TableCellStyleSuggestionState' })

export type TableCellStyleSuggestionState = z.infer<typeof TableCellStyleSuggestionStateSchema>

export const SuggestedTableCellStyleSchema = z
  .object({
    tableCellStyle: TableCellStyleSchema.meta({
      description:
        'A TableCellStyle that only includes the changes made in this suggestion. This can be used along with the table_cell_style_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    tableCellStyleSuggestionState: TableCellStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to a TableCellStyle.' })
  .meta({ ref: 'SuggestedTableCellStyle' })

export type SuggestedTableCellStyle = z.infer<typeof SuggestedTableCellStyleSchema>

export const TableStyleSchema = z
  .object({
    tableColumnProperties: z
      .array(TableColumnPropertiesSchema)
      .meta({
        description:
          "The properties of each column. Note that in Docs, tables contain rows and rows contain cells, similar to HTML. So the properties for a row can be found on the row's table_row_style.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Styles that apply to a table.' })
  .meta({ ref: 'TableStyle' })

export type TableStyle = z.infer<typeof TableStyleSchema>

type StructuralElementType = {
  endIndex?: number
  paragraph?: z.infer<typeof ParagraphSchema>
  sectionBreak?: z.infer<typeof SectionBreakSchema>
  startIndex?: number
  table?: z.infer<typeof TableSchema>
  tableOfContents?: z.infer<typeof TableOfContentsSchema>
}

export const StructuralElementSchema: z.ZodType<StructuralElementType> = z
  .object({
    endIndex: z
      .int32()
      .meta({
        description:
          'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
      })
      .exactOptional(),
    paragraph: ParagraphSchema.meta({
      description: 'A paragraph type of structural element.',
    }).exactOptional(),
    sectionBreak: SectionBreakSchema.meta({
      description: 'A section break type of structural element.',
    }).exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description: 'The zero-based start index of this structural element, in UTF-16 code units.',
      })
      .exactOptional(),
    table: z
      .lazy(() => TableSchema)
      .meta({ description: 'A table type of structural element.' })
      .exactOptional(),
    tableOfContents: z
      .lazy(() => TableOfContentsSchema)
      .meta({ description: 'A table of contents type of structural element.' })
      .exactOptional(),
  })
  .meta({
    description: 'A StructuralElement describes content that provides structure to the document.',
  })
  .meta({ ref: 'StructuralElement' })

export type StructuralElement = z.infer<typeof StructuralElementSchema>

type TableType = {
  columns?: number
  rows?: number
  suggestedDeletionIds?: string[]
  suggestedInsertionIds?: string[]
  tableRows?: z.infer<typeof TableRowSchema>[]
  tableStyle?: z.infer<typeof TableStyleSchema>
}

export const TableSchema: z.ZodType<TableType> = z
  .object({
    columns: z
      .int32()
      .meta({
        description:
          "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
      })
      .exactOptional(),
    rows: z.int32().meta({ description: 'Number of rows in the table.' }).exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    tableRows: z
      .array(z.lazy(() => TableRowSchema))
      .meta({ description: 'The contents and style of each row.' })
      .exactOptional(),
    tableStyle: TableStyleSchema.meta({ description: 'The style of the table.' }).exactOptional(),
  })
  .meta({ description: 'A StructuralElement representing a table.' })
  .meta({ ref: 'Table' })

export type Table = z.infer<typeof TableSchema>

type TableRowType = {
  endIndex?: number
  startIndex?: number
  suggestedDeletionIds?: string[]
  suggestedInsertionIds?: string[]
  suggestedTableRowStyleChanges?: { [key: string]: z.infer<typeof SuggestedTableRowStyleSchema> }
  tableCells?: z.infer<typeof TableCellSchema>[]
  tableRowStyle?: z.infer<typeof TableRowStyleSchema>
}

export const TableRowSchema: z.ZodType<TableRowType> = z
  .object({
    endIndex: z
      .int32()
      .meta({
        description: 'The zero-based end index of this row, exclusive, in UTF-16 code units.',
      })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({ description: 'The zero-based start index of this row, in UTF-16 code units.' })
      .exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    suggestedTableRowStyleChanges: z
      .record(z.string(), SuggestedTableRowStyleSchema)
      .meta({ description: 'The suggested style changes to this row, keyed by suggestion ID.' })
      .exactOptional(),
    tableCells: z
      .array(z.lazy(() => TableCellSchema))
      .meta({
        description:
          "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
      })
      .exactOptional(),
    tableRowStyle: TableRowStyleSchema.meta({
      description: 'The style of the table row.',
    }).exactOptional(),
  })
  .meta({ description: 'The contents and style of a row in a Table.' })
  .meta({ ref: 'TableRow' })

export type TableRow = z.infer<typeof TableRowSchema>

type TableCellType = {
  content?: z.infer<typeof StructuralElementSchema>[]
  endIndex?: number
  startIndex?: number
  suggestedDeletionIds?: string[]
  suggestedInsertionIds?: string[]
  suggestedTableCellStyleChanges?: { [key: string]: z.infer<typeof SuggestedTableCellStyleSchema> }
  tableCellStyle?: z.infer<typeof TableCellStyleSchema>
}

export const TableCellSchema: z.ZodType<TableCellType> = z
  .object({
    content: z
      .array(z.lazy(() => StructuralElementSchema))
      .meta({ description: 'The content of the cell.' })
      .exactOptional(),
    endIndex: z
      .int32()
      .meta({
        description: 'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
      })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({ description: 'The zero-based start index of this cell, in UTF-16 code units.' })
      .exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      })
      .exactOptional(),
    suggestedTableCellStyleChanges: z
      .record(z.string(), SuggestedTableCellStyleSchema)
      .meta({
        description: 'The suggested changes to the table cell style, keyed by suggestion ID.',
      })
      .exactOptional(),
    tableCellStyle: TableCellStyleSchema.meta({
      description: 'The style of the cell.',
    }).exactOptional(),
  })
  .meta({ description: 'The contents and style of a cell in a Table.' })
  .meta({ ref: 'TableCell' })

export type TableCell = z.infer<typeof TableCellSchema>

type TableOfContentsType = {
  content?: z.infer<typeof StructuralElementSchema>[]
  suggestedDeletionIds?: string[]
  suggestedInsertionIds?: string[]
}

export const TableOfContentsSchema: z.ZodType<TableOfContentsType> = z
  .object({
    content: z
      .array(z.lazy(() => StructuralElementSchema))
      .meta({ description: 'The content of the table of contents.' })
      .exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A StructuralElement representing a table of contents.' })
  .meta({ ref: 'TableOfContents' })

export type TableOfContents = z.infer<typeof TableOfContentsSchema>

export const BodySchema = z
  .object({
    content: z
      .array(StructuralElementSchema)
      .meta({
        description: "The contents of the body. The indexes for the body's content begin at zero.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The document body. The body typically contains the full document contents except for headers, footers, and footnotes.',
  })
  .meta({ ref: 'Body' })

export type Body = z.infer<typeof BodySchema>

export const CropPropertiesSchema = z
  .object({
    angle: z
      .float32()
      .meta({
        description:
          'The clockwise rotation angle of the crop rectangle around its center, in radians. Rotation is applied after the offsets.',
      })
      .exactOptional(),
    offsetBottom: z
      .float32()
      .meta({
        description:
          "The offset specifies how far inwards the bottom edge of the crop rectangle is from the bottom edge of the original content as a fraction of the original content's height.",
      })
      .exactOptional(),
    offsetLeft: z
      .float32()
      .meta({
        description:
          "The offset specifies how far inwards the left edge of the crop rectangle is from the left edge of the original content as a fraction of the original content's width.",
      })
      .exactOptional(),
    offsetRight: z
      .float32()
      .meta({
        description:
          "The offset specifies how far inwards the right edge of the crop rectangle is from the right edge of the original content as a fraction of the original content's width.",
      })
      .exactOptional(),
    offsetTop: z
      .float32()
      .meta({
        description:
          "The offset specifies how far inwards the top edge of the crop rectangle is from the top edge of the original content as a fraction of the original content's height.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The crop properties of an image. The crop rectangle is represented using fractional offsets from the original content's 4 edges. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the image's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the image's original bounding rectangle. - If all offsets and rotation angle are 0, the image is not cropped.",
  })
  .meta({ ref: 'CropProperties' })

export type CropProperties = z.infer<typeof CropPropertiesSchema>

export const CropPropertiesSuggestionStateSchema = z
  .object({
    angleSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to angle.' })
      .exactOptional(),
    offsetBottomSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to offset_bottom.' })
      .exactOptional(),
    offsetLeftSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to offset_left.' })
      .exactOptional(),
    offsetRightSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to offset_right.' })
      .exactOptional(),
    offsetTopSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to offset_top.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base CropProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'CropPropertiesSuggestionState' })

export type CropPropertiesSuggestionState = z.infer<typeof CropPropertiesSuggestionStateSchema>

export const FooterSchema = z
  .object({
    content: z
      .array(StructuralElementSchema)
      .meta({
        description:
          "The contents of the footer. The indexes for a footer's content begin at zero.",
      })
      .exactOptional(),
    footerId: z.string().meta({ description: 'The ID of the footer.' }).exactOptional(),
  })
  .meta({ description: 'A document footer.' })
  .meta({ ref: 'Footer' })

export type Footer = z.infer<typeof FooterSchema>

export const FootnoteSchema = z
  .object({
    content: z
      .array(StructuralElementSchema)
      .meta({
        description:
          "The contents of the footnote. The indexes for a footnote's content begin at zero.",
      })
      .exactOptional(),
    footnoteId: z.string().meta({ description: 'The ID of the footnote.' }).exactOptional(),
  })
  .meta({ description: 'A document footnote.' })
  .meta({ ref: 'Footnote' })

export type Footnote = z.infer<typeof FootnoteSchema>

export const HeaderSchema = z
  .object({
    content: z
      .array(StructuralElementSchema)
      .meta({
        description:
          "The contents of the header. The indexes for a header's content begin at zero.",
      })
      .exactOptional(),
    headerId: z.string().meta({ description: 'The ID of the header.' }).exactOptional(),
  })
  .meta({ description: 'A document header.' })
  .meta({ ref: 'Header' })

export type Header = z.infer<typeof HeaderSchema>

export const EmbeddedDrawingPropertiesSchema = z
  .object({})
  .meta({
    description:
      "The properties of an embedded drawing and used to differentiate the object type. An embedded drawing is one that's created and edited within a document. Note that extensive details are not supported.",
  })
  .meta({ ref: 'EmbeddedDrawingProperties' })

export type EmbeddedDrawingProperties = z.infer<typeof EmbeddedDrawingPropertiesSchema>

export const EmbeddedObjectBorderSchema = z
  .object({
    color: OptionalColorSchema.meta({ description: 'The color of the border.' }).exactOptional(),
    dashStyle: z
      .enum(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH'])
      .meta({ description: 'The dash style of the border.' })
      .exactOptional(),
    propertyState: z
      .enum(['RENDERED', 'NOT_RENDERED'])
      .meta({ description: 'The property state of the border property.' })
      .exactOptional(),
    width: DimensionSchema.meta({ description: 'The width of the border.' }).exactOptional(),
  })
  .meta({ description: 'A border around an EmbeddedObject.' })
  .meta({ ref: 'EmbeddedObjectBorder' })

export type EmbeddedObjectBorder = z.infer<typeof EmbeddedObjectBorderSchema>

export const ImagePropertiesSchema = z
  .object({
    angle: z
      .float32()
      .meta({ description: 'The clockwise rotation angle of the image, in radians.' })
      .exactOptional(),
    brightness: z
      .float32()
      .meta({
        description:
          'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
      })
      .exactOptional(),
    contentUri: z
      .string()
      .meta({
        description:
          "A URI to the image with a default lifetime of 30 minutes. This URI is tagged with the account of the requester. Anyone with the URI effectively accesses the image as the original requester. Access to the image may be lost if the document's sharing settings change.",
      })
      .exactOptional(),
    contrast: z
      .float32()
      .meta({
        description:
          'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
      })
      .exactOptional(),
    cropProperties: CropPropertiesSchema.meta({
      description: 'The crop properties of the image.',
    }).exactOptional(),
    sourceUri: z
      .string()
      .meta({
        description:
          'The source URI is the URI used to insert the image. The source URI can be empty.',
      })
      .exactOptional(),
    transparency: z
      .float32()
      .meta({
        description:
          'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means transparent.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The properties of an image.' })
  .meta({ ref: 'ImageProperties' })

export type ImageProperties = z.infer<typeof ImagePropertiesSchema>

export const SheetsChartReferenceSchema = z
  .object({
    chartId: z
      .int32()
      .meta({
        description:
          "The ID of the specific chart in the Google Sheets spreadsheet that's embedded.",
      })
      .exactOptional(),
    spreadsheetId: z
      .string()
      .meta({
        description: 'The ID of the Google Sheets spreadsheet that contains the source chart.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a linked chart embedded from Google Sheets.' })
  .meta({ ref: 'SheetsChartReference' })

export type SheetsChartReference = z.infer<typeof SheetsChartReferenceSchema>

export const LinkedContentReferenceSchema = z
  .object({
    sheetsChartReference: SheetsChartReferenceSchema.meta({
      description: 'A reference to the linked chart.',
    }).exactOptional(),
  })
  .meta({ description: 'A reference to the external linked source content.' })
  .meta({ ref: 'LinkedContentReference' })

export type LinkedContentReference = z.infer<typeof LinkedContentReferenceSchema>

export const EmbeddedObjectSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'The description of the embedded object. The `title` and `description` are both combined to display alt text.',
      })
      .exactOptional(),
    embeddedDrawingProperties: EmbeddedDrawingPropertiesSchema.meta({
      description: 'The properties of an embedded drawing.',
    }).exactOptional(),
    embeddedObjectBorder: EmbeddedObjectBorderSchema.meta({
      description: 'The border of the embedded object.',
    }).exactOptional(),
    imageProperties: ImagePropertiesSchema.meta({
      description: 'The properties of an image.',
    }).exactOptional(),
    linkedContentReference: LinkedContentReferenceSchema.meta({
      description:
        'A reference to the external linked source content. For example, it contains a reference to the source Google Sheets chart when the embedded object is a linked chart. If unset, then the embedded object is not linked.',
    }).exactOptional(),
    marginBottom: DimensionSchema.meta({
      description: 'The bottom margin of the embedded object.',
    }).exactOptional(),
    marginLeft: DimensionSchema.meta({
      description: 'The left margin of the embedded object.',
    }).exactOptional(),
    marginRight: DimensionSchema.meta({
      description: 'The right margin of the embedded object.',
    }).exactOptional(),
    marginTop: DimensionSchema.meta({
      description: 'The top margin of the embedded object.',
    }).exactOptional(),
    size: SizeSchema.meta({
      description: 'The visible size of the image after cropping.',
    }).exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the embedded object. The `title` and `description` are both combined to display alt text.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An embedded object in the document.' })
  .meta({ ref: 'EmbeddedObject' })

export type EmbeddedObject = z.infer<typeof EmbeddedObjectSchema>

export const InlineObjectPropertiesSchema = z
  .object({
    embeddedObject: EmbeddedObjectSchema.meta({
      description: 'The embedded object of this inline object.',
    }).exactOptional(),
  })
  .meta({ description: 'Properties of an InlineObject.' })
  .meta({ ref: 'InlineObjectProperties' })

export type InlineObjectProperties = z.infer<typeof InlineObjectPropertiesSchema>

export const EmbeddedDrawingPropertiesSuggestionStateSchema = z
  .object({})
  .meta({
    description:
      "A mask that indicates which of the fields on the base EmbeddedDrawingProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'EmbeddedDrawingPropertiesSuggestionState' })

export type EmbeddedDrawingPropertiesSuggestionState = z.infer<
  typeof EmbeddedDrawingPropertiesSuggestionStateSchema
>

export const EmbeddedObjectBorderSuggestionStateSchema = z
  .object({
    colorSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to color.' })
      .exactOptional(),
    dashStyleSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to dash_style.' })
      .exactOptional(),
    propertyStateSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to property_state.' })
      .exactOptional(),
    widthSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to width.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base EmbeddedObjectBorder have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'EmbeddedObjectBorderSuggestionState' })

export type EmbeddedObjectBorderSuggestionState = z.infer<
  typeof EmbeddedObjectBorderSuggestionStateSchema
>

export const ImagePropertiesSuggestionStateSchema = z
  .object({
    angleSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to angle.' })
      .exactOptional(),
    brightnessSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to brightness.' })
      .exactOptional(),
    contentUriSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to content_uri.' })
      .exactOptional(),
    contrastSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to contrast.' })
      .exactOptional(),
    cropPropertiesSuggestionState: CropPropertiesSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in crop_properties have been changed in this suggestion.',
    }).exactOptional(),
    sourceUriSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to source_uri.' })
      .exactOptional(),
    transparencySuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to transparency.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base ImageProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'ImagePropertiesSuggestionState' })

export type ImagePropertiesSuggestionState = z.infer<typeof ImagePropertiesSuggestionStateSchema>

export const SheetsChartReferenceSuggestionStateSchema = z
  .object({
    chartIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to chart_id.' })
      .exactOptional(),
    spreadsheetIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to spreadsheet_id.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base SheetsChartReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'SheetsChartReferenceSuggestionState' })

export type SheetsChartReferenceSuggestionState = z.infer<
  typeof SheetsChartReferenceSuggestionStateSchema
>

export const LinkedContentReferenceSuggestionStateSchema = z
  .object({
    sheetsChartReferenceSuggestionState: SheetsChartReferenceSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in sheets_chart_reference have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base LinkedContentReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'LinkedContentReferenceSuggestionState' })

export type LinkedContentReferenceSuggestionState = z.infer<
  typeof LinkedContentReferenceSuggestionStateSchema
>

export const SizeSuggestionStateSchema = z
  .object({
    heightSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to height.' })
      .exactOptional(),
    widthSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to width.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A mask that indicates which of the fields on the base Size have been changed in this suggestion. For any field set to true, the Size has a new suggested value.',
  })
  .meta({ ref: 'SizeSuggestionState' })

export type SizeSuggestionState = z.infer<typeof SizeSuggestionStateSchema>

export const EmbeddedObjectSuggestionStateSchema = z
  .object({
    descriptionSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to description.' })
      .exactOptional(),
    embeddedDrawingPropertiesSuggestionState: EmbeddedDrawingPropertiesSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in embedded_drawing_properties have been changed in this suggestion.',
    }).exactOptional(),
    embeddedObjectBorderSuggestionState: EmbeddedObjectBorderSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in embedded_object_border have been changed in this suggestion.',
    }).exactOptional(),
    imagePropertiesSuggestionState: ImagePropertiesSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in image_properties have been changed in this suggestion.',
    }).exactOptional(),
    linkedContentReferenceSuggestionState: LinkedContentReferenceSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in linked_content_reference have been changed in this suggestion.',
    }).exactOptional(),
    marginBottomSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_bottom.' })
      .exactOptional(),
    marginLeftSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_left.' })
      .exactOptional(),
    marginRightSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_right.' })
      .exactOptional(),
    marginTopSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_top.' })
      .exactOptional(),
    sizeSuggestionState: SizeSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in size have been changed in this suggestion.',
    }).exactOptional(),
    titleSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to title.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base EmbeddedObject have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'EmbeddedObjectSuggestionState' })

export type EmbeddedObjectSuggestionState = z.infer<typeof EmbeddedObjectSuggestionStateSchema>

export const InlineObjectPropertiesSuggestionStateSchema = z
  .object({
    embeddedObjectSuggestionState: EmbeddedObjectSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in embedded_object have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'InlineObjectPropertiesSuggestionState' })

export type InlineObjectPropertiesSuggestionState = z.infer<
  typeof InlineObjectPropertiesSuggestionStateSchema
>

export const SuggestedInlineObjectPropertiesSchema = z
  .object({
    inlineObjectProperties: InlineObjectPropertiesSchema.meta({
      description:
        'An InlineObjectProperties that only includes the changes made in this suggestion. This can be used along with the inline_object_properties_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    inlineObjectPropertiesSuggestionState: InlineObjectPropertiesSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to InlineObjectProperties.' })
  .meta({ ref: 'SuggestedInlineObjectProperties' })

export type SuggestedInlineObjectProperties = z.infer<typeof SuggestedInlineObjectPropertiesSchema>

export const InlineObjectSchema = z
  .object({
    inlineObjectProperties: InlineObjectPropertiesSchema.meta({
      description: 'The properties of this inline object.',
    }).exactOptional(),
    objectId: z
      .string()
      .meta({
        description: 'The ID of this inline object. Can be used to update an object’s properties.',
      })
      .exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInlineObjectPropertiesChanges: z
      .record(z.string(), SuggestedInlineObjectPropertiesSchema)
      .meta({
        description:
          'The suggested changes to the inline object properties, keyed by suggestion ID.',
      })
      .exactOptional(),
    suggestedInsertionId: z
      .string()
      .meta({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object that appears inline with text. An InlineObject contains an EmbeddedObject such as an image.',
  })
  .meta({ ref: 'InlineObject' })

export type InlineObject = z.infer<typeof InlineObjectSchema>

export const NestingLevelSchema = z
  .object({
    bulletAlignment: z
      .enum(['BULLET_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
      .meta({
        description:
          'The alignment of the bullet within the space allotted for rendering the bullet.',
      })
      .exactOptional(),
    glyphFormat: z
      .string()
      .meta({
        description:
          "The format string used by bullets at this level of nesting. The glyph format contains one or more placeholders, and these placeholders are replaced with the appropriate values depending on the glyph_type or glyph_symbol. The placeholders follow the pattern `%[nesting_level]`. Furthermore, placeholders can have prefixes and suffixes. Thus, the glyph format follows the pattern `%[nesting_level]`. Note that the prefix and suffix are optional and can be arbitrary strings. For example, the glyph format `%0.` indicates that the rendered glyph will replace the placeholder with the corresponding glyph for nesting level 0 followed by a period as the suffix. So a list with a glyph type of UPPER_ALPHA and glyph format `%0.` at nesting level 0 will result in a list with rendered glyphs `A.` `B.` `C.` The glyph format can contain placeholders for the current nesting level as well as placeholders for parent nesting levels. For example, a list can have a glyph format of `%0.` at nesting level 0 and a glyph format of `%0.%1.` at nesting level 1. Assuming both nesting levels have DECIMAL glyph types, this would result in a list with rendered glyphs `1.` `2.` ` 2.1.` ` 2.2.` `3.` For nesting levels that are ordered, the string that replaces a placeholder in the glyph format for a particular paragraph depends on the paragraph's order within the list.",
      })
      .exactOptional(),
    glyphSymbol: z
      .string()
      .meta({
        description:
          'A custom glyph symbol used by bullets when paragraphs at this level of nesting are unordered. The glyph symbol replaces placeholders within the glyph_format. For example, if the glyph_symbol is the solid circle corresponding to Unicode U+25cf code point and the glyph_format is `%0`, the rendered glyph would be the solid circle.',
      })
      .exactOptional(),
    glyphType: z
      .enum([
        'GLYPH_TYPE_UNSPECIFIED',
        'NONE',
        'DECIMAL',
        'ZERO_DECIMAL',
        'UPPER_ALPHA',
        'ALPHA',
        'UPPER_ROMAN',
        'ROMAN',
      ])
      .meta({
        description:
          "The type of glyph used by bullets when paragraphs at this level of nesting are ordered. The glyph type determines the type of glyph used to replace placeholders within the glyph_format when paragraphs at this level of nesting are ordered. For example, if the nesting level is 0, the glyph_format is `%0.` and the glyph type is DECIMAL, then the rendered glyph would replace the placeholder `%0` in the glyph format with a number corresponding to list item's order within the list.",
      })
      .exactOptional(),
    indentFirstLine: DimensionSchema.meta({
      description:
        'The amount of indentation for the first line of paragraphs at this level of nesting.',
    }).exactOptional(),
    indentStart: DimensionSchema.meta({
      description:
        "The amount of indentation for paragraphs at this level of nesting. Applied to the side that corresponds to the start of the text, based on the paragraph's content direction.",
    }).exactOptional(),
    startNumber: z
      .int32()
      .meta({
        description:
          'The number of the first list item at this nesting level. A value of 0 is treated as a value of 1 for lettered lists and Roman numeral lists. For values of both 0 and 1, lettered and Roman numeral lists will begin at `a` and `i` respectively. This value is ignored for nesting levels with unordered glyphs.',
      })
      .exactOptional(),
    textStyle: TextStyleSchema.meta({
      description: 'The text style of bullets at this level of nesting.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  })
  .meta({ ref: 'NestingLevel' })

export type NestingLevel = z.infer<typeof NestingLevelSchema>

export const ListPropertiesSchema = z
  .object({
    nestingLevels: z
      .array(NestingLevelSchema)
      .meta({
        description:
          'Describes the properties of the bullets at the associated level. A list has at most 9 levels of nesting with nesting level 0 corresponding to the top-most level and nesting level 8 corresponding to the most nested level. The nesting levels are returned in ascending order with the least nested returned first.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The properties of a list that describe the look and feel of bullets belonging to paragraphs associated with a list.',
  })
  .meta({ ref: 'ListProperties' })

export type ListProperties = z.infer<typeof ListPropertiesSchema>

export const NestingLevelSuggestionStateSchema = z
  .object({
    bulletAlignmentSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to bullet_alignment.' })
      .exactOptional(),
    glyphFormatSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to glyph_format.' })
      .exactOptional(),
    glyphSymbolSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to glyph_symbol.' })
      .exactOptional(),
    glyphTypeSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to glyph_type.' })
      .exactOptional(),
    indentFirstLineSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to indent_first_line.' })
      .exactOptional(),
    indentStartSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to indent_start.' })
      .exactOptional(),
    startNumberSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to start_number.' })
      .exactOptional(),
    textStyleSuggestionState: TextStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in text style have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base NestingLevel have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'NestingLevelSuggestionState' })

export type NestingLevelSuggestionState = z.infer<typeof NestingLevelSuggestionStateSchema>

export const ListPropertiesSuggestionStateSchema = z
  .object({
    nestingLevelsSuggestionStates: z
      .array(NestingLevelSuggestionStateSchema)
      .meta({
        description:
          'A mask that indicates which of the fields on the corresponding NestingLevel in nesting_levels have been changed in this suggestion. The nesting level suggestion states are returned in ascending order of the nesting level with the least nested returned first.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'ListPropertiesSuggestionState' })

export type ListPropertiesSuggestionState = z.infer<typeof ListPropertiesSuggestionStateSchema>

export const SuggestedListPropertiesSchema = z
  .object({
    listProperties: ListPropertiesSchema.meta({
      description:
        'A ListProperties that only includes the changes made in this suggestion. This can be used along with the list_properties_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    listPropertiesSuggestionState: ListPropertiesSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to ListProperties.' })
  .meta({ ref: 'SuggestedListProperties' })

export type SuggestedListProperties = z.infer<typeof SuggestedListPropertiesSchema>

export const ListSchema = z
  .object({
    listProperties: ListPropertiesSchema.meta({
      description: 'The properties of the list.',
    }).exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this list.',
      })
      .exactOptional(),
    suggestedInsertionId: z
      .string()
      .meta({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      })
      .exactOptional(),
    suggestedListPropertiesChanges: z
      .record(z.string(), SuggestedListPropertiesSchema)
      .meta({
        description: 'The suggested changes to the list properties, keyed by suggestion ID.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A List represents the list attributes for a group of paragraphs that all belong to the same list. A paragraph that's part of a list has a reference to the list's ID in its bullet.",
  })
  .meta({ ref: 'List' })

export type List = z.infer<typeof ListSchema>

export const NamedRangeSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the named range.' }).exactOptional(),
    namedRangeId: z.string().meta({ description: 'The ID of the named range.' }).exactOptional(),
    ranges: z
      .array(RangeSchema)
      .meta({ description: 'The ranges that belong to this named range.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of Ranges with the same named range ID. Named ranges allow developers to associate parts of a document with an arbitrary user-defined label so their contents can be programmatically read or edited later. A document can contain multiple named ranges with the same name, but every named range has a unique ID. A named range is created with a single Range, and content inserted inside a named range generally expands that range. However, certain document changes can cause the range to be split into multiple ranges. Named ranges are not private. All applications and collaborators that have access to the document can see its named ranges.',
  })
  .meta({ ref: 'NamedRange' })

export type NamedRange = z.infer<typeof NamedRangeSchema>

export const NamedRangesSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name that all the named ranges share.' })
      .exactOptional(),
    namedRanges: z
      .array(NamedRangeSchema)
      .meta({ description: 'The NamedRanges that share the same name.' })
      .exactOptional(),
  })
  .meta({
    description: 'A collection of all the NamedRanges in the document that share a given name.',
  })
  .meta({ ref: 'NamedRanges' })

export type NamedRanges = z.infer<typeof NamedRangesSchema>

export const NamedStyleSchema = z
  .object({
    namedStyleType: z
      .enum([
        'NAMED_STYLE_TYPE_UNSPECIFIED',
        'NORMAL_TEXT',
        'TITLE',
        'SUBTITLE',
        'HEADING_1',
        'HEADING_2',
        'HEADING_3',
        'HEADING_4',
        'HEADING_5',
        'HEADING_6',
      ])
      .meta({ description: 'The type of this named style.' })
      .exactOptional(),
    paragraphStyle: ParagraphStyleSchema.meta({
      description: 'The paragraph style of this named style.',
    }).exactOptional(),
    textStyle: TextStyleSchema.meta({
      description: 'The text style of this named style.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A named style. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from this named style when they have the same named style type.',
  })
  .meta({ ref: 'NamedStyle' })

export type NamedStyle = z.infer<typeof NamedStyleSchema>

export const NamedStylesSchema = z
  .object({
    styles: z
      .array(NamedStyleSchema)
      .meta({
        description:
          "The named styles. There's an entry for each of the possible named style types.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The named styles. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from these named styles.',
  })
  .meta({ ref: 'NamedStyles' })

export type NamedStyles = z.infer<typeof NamedStylesSchema>

export const PositionedObjectPositioningSchema = z
  .object({
    layout: z
      .enum([
        'POSITIONED_OBJECT_LAYOUT_UNSPECIFIED',
        'WRAP_TEXT',
        'BREAK_LEFT',
        'BREAK_RIGHT',
        'BREAK_LEFT_RIGHT',
        'IN_FRONT_OF_TEXT',
        'BEHIND_TEXT',
      ])
      .meta({ description: 'The layout of this positioned object.' })
      .exactOptional(),
    leftOffset: DimensionSchema.meta({
      description:
        "The offset of the left edge of the positioned object relative to the beginning of the Paragraph it's tethered to. The exact positioning of the object can depend on other content in the document and the document's styling.",
    }).exactOptional(),
    topOffset: DimensionSchema.meta({
      description:
        "The offset of the top edge of the positioned object relative to the beginning of the Paragraph it's tethered to. The exact positioning of the object can depend on other content in the document and the document's styling.",
    }).exactOptional(),
  })
  .meta({
    description:
      "The positioning of a PositionedObject. The positioned object is positioned relative to the beginning of the Paragraph it's tethered to.",
  })
  .meta({ ref: 'PositionedObjectPositioning' })

export type PositionedObjectPositioning = z.infer<typeof PositionedObjectPositioningSchema>

export const PositionedObjectPropertiesSchema = z
  .object({
    embeddedObject: EmbeddedObjectSchema.meta({
      description: 'The embedded object of this positioned object.',
    }).exactOptional(),
    positioning: PositionedObjectPositioningSchema.meta({
      description:
        'The positioning of this positioned object relative to the newline of the Paragraph that references this positioned object.',
    }).exactOptional(),
  })
  .meta({ description: 'Properties of a PositionedObject.' })
  .meta({ ref: 'PositionedObjectProperties' })

export type PositionedObjectProperties = z.infer<typeof PositionedObjectPropertiesSchema>

export const PositionedObjectPositioningSuggestionStateSchema = z
  .object({
    layoutSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to layout.' })
      .exactOptional(),
    leftOffsetSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to left_offset.' })
      .exactOptional(),
    topOffsetSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to top_offset.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base PositionedObjectPositioning have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'PositionedObjectPositioningSuggestionState' })

export type PositionedObjectPositioningSuggestionState = z.infer<
  typeof PositionedObjectPositioningSuggestionStateSchema
>

export const PositionedObjectPropertiesSuggestionStateSchema = z
  .object({
    embeddedObjectSuggestionState: EmbeddedObjectSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in embedded_object have been changed in this suggestion.',
    }).exactOptional(),
    positioningSuggestionState: PositionedObjectPositioningSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in positioning have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'PositionedObjectPropertiesSuggestionState' })

export type PositionedObjectPropertiesSuggestionState = z.infer<
  typeof PositionedObjectPropertiesSuggestionStateSchema
>

export const SuggestedPositionedObjectPropertiesSchema = z
  .object({
    positionedObjectProperties: PositionedObjectPropertiesSchema.meta({
      description:
        'A PositionedObjectProperties that only includes the changes made in this suggestion. This can be used along with the positioned_object_properties_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    positionedObjectPropertiesSuggestionState: PositionedObjectPropertiesSuggestionStateSchema.meta(
      {
        description:
          'A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion.',
      },
    ).exactOptional(),
  })
  .meta({ description: 'A suggested change to PositionedObjectProperties.' })
  .meta({ ref: 'SuggestedPositionedObjectProperties' })

export type SuggestedPositionedObjectProperties = z.infer<
  typeof SuggestedPositionedObjectPropertiesSchema
>

export const PositionedObjectSchema = z
  .object({
    objectId: z.string().meta({ description: 'The ID of this positioned object.' }).exactOptional(),
    positionedObjectProperties: PositionedObjectPropertiesSchema.meta({
      description: 'The properties of this positioned object.',
    }).exactOptional(),
    suggestedDeletionIds: z
      .array(z.string())
      .meta({
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      })
      .exactOptional(),
    suggestedInsertionId: z
      .string()
      .meta({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      })
      .exactOptional(),
    suggestedPositionedObjectPropertiesChanges: z
      .record(z.string(), SuggestedPositionedObjectPropertiesSchema)
      .meta({
        description:
          'The suggested changes to the positioned object properties, keyed by suggestion ID.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An object that's tethered to a Paragraph and positioned relative to the beginning of the paragraph. A PositionedObject contains an EmbeddedObject such as an image.",
  })
  .meta({ ref: 'PositionedObject' })

export type PositionedObject = z.infer<typeof PositionedObjectSchema>

export const DocumentStyleSuggestionStateSchema = z
  .object({
    backgroundSuggestionState: BackgroundSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in background have been changed in this suggestion.',
    }).exactOptional(),
    defaultFooterIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to default_footer_id.' })
      .exactOptional(),
    defaultHeaderIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to default_header_id.' })
      .exactOptional(),
    evenPageFooterIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to even_page_footer_id.' })
      .exactOptional(),
    evenPageHeaderIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to even_page_header_id.' })
      .exactOptional(),
    firstPageFooterIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to first_page_footer_id.' })
      .exactOptional(),
    firstPageHeaderIdSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to first_page_header_id.' })
      .exactOptional(),
    flipPageOrientationSuggested: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates if there was a suggested change to flip_page_orientation.',
      })
      .exactOptional(),
    marginBottomSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_bottom.' })
      .exactOptional(),
    marginFooterSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_footer.' })
      .exactOptional(),
    marginHeaderSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_header.' })
      .exactOptional(),
    marginLeftSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_left.' })
      .exactOptional(),
    marginRightSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_right.' })
      .exactOptional(),
    marginTopSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to margin_top.' })
      .exactOptional(),
    pageNumberStartSuggested: z
      .boolean()
      .meta({ description: 'Indicates if there was a suggested change to page_number_start.' })
      .exactOptional(),
    pageSizeSuggestionState: SizeSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in size have been changed in this suggestion.',
    }).exactOptional(),
    useCustomHeaderFooterMarginsSuggested: z
      .boolean()
      .meta({
        description:
          'Indicates if there was a suggested change to use_custom_header_footer_margins.',
      })
      .exactOptional(),
    useEvenPageHeaderFooterSuggested: z
      .boolean()
      .meta({
        description: 'Indicates if there was a suggested change to use_even_page_header_footer.',
      })
      .exactOptional(),
    useFirstPageHeaderFooterSuggested: z
      .boolean()
      .meta({
        description: 'Indicates if there was a suggested change to use_first_page_header_footer.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .meta({ ref: 'DocumentStyleSuggestionState' })

export type DocumentStyleSuggestionState = z.infer<typeof DocumentStyleSuggestionStateSchema>

export const SuggestedDocumentStyleSchema = z
  .object({
    documentStyle: DocumentStyleSchema.meta({
      description:
        'A DocumentStyle that only includes the changes made in this suggestion. This can be used along with the document_style_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    documentStyleSuggestionState: DocumentStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to the DocumentStyle.' })
  .meta({ ref: 'SuggestedDocumentStyle' })

export type SuggestedDocumentStyle = z.infer<typeof SuggestedDocumentStyleSchema>

export const NamedStyleSuggestionStateSchema = z
  .object({
    namedStyleType: z
      .enum([
        'NAMED_STYLE_TYPE_UNSPECIFIED',
        'NORMAL_TEXT',
        'TITLE',
        'SUBTITLE',
        'HEADING_1',
        'HEADING_2',
        'HEADING_3',
        'HEADING_4',
        'HEADING_5',
        'HEADING_6',
      ])
      .meta({
        description:
          'The named style type that this suggestion state corresponds to. This field is provided as a convenience for matching the NamedStyleSuggestionState with its corresponding NamedStyle.',
      })
      .exactOptional(),
    paragraphStyleSuggestionState: ParagraphStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in paragraph style have been changed in this suggestion.',
    }).exactOptional(),
    textStyleSuggestionState: TextStyleSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields in text style have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggestion state of a NamedStyle message.' })
  .meta({ ref: 'NamedStyleSuggestionState' })

export type NamedStyleSuggestionState = z.infer<typeof NamedStyleSuggestionStateSchema>

export const NamedStylesSuggestionStateSchema = z
  .object({
    stylesSuggestionStates: z
      .array(NamedStyleSuggestionStateSchema)
      .meta({
        description:
          'A mask that indicates which of the fields on the corresponding NamedStyle in styles have been changed in this suggestion. The order of these named style suggestion states matches the order of the corresponding named style within the named styles suggestion.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The suggestion state of a NamedStyles message.' })
  .meta({ ref: 'NamedStylesSuggestionState' })

export type NamedStylesSuggestionState = z.infer<typeof NamedStylesSuggestionStateSchema>

export const SuggestedNamedStylesSchema = z
  .object({
    namedStyles: NamedStylesSchema.meta({
      description:
        'A NamedStyles that only includes the changes made in this suggestion. This can be used along with the named_styles_suggestion_state to see which fields have changed and their new values.',
    }).exactOptional(),
    namedStylesSuggestionState: NamedStylesSuggestionStateSchema.meta({
      description:
        'A mask that indicates which of the fields on the base NamedStyles have been changed in this suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'A suggested change to the NamedStyles.' })
  .meta({ ref: 'SuggestedNamedStyles' })

export type SuggestedNamedStyles = z.infer<typeof SuggestedNamedStylesSchema>

export const DocumentSchema = z
  .object({
    body: BodySchema.meta({
      description: 'Output only. The main body of the document.',
    }).exactOptional(),
    documentId: z
      .string()
      .meta({ description: 'Output only. The ID of the document.' })
      .exactOptional(),
    documentStyle: DocumentStyleSchema.meta({
      description: 'Output only. The style of the document.',
    }).exactOptional(),
    footers: z
      .record(z.string(), FooterSchema)
      .meta({ description: 'Output only. The footers in the document, keyed by footer ID.' })
      .exactOptional(),
    footnotes: z
      .record(z.string(), FootnoteSchema)
      .meta({ description: 'Output only. The footnotes in the document, keyed by footnote ID.' })
      .exactOptional(),
    headers: z
      .record(z.string(), HeaderSchema)
      .meta({ description: 'Output only. The headers in the document, keyed by header ID.' })
      .exactOptional(),
    inlineObjects: z
      .record(z.string(), InlineObjectSchema)
      .meta({ description: 'Output only. The inline objects in the document, keyed by object ID.' })
      .exactOptional(),
    lists: z
      .record(z.string(), ListSchema)
      .meta({ description: 'Output only. The lists in the document, keyed by list ID.' })
      .exactOptional(),
    namedRanges: z
      .record(z.string(), NamedRangesSchema)
      .meta({ description: 'Output only. The named ranges in the document, keyed by name.' })
      .exactOptional(),
    namedStyles: NamedStylesSchema.meta({
      description: 'Output only. The named styles of the document.',
    }).exactOptional(),
    positionedObjects: z
      .record(z.string(), PositionedObjectSchema)
      .meta({
        description: 'Output only. The positioned objects in the document, keyed by object ID.',
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
      })
      .exactOptional(),
    suggestedDocumentStyleChanges: z
      .record(z.string(), SuggestedDocumentStyleSchema)
      .meta({
        description:
          'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
      })
      .exactOptional(),
    suggestedNamedStylesChanges: z
      .record(z.string(), SuggestedNamedStylesSchema)
      .meta({
        description:
          'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
      })
      .exactOptional(),
    suggestionsViewMode: z
      .enum([
        'DEFAULT_FOR_CURRENT_ACCESS',
        'SUGGESTIONS_INLINE',
        'PREVIEW_SUGGESTIONS_ACCEPTED',
        'PREVIEW_WITHOUT_SUGGESTIONS',
      ])
      .meta({
        description:
          'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the document.' }).exactOptional(),
  })
  .meta({ description: 'A Google Docs document.' })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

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
        'https://www.googleapis.com/auth/documents':
          'See, edit, create, and delete all your Google Docs documents',
        'https://www.googleapis.com/auth/documents.readonly': 'See all your Google Docs documents',
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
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
        'https://www.googleapis.com/auth/documents':
          'See, edit, create, and delete all your Google Docs documents',
        'https://www.googleapis.com/auth/documents.readonly': 'See all your Google Docs documents',
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
