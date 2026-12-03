import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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

export const ColorSchema = type({ 'rgbColor?': RgbColorSchema.describe('The RGB color value.') })
  .describe('A solid color.')
  .configure({ ref: 'Color' })

export type Color = typeof ColorSchema.infer

export const OptionalColorSchema = type({
  'color?': ColorSchema.describe(
    'If set, this will be used as an opaque color. If unset, this represents a transparent color.',
  ),
})
  .describe('A color that can either be fully opaque or fully transparent.')
  .configure({ ref: 'OptionalColor' })

export type OptionalColor = typeof OptionalColorSchema.infer

export const DimensionSchema = type({
  'magnitude?': type('number').describe('The magnitude.'),
  'unit?': type("'UNIT_UNSPECIFIED' | 'PT'").describe('The units for magnitude.'),
})
  .describe('A magnitude in a single direction in the specified units.')
  .configure({ ref: 'Dimension' })

export type Dimension = typeof DimensionSchema.infer

export const LinkSchema = type({
  'bookmarkId?': type('string').describe('The ID of a bookmark in this document.'),
  'headingId?': type('string').describe('The ID of a heading in this document.'),
  'url?': type('string').describe('An external URL.'),
})
  .describe('A reference to another portion of a document or an external URL resource.')
  .configure({ ref: 'Link' })

export type Link = typeof LinkSchema.infer

export const WeightedFontFamilySchema = type({
  'fontFamily?': type('string').describe(
    'The font family of the text. The font family can be any font from the Font menu in Docs or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
  ),
  'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The weight of the font. This field can have any value that\'s a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. The default value is `400` ("normal"). The font weight makes up just one component of the rendered font weight. A combination of the `weight` and the text style\'s resolved `bold` value determine the rendered weight, after accounting for inheritance: * If the text is bold and the weight is less than `400`, the rendered weight is 400. * If the text is bold and the weight is greater than or equal to `400` but is less than `700`, the rendered weight is `700`. * If the weight is greater than or equal to `700`, the rendered weight is equal to the weight. * If the text is not bold, the rendered weight is equal to the weight.',
  ),
})
  .describe('Represents a font family and weight of text.')
  .configure({ ref: 'WeightedFontFamily' })

export type WeightedFontFamily = typeof WeightedFontFamilySchema.infer

export const TextStyleSchema = type({
  'backgroundColor?': OptionalColorSchema.describe(
    'The background color of the text. If set, the color is either an RGB color or transparent, depending on the `color` field.',
  ),
  'baselineOffset?': type(
    "'BASELINE_OFFSET_UNSPECIFIED' | 'NONE' | 'SUPERSCRIPT' | 'SUBSCRIPT'",
  ).describe(
    "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. Changes in this field don't affect the `font_size`.",
  ),
  'bold?': type('boolean').describe('Whether or not the text is rendered as bold.'),
  'fontSize?': DimensionSchema.describe("The size of the text's font."),
  'foregroundColor?': OptionalColorSchema.describe(
    'The foreground color of the text. If set, the color is either an RGB color or transparent, depending on the `color` field.',
  ),
  'italic?': type('boolean').describe('Whether or not the text is italicized.'),
  'link?': LinkSchema.describe(
    'The hyperlink destination of the text. If unset, there\'s no link. Links are not inherited from parent text. Changing the link in an update request causes some other changes to the text style of the range: * When setting a link, the text foreground color will be updated to the default link color and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults. * Setting a link on a text range that overlaps with an existing link will also update the existing link to point to the new URL. * Links are not settable on newline characters. As a result, setting a link on a text range that crosses a paragraph boundary, such as `"ABC\\n123"`, will separate the newline character(s) into their own text runs. The link will be applied separately to the runs before and after the newline. * Removing a link will update the text style of the range to match the style of the preceding text (or the default text styles if the preceding text is another link) unless different styles are being set in the same request.',
  ),
  'smallCaps?': type('boolean').describe('Whether or not the text is in small capital letters.'),
  'strikethrough?': type('boolean').describe('Whether or not the text is struck through.'),
  'underline?': type('boolean').describe('Whether or not the text is underlined.'),
  'weightedFontFamily?': WeightedFontFamilySchema.describe(
    'The font family and rendered weight of the text. If an update request specifies values for both `weighted_font_family` and `bold`, the `weighted_font_family` is applied first, then `bold`. If `weighted_font_family#weight` is not set, it defaults to `400`. If `weighted_font_family` is set, then `weighted_font_family#font_family` must also be set with a non-empty value. Otherwise, a 400 bad request error is returned.',
  ),
})
  .describe(
    "Represents the styling that can be applied to text. Inherited text styles are represented as unset fields in this message. A text style's parent depends on where the text style is defined: * The TextStyle of text in a Paragraph inherits from the paragraph's corresponding named style type. * The TextStyle on a named style inherits from the normal text named style. * The TextStyle of the normal text named style inherits from the default text style in the Docs editor. * The TextStyle on a Paragraph element that's contained in a table may inherit its text style from the table style. If the text style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  )
  .configure({ ref: 'TextStyle' })

export type TextStyle = typeof TextStyleSchema.infer

export const TextStyleSuggestionStateSchema = type({
  'backgroundColorSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to background_color.',
  ),
  'baselineOffsetSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to baseline_offset.',
  ),
  'boldSuggested?': type('boolean').describe('Indicates if there was a suggested change to bold.'),
  'fontSizeSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to font_size.',
  ),
  'foregroundColorSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to foreground_color.',
  ),
  'italicSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to italic.',
  ),
  'linkSuggested?': type('boolean').describe('Indicates if there was a suggested change to link.'),
  'smallCapsSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to small_caps.',
  ),
  'strikethroughSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to strikethrough.',
  ),
  'underlineSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to underline.',
  ),
  'weightedFontFamilySuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to weighted_font_family.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'TextStyleSuggestionState' })

export type TextStyleSuggestionState = typeof TextStyleSuggestionStateSchema.infer

export const SuggestedTextStyleSchema = type({
  'textStyle?': TextStyleSchema.describe(
    'A TextStyle that only includes the changes made in this suggestion. This can be used along with the text_style_suggestion_state to see which fields have changed and their new values.',
  ),
  'textStyleSuggestionState?': TextStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to a TextStyle.')
  .configure({ ref: 'SuggestedTextStyle' })

export type SuggestedTextStyle = typeof SuggestedTextStyleSchema.infer

export const AutoTextSchema = type({
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "The suggested insertion IDs. An AutoText may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this AutoText, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe('The text style of this AutoText.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'PAGE_NUMBER' | 'PAGE_COUNT'").describe(
    'The type of this auto text.',
  ),
})
  .describe(
    "A ParagraphElement representing a spot in the text that's dynamically replaced with content that can change over time, like a page number.",
  )
  .configure({ ref: 'AutoText' })

export type AutoText = typeof AutoTextSchema.infer

export const BackgroundSchema = type({
  'color?': OptionalColorSchema.describe('The background color.'),
})
  .describe('Represents the background of a document.')
  .configure({ ref: 'Background' })

export type Background = typeof BackgroundSchema.infer

export const BackgroundSuggestionStateSchema = type({
  'backgroundColorSuggested?': type('boolean').describe(
    'Indicates whether the current background color has been modified in this suggestion.',
  ),
})
  .describe(
    'A mask that indicates which of the fields on the base Background have been changed in this suggestion. For any field set to true, the Backgound has a new suggested value.',
  )
  .configure({ ref: 'BackgroundSuggestionState' })

export type BackgroundSuggestionState = typeof BackgroundSuggestionStateSchema.infer

export const LocationSchema = type({
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based index, in UTF-16 code units. The index is relative to the beginning of the segment specified by segment_id.',
  ),
  'segmentId?': type('string').describe(
    "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
  ),
})
  .describe('A particular location in the document.')
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const CreateFooterRequestSchema = type({
  'sectionBreakLocation?': LocationSchema.describe(
    'The location of the SectionBreak immediately preceding the section whose SectionStyle this footer should belong to. If this is unset or refers to the first section break in the document, the footer applies to the document style.',
  ),
  'type?': type("'HEADER_FOOTER_TYPE_UNSPECIFIED' | 'DEFAULT'").describe(
    'The type of footer to create.',
  ),
})
  .describe(
    'Creates a Footer. The new footer is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a footer of the specified type already exists, a 400 bad request error is returned.',
  )
  .configure({ ref: 'CreateFooterRequest' })

export type CreateFooterRequest = typeof CreateFooterRequestSchema.infer

export const EndOfSegmentLocationSchema = type({
  'segmentId?': type('string').describe(
    "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
  ),
})
  .describe(
    'Location at the end of a body, header, footer or footnote. The location is immediately before the last newline in the document segment.',
  )
  .configure({ ref: 'EndOfSegmentLocation' })

export type EndOfSegmentLocation = typeof EndOfSegmentLocationSchema.infer

export const CreateFootnoteRequestSchema = type({
  'endOfSegmentLocation?': EndOfSegmentLocationSchema.describe(
    'Inserts the footnote reference at the end of the document body. Footnote references cannot be inserted inside a header, footer or footnote. Since footnote references can only be inserted in the body, the segment ID field must be empty.',
  ),
  'location?': LocationSchema.describe(
    "Inserts the footnote reference at a specific index in the document. The footnote reference must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Footnote references cannot be inserted inside an equation, header, footer or footnote. Since footnote references can only be inserted in the body, the segment ID field must be empty.",
  ),
})
  .describe(
    'Creates a Footnote segment and inserts a new FootnoteReference to it at the given location. The new Footnote segment will contain a space followed by a newline character.',
  )
  .configure({ ref: 'CreateFootnoteRequest' })

export type CreateFootnoteRequest = typeof CreateFootnoteRequestSchema.infer

export const CreateHeaderRequestSchema = type({
  'sectionBreakLocation?': LocationSchema.describe(
    "The location of the SectionBreak which begins the section this header should belong to. If `section_break_location' is unset or if it refers to the first section break in the document body, the header applies to the DocumentStyle",
  ),
  'type?': type("'HEADER_FOOTER_TYPE_UNSPECIFIED' | 'DEFAULT'").describe(
    'The type of header to create.',
  ),
})
  .describe(
    'Creates a Header. The new header is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a header of the specified type already exists, a 400 bad request error is returned.',
  )
  .configure({ ref: 'CreateHeaderRequest' })

export type CreateHeaderRequest = typeof CreateHeaderRequestSchema.infer

export const RangeSchema = type({
  'endIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based end index of this range, exclusive, in UTF-16 code units. In all current uses, an end index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
  ),
  'segmentId?': type('string').describe(
    "The ID of the header, footer, or footnote that this range is contained in. An empty segment ID signifies the document's body.",
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based start index of this range, in UTF-16 code units. In all current uses, a start index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
  ),
})
  .describe('Specifies a contiguous range of text.')
  .configure({ ref: 'Range' })

export type Range = typeof RangeSchema.infer

export const CreateNamedRangeRequestSchema = type({
  'name?': type('string').describe(
    'The name of the NamedRange. Names do not need to be unique. Names must be at least 1 character and no more than 256 characters, measured in UTF-16 code units.',
  ),
  'range?': RangeSchema.describe('The range to apply the name to.'),
})
  .describe('Creates a NamedRange referencing the given range.')
  .configure({ ref: 'CreateNamedRangeRequest' })

export type CreateNamedRangeRequest = typeof CreateNamedRangeRequestSchema.infer

export const CreateParagraphBulletsRequestSchema = type({
  'bulletPreset?': type(
    "'BULLET_GLYPH_PRESET_UNSPECIFIED' | 'BULLET_DISC_CIRCLE_SQUARE' | 'BULLET_DIAMONDX_ARROW3D_SQUARE' | 'BULLET_CHECKBOX' | 'BULLET_ARROW_DIAMOND_DISC' | 'BULLET_STAR_CIRCLE_SQUARE' | 'BULLET_ARROW3D_CIRCLE_SQUARE' | 'BULLET_LEFTTRIANGLE_DIAMOND_DISC' | 'BULLET_DIAMONDX_HOLLOWDIAMOND_SQUARE' | 'BULLET_DIAMOND_CIRCLE_SQUARE' | 'NUMBERED_DECIMAL_ALPHA_ROMAN' | 'NUMBERED_DECIMAL_ALPHA_ROMAN_PARENS' | 'NUMBERED_DECIMAL_NESTED' | 'NUMBERED_UPPERALPHA_ALPHA_ROMAN' | 'NUMBERED_UPPERROMAN_UPPERALPHA_DECIMAL' | 'NUMBERED_ZERODECIMAL_ALPHA_ROMAN'",
  ).describe('The kinds of bullet glyphs to be used.'),
  'range?': RangeSchema.describe('The range to apply the bullet preset to.'),
})
  .describe(
    'Creates bullets for all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  )
  .configure({ ref: 'CreateParagraphBulletsRequest' })

export type CreateParagraphBulletsRequest = typeof CreateParagraphBulletsRequestSchema.infer

export const DeleteContentRangeRequestSchema = type({
  'range?': RangeSchema.describe(
    'The range of content to delete. Deleting text that crosses a paragraph boundary may result in changes to paragraph styles, lists, positioned objects and bookmarks as the two paragraphs are merged. Attempting to delete certain ranges can result in an invalid document structure in which case a 400 bad request error is returned. Some examples of invalid delete requests include: * Deleting one code unit of a surrogate pair. * Deleting the last newline character of a Body, Header, Footer, Footnote, TableCell or TableOfContents. * Deleting the start or end of a Table, TableOfContents or Equation without deleting the entire element. * Deleting the newline character before a Table, TableOfContents or SectionBreak without deleting the element. * Deleting individual rows or cells of a table. Deleting the content within a table cell is allowed.',
  ),
})
  .describe('Deletes content from the document.')
  .configure({ ref: 'DeleteContentRangeRequest' })

export type DeleteContentRangeRequest = typeof DeleteContentRangeRequestSchema.infer

export const DeleteFooterRequestSchema = type({
  'footerId?': type('string').describe(
    'The id of the footer to delete. If this footer is defined on DocumentStyle, the reference to this footer is removed, resulting in no footer of that type for the first section of the document. If this footer is defined on a SectionStyle, the reference to this footer is removed and the footer of that type is now continued from the previous section.',
  ),
})
  .describe('Deletes a Footer from the document.')
  .configure({ ref: 'DeleteFooterRequest' })

export type DeleteFooterRequest = typeof DeleteFooterRequestSchema.infer

export const DeleteHeaderRequestSchema = type({
  'headerId?': type('string').describe(
    'The id of the header to delete. If this header is defined on DocumentStyle, the reference to this header is removed, resulting in no header of that type for the first section of the document. If this header is defined on a SectionStyle, the reference to this header is removed and the header of that type is now continued from the previous section.',
  ),
})
  .describe('Deletes a Header from the document.')
  .configure({ ref: 'DeleteHeaderRequest' })

export type DeleteHeaderRequest = typeof DeleteHeaderRequestSchema.infer

export const DeleteNamedRangeRequestSchema = type({
  'name?': type('string').describe(
    'The name of the range(s) to delete. All named ranges with the given name will be deleted.',
  ),
  'namedRangeId?': type('string').describe('The ID of the named range to delete.'),
})
  .describe('Deletes a NamedRange.')
  .configure({ ref: 'DeleteNamedRangeRequest' })

export type DeleteNamedRangeRequest = typeof DeleteNamedRangeRequestSchema.infer

export const DeleteParagraphBulletsRequestSchema = type({
  'range?': RangeSchema.describe('The range to delete bullets from.'),
})
  .describe(
    'Deletes bullets from all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  )
  .configure({ ref: 'DeleteParagraphBulletsRequest' })

export type DeleteParagraphBulletsRequest = typeof DeleteParagraphBulletsRequestSchema.infer

export const DeletePositionedObjectRequestSchema = type({
  'objectId?': type('string').describe('The ID of the positioned object to delete.'),
})
  .describe('Deletes a PositionedObject from the document.')
  .configure({ ref: 'DeletePositionedObjectRequest' })

export type DeletePositionedObjectRequest = typeof DeletePositionedObjectRequestSchema.infer

export const TableCellLocationSchema = type({
  'columnIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based column index. For example, the second column in the table has a column index of 1.',
  ),
  'rowIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based row index. For example, the second row in the table has a row index of 1.',
  ),
  'tableStartLocation?': LocationSchema.describe(
    'The location where the table starts in the document.',
  ),
})
  .describe('Location of a single cell within a table.')
  .configure({ ref: 'TableCellLocation' })

export type TableCellLocation = typeof TableCellLocationSchema.infer

export const DeleteTableColumnRequestSchema = type({
  'tableCellLocation?': TableCellLocationSchema.describe(
    'The reference table cell location from which the column will be deleted. The column this cell spans will be deleted. If this is a merged cell that spans multiple columns, all columns that the cell spans will be deleted. If no columns remain in the table after this deletion, the whole table is deleted.',
  ),
})
  .describe('Deletes a column from a table.')
  .configure({ ref: 'DeleteTableColumnRequest' })

export type DeleteTableColumnRequest = typeof DeleteTableColumnRequestSchema.infer

export const DeleteTableRowRequestSchema = type({
  'tableCellLocation?': TableCellLocationSchema.describe(
    'The reference table cell location from which the row will be deleted. The row this cell spans will be deleted. If this is a merged cell that spans multiple rows, all rows that the cell spans will be deleted. If no rows remain in the table after this deletion, the whole table is deleted.',
  ),
})
  .describe('Deletes a row from a table.')
  .configure({ ref: 'DeleteTableRowRequest' })

export type DeleteTableRowRequest = typeof DeleteTableRowRequestSchema.infer

export const SizeSchema = type({
  'height?': DimensionSchema.describe('The height of the object.'),
  'width?': DimensionSchema.describe('The width of the object.'),
})
  .describe('A width and height.')
  .configure({ ref: 'Size' })

export type Size = typeof SizeSchema.infer

export const InsertInlineImageRequestSchema = type({
  'endOfSegmentLocation?': EndOfSegmentLocationSchema.describe(
    'Inserts the text at the end of a header, footer or the document body. Inline images cannot be inserted inside a footnote.',
  ),
  'location?': LocationSchema.describe(
    "Inserts the image at a specific index in the document. The image must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Inline images cannot be inserted inside a footnote or equation.",
  ),
  'objectSize?': SizeSchema.describe(
    'The size that the image should appear as in the document. This property is optional and the final size of the image in the document is determined by the following rules: * If neither width nor height is specified, then a default size of the image is calculated based on its resolution. * If one dimension is specified then the other dimension is calculated to preserve the aspect ratio of the image. * If both width and height are specified, the image is scaled to fit within the provided dimensions while maintaining its aspect ratio.',
  ),
  'uri?': type('string').describe(
    'The image URI. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URI must be publicly accessible and at most 2 kB in length. The URI itself is saved with the image, and exposed via the ImageProperties.content_uri field.',
  ),
})
  .describe('Inserts an InlineObject containing an image at the given location.')
  .configure({ ref: 'InsertInlineImageRequest' })

export type InsertInlineImageRequest = typeof InsertInlineImageRequestSchema.infer

export const InsertPageBreakRequestSchema = type({
  'endOfSegmentLocation?': EndOfSegmentLocationSchema.describe(
    'Inserts the page break at the end of the document body. Page breaks cannot be inserted inside a footnote, header or footer. Since page breaks can only be inserted inside the body, the segment ID field must be empty.',
  ),
  'location?': LocationSchema.describe(
    "Inserts the page break at a specific index in the document. The page break must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Page breaks cannot be inserted inside a table, equation, footnote, header or footer. Since page breaks can only be inserted inside the body, the segment ID field must be empty.",
  ),
})
  .describe('Inserts a page break followed by a newline at the specified location.')
  .configure({ ref: 'InsertPageBreakRequest' })

export type InsertPageBreakRequest = typeof InsertPageBreakRequestSchema.infer

export const InsertSectionBreakRequestSchema = type({
  'endOfSegmentLocation?': EndOfSegmentLocationSchema.describe(
    'Inserts a newline and a section break at the end of the document body. Section breaks cannot be inserted inside a footnote, header or footer. Because section breaks can only be inserted inside the body, the segment ID field must be empty.',
  ),
  'location?': LocationSchema.describe(
    "Inserts a newline and a section break at a specific index in the document. The section break must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Section breaks cannot be inserted inside a table, equation, footnote, header, or footer. Since section breaks can only be inserted inside the body, the segment ID field must be empty.",
  ),
  'sectionType?': type("'SECTION_TYPE_UNSPECIFIED' | 'CONTINUOUS' | 'NEXT_PAGE'").describe(
    'The type of section to insert.',
  ),
})
  .describe(
    'Inserts a section break at the given location. A newline character will be inserted before the section break.',
  )
  .configure({ ref: 'InsertSectionBreakRequest' })

export type InsertSectionBreakRequest = typeof InsertSectionBreakRequestSchema.infer

export const InsertTableRequestSchema = type({
  'columns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of columns in the table.',
  ),
  'endOfSegmentLocation?': EndOfSegmentLocationSchema.describe(
    'Inserts the table at the end of the given header, footer or document body. A newline character will be inserted before the inserted table. Tables cannot be inserted inside a footnote.',
  ),
  'location?': LocationSchema.describe(
    "Inserts the table at a specific model index. A newline character will be inserted before the inserted table, therefore the table start index will be at the specified location index + 1. The table must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between an existing table and its preceding paragraph). Tables cannot be inserted inside a footnote or equation.",
  ),
  'rows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows in the table.',
  ),
})
  .describe(
    'Inserts a table at the specified location. A newline character will be inserted before the inserted table.',
  )
  .configure({ ref: 'InsertTableRequest' })

export type InsertTableRequest = typeof InsertTableRequestSchema.infer

export const InsertTableColumnRequestSchema = type({
  'insertRight?': type('boolean').describe(
    'Whether to insert new column to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
  ),
  'tableCellLocation?': TableCellLocationSchema.describe(
    'The reference table cell location from which columns will be inserted. A new column will be inserted to the left (or right) of the column where the reference cell is. If the reference cell is a merged cell, a new column will be inserted to the left (or right) of the merged cell.',
  ),
})
  .describe('Inserts an empty column into a table.')
  .configure({ ref: 'InsertTableColumnRequest' })

export type InsertTableColumnRequest = typeof InsertTableColumnRequestSchema.infer

export const InsertTableRowRequestSchema = type({
  'insertBelow?': type('boolean').describe(
    'Whether to insert new row below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
  ),
  'tableCellLocation?': TableCellLocationSchema.describe(
    'The reference table cell location from which rows will be inserted. A new row will be inserted above (or below) the row where the reference cell is. If the reference cell is a merged cell, a new row will be inserted above (or below) the merged cell.',
  ),
})
  .describe('Inserts an empty row into a table.')
  .configure({ ref: 'InsertTableRowRequest' })

export type InsertTableRowRequest = typeof InsertTableRowRequestSchema.infer

export const InsertTextRequestSchema = type({
  'endOfSegmentLocation?': EndOfSegmentLocationSchema.describe(
    'Inserts the text at the end of a header, footer, footnote or the document body.',
  ),
  'location?': LocationSchema.describe(
    "Inserts the text at a specific index in the document. Text must be inserted inside the bounds of an existing Paragraph. For instance, text cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). The text must be inserted in the preceding paragraph.",
  ),
  'text?': type('string').describe(
    'The text to be inserted. Inserting a newline character will implicitly create a new Paragraph at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text style for the inserted text will match the text immediately before the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
  ),
})
  .describe('Inserts text at the specified location.')
  .configure({ ref: 'InsertTextRequest' })

export type InsertTextRequest = typeof InsertTextRequestSchema.infer

export const TableRangeSchema = type({
  'columnSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The column span of the table range.',
  ),
  'rowSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The row span of the table range.',
  ),
  'tableCellLocation?': TableCellLocationSchema.describe(
    'The cell location where the table range starts.',
  ),
})
  .describe(
    "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with table cell location = (table_start_location, row = 0, column = 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  )
  .configure({ ref: 'TableRange' })

export type TableRange = typeof TableRangeSchema.infer

export const MergeTableCellsRequestSchema = type({
  'tableRange?': TableRangeSchema.describe(
    'The table range specifying which cells of the table to merge. Any text in the cells being merged will be concatenated and stored in the "head" cell of the range. This is the upper-left cell of the range when the content direction is left to right, and the upper-right cell of the range otherwise. If the range is non-rectangular (which can occur in some cases where the range covers cells that are already merged or where the table is non-rectangular), a 400 bad request error is returned.',
  ),
})
  .describe('Merges cells in a Table.')
  .configure({ ref: 'MergeTableCellsRequest' })

export type MergeTableCellsRequest = typeof MergeTableCellsRequestSchema.infer

export const PinTableHeaderRowsRequestSchema = type({
  'pinnedHeaderRowsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of table rows to pin, where 0 implies that all rows are unpinned.'),
  'tableStartLocation?': LocationSchema.describe(
    'The location where the table starts in the document.',
  ),
})
  .describe('Updates the number of pinned table header rows in a table.')
  .configure({ ref: 'PinTableHeaderRowsRequest' })

export type PinTableHeaderRowsRequest = typeof PinTableHeaderRowsRequestSchema.infer

export const SubstringMatchCriteriaSchema = type({
  'matchCase?': type('boolean').describe(
    'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
  ),
  'text?': type('string').describe('The text to search for in the document.'),
})
  .describe('A criteria that matches a specific string of text in the document.')
  .configure({ ref: 'SubstringMatchCriteria' })

export type SubstringMatchCriteria = typeof SubstringMatchCriteriaSchema.infer

export const ReplaceAllTextRequestSchema = type({
  'containsText?': SubstringMatchCriteriaSchema.describe(
    'Finds text in the document matching this substring.',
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
  'imageReplaceMethod?': type("'IMAGE_REPLACE_METHOD_UNSPECIFIED' | 'CENTER_CROP'").describe(
    'The replacement method.',
  ),
  'uri?': type('string').describe(
    "The URI of the new image. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URI can't surpass 2 KB in length. The URI is saved with the image, and exposed through the ImageProperties.source_uri field.",
  ),
})
  .describe(
    'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image in order to mirror the behavior of the Docs editor.',
  )
  .configure({ ref: 'ReplaceImageRequest' })

export type ReplaceImageRequest = typeof ReplaceImageRequestSchema.infer

export const ReplaceNamedRangeContentRequestSchema = type({
  'namedRangeId?': type('string').describe(
    'The ID of the named range whose content will be replaced. If there is no named range with the given ID a 400 bad request error is returned.',
  ),
  'namedRangeName?': type('string').describe(
    'The name of the NamedRanges whose content will be replaced. If there are multiple named ranges with the given name, then the content of each one will be replaced. If there are no named ranges with the given name, then the request will be a no-op.',
  ),
  'text?': type('string').describe(
    'Replaces the content of the specified named range(s) with the given text.',
  ),
})
  .describe(
    'Replaces the contents of the specified NamedRange or NamedRanges with the given replacement content. Note that an individual NamedRange may consist of multiple discontinuous ranges. In this case, only the content in the first range will be replaced. The other ranges and their content will be deleted. In cases where replacing or deleting any ranges would result in an invalid document structure, a 400 bad request error is returned.',
  )
  .configure({ ref: 'ReplaceNamedRangeContentRequest' })

export type ReplaceNamedRangeContentRequest = typeof ReplaceNamedRangeContentRequestSchema.infer

export const UnmergeTableCellsRequestSchema = type({
  'tableRange?': TableRangeSchema.describe(
    'The table range specifying which cells of the table to unmerge. All merged cells in this range will be unmerged, and cells that are already unmerged will not be affected. If the range has no merged cells, the request will do nothing. If there is text in any of the merged cells, the text will remain in the "head" cell of the resulting block of unmerged cells. The "head" cell is the upper-left cell when the content direction is from left to right, and the upper-right otherwise.',
  ),
})
  .describe('Unmerges cells in a Table.')
  .configure({ ref: 'UnmergeTableCellsRequest' })

export type UnmergeTableCellsRequest = typeof UnmergeTableCellsRequestSchema.infer

export const DocumentStyleSchema = type({
  'background?': BackgroundSchema.describe(
    'The background of the document. Documents cannot have a transparent background color.',
  ),
  'defaultFooterId?': type('string').describe(
    "The ID of the default footer. If not set, there's no default footer. This property is read-only.",
  ),
  'defaultHeaderId?': type('string').describe(
    "The ID of the default header. If not set, there's no default header. This property is read-only.",
  ),
  'evenPageFooterId?': type('string').describe(
    "The ID of the footer used only for even pages. The value of use_even_page_header_footer determines whether to use the default_footer_id or this value for the footer on even pages. If not set, there's no even page footer. This property is read-only.",
  ),
  'evenPageHeaderId?': type('string').describe(
    "The ID of the header used only for even pages. The value of use_even_page_header_footer determines whether to use the default_header_id or this value for the header on even pages. If not set, there's no even page header. This property is read-only.",
  ),
  'firstPageFooterId?': type('string').describe(
    "The ID of the footer used only for the first page. If not set then a unique footer for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_footer_id or this value for the footer on the first page. If not set, there's no first page footer. This property is read-only.",
  ),
  'firstPageHeaderId?': type('string').describe(
    "The ID of the header used only for the first page. If not set then a unique header for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_header_id or this value for the header on the first page. If not set, there's no first page header. This property is read-only.",
  ),
  'flipPageOrientation?': type('boolean').describe(
    'Optional. Indicates whether to flip the dimensions of the page_size, which allows changing the page orientation between portrait and landscape.',
  ),
  'marginBottom?': DimensionSchema.describe(
    'The bottom page margin. Updating the bottom page margin on the document style clears the bottom page margin on all section styles.',
  ),
  'marginFooter?': DimensionSchema.describe(
    'The amount of space between the bottom of the page and the contents of the footer.',
  ),
  'marginHeader?': DimensionSchema.describe(
    'The amount of space between the top of the page and the contents of the header.',
  ),
  'marginLeft?': DimensionSchema.describe(
    'The left page margin. Updating the left page margin on the document style clears the left page margin on all section styles. It may also cause columns to resize in all sections.',
  ),
  'marginRight?': DimensionSchema.describe(
    'The right page margin. Updating the right page margin on the document style clears the right page margin on all section styles. It may also cause columns to resize in all sections.',
  ),
  'marginTop?': DimensionSchema.describe(
    'The top page margin. Updating the top page margin on the document style clears the top page margin on all section styles.',
  ),
  'pageNumberStart?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The page number from which to start counting the number of pages.',
  ),
  'pageSize?': SizeSchema.describe('The size of a page in the document.'),
  'useCustomHeaderFooterMargins?': type('boolean').describe(
    'Indicates whether DocumentStyle margin_header, SectionStyle margin_header and DocumentStyle margin_footer, SectionStyle margin_footer are respected. When false, the default values in the Docs editor for header and footer margin are used. This property is read-only.',
  ),
  'useEvenPageHeaderFooter?': type('boolean').describe(
    'Indicates whether to use the even page header / footer IDs for the even pages.',
  ),
  'useFirstPageHeaderFooter?': type('boolean').describe(
    'Indicates whether to use the first page header / footer IDs for the first page.',
  ),
})
  .describe('The style of the document.')
  .configure({ ref: 'DocumentStyle' })

export type DocumentStyle = typeof DocumentStyleSchema.infer

export const UpdateDocumentStyleRequestSchema = type({
  'documentStyle?': DocumentStyleSchema.describe(
    'The styles to set on the document. Certain document style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of DocumentStyle for more information.',
  ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `document_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the background, set `fields` to `"background"`.',
  ),
})
  .describe('Updates the DocumentStyle.')
  .configure({ ref: 'UpdateDocumentStyleRequest' })

export type UpdateDocumentStyleRequest = typeof UpdateDocumentStyleRequestSchema.infer

export const ParagraphBorderSchema = type({
  'color?': OptionalColorSchema.describe('The color of the border.'),
  'dashStyle?': type("'DASH_STYLE_UNSPECIFIED' | 'SOLID' | 'DOT' | 'DASH'").describe(
    'The dash style of the border.',
  ),
  'padding?': DimensionSchema.describe('The padding of the border.'),
  'width?': DimensionSchema.describe('The width of the border.'),
})
  .describe('A border around a paragraph.')
  .configure({ ref: 'ParagraphBorder' })

export type ParagraphBorder = typeof ParagraphBorderSchema.infer

export const ShadingSchema = type({
  'backgroundColor?': OptionalColorSchema.describe(
    'The background color of this paragraph shading.',
  ),
})
  .describe('The shading of a paragraph.')
  .configure({ ref: 'Shading' })

export type Shading = typeof ShadingSchema.infer

export const TabStopSchema = type({
  'alignment?': type("'TAB_STOP_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'").describe(
    'The alignment of this tab stop. If unset, the value defaults to START.',
  ),
  'offset?': DimensionSchema.describe('The offset between this tab stop and the start margin.'),
})
  .describe('A tab stop within a paragraph.')
  .configure({ ref: 'TabStop' })

export type TabStop = typeof TabStopSchema.infer

export const ParagraphStyleSchema = type({
  'alignment?': type("'ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END' | 'JUSTIFIED'").describe(
    'The text alignment for this paragraph.',
  ),
  'avoidWidowAndOrphan?': type('boolean').describe(
    'Whether to avoid widows and orphans for the paragraph. If unset, the value is inherited from the parent.',
  ),
  'borderBetween?': ParagraphBorderSchema.describe(
    'The border between this paragraph and the next and previous paragraphs. If unset, the value is inherited from the parent. The between border is rendered when the adjacent paragraph has the same border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
  ),
  'borderBottom?': ParagraphBorderSchema.describe(
    'The border at the bottom of this paragraph. If unset, the value is inherited from the parent. The bottom border is rendered when the paragraph below has different border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
  ),
  'borderLeft?': ParagraphBorderSchema.describe(
    'The border to the left of this paragraph. If unset, the value is inherited from the parent. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
  ),
  'borderRight?': ParagraphBorderSchema.describe(
    'The border to the right of this paragraph. If unset, the value is inherited from the parent. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
  ),
  'borderTop?': ParagraphBorderSchema.describe(
    'The border at the top of this paragraph. If unset, the value is inherited from the parent. The top border is rendered when the paragraph above has different border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
  ),
  'direction?': type(
    "'CONTENT_DIRECTION_UNSPECIFIED' | 'LEFT_TO_RIGHT' | 'RIGHT_TO_LEFT'",
  ).describe(
    'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since paragraph direction is not inherited.',
  ),
  'headingId?': type('string').describe(
    'The heading ID of the paragraph. If empty, then this paragraph is not a heading. This property is read-only.',
  ),
  'indentEnd?': DimensionSchema.describe(
    'The amount of indentation for the paragraph on the side that corresponds to the end of the text, based on the current paragraph direction. If unset, the value is inherited from the parent.',
  ),
  'indentFirstLine?': DimensionSchema.describe(
    'The amount of indentation for the first line of the paragraph. If unset, the value is inherited from the parent.',
  ),
  'indentStart?': DimensionSchema.describe(
    'The amount of indentation for the paragraph on the side that corresponds to the start of the text, based on the current paragraph direction. If unset, the value is inherited from the parent.',
  ),
  'keepLinesTogether?': type('boolean').describe(
    'Whether all lines of the paragraph should be laid out on the same page or column if possible. If unset, the value is inherited from the parent.',
  ),
  'keepWithNext?': type('boolean').describe(
    'Whether at least a part of this paragraph should be laid out on the same page or column as the next paragraph if possible. If unset, the value is inherited from the parent.',
  ),
  'lineSpacing?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
    ),
  'namedStyleType?': type(
    "'NAMED_STYLE_TYPE_UNSPECIFIED' | 'NORMAL_TEXT' | 'TITLE' | 'SUBTITLE' | 'HEADING_1' | 'HEADING_2' | 'HEADING_3' | 'HEADING_4' | 'HEADING_5' | 'HEADING_6'",
  ).describe(
    'The named style type of the paragraph. Since updating the named style type affects other properties within ParagraphStyle, the named style type is applied before the other properties are updated.',
  ),
  'pageBreakBefore?': type('boolean').describe(
    'Whether the current paragraph should always start at the beginning of a page. If unset, the value is inherited from the parent. Attempting to update page_break_before for paragraphs in unsupported regions, including Table, Header, Footer and Footnote, can result in an invalid document state that returns a 400 bad request error.',
  ),
  'shading?': ShadingSchema.describe(
    'The shading of the paragraph. If unset, the value is inherited from the parent.',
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
  'tabStops?': type(TabStopSchema)
    .array()
    .describe(
      'A list of the tab stops for this paragraph. The list of tab stops is not inherited. This property is read-only.',
    ),
})
  .describe(
    "Styles that apply to a whole paragraph. Inherited paragraph styles are represented as unset fields in this message. A paragraph style's parent depends on where the paragraph style is defined: * The ParagraphStyle on a Paragraph inherits from the paragraph's corresponding named style type. * The ParagraphStyle on a named style inherits from the normal text named style. * The ParagraphStyle of the normal text named style inherits from the default paragraph style in the Docs editor. * The ParagraphStyle on a Paragraph element that's contained in a table may inherit its paragraph style from the table style. If the paragraph style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  )
  .configure({ ref: 'ParagraphStyle' })

export type ParagraphStyle = typeof ParagraphStyleSchema.infer

export const UpdateParagraphStyleRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `paragraph_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph style\'s alignment property, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'paragraphStyle?': ParagraphStyleSchema.describe(
    'The styles to set on the paragraphs. Certain paragraph style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of ParagraphStyle for more information.',
  ),
  'range?': RangeSchema.describe('The range overlapping the paragraphs to style.'),
})
  .describe('Update the styling of all paragraphs that overlap with the given range.')
  .configure({ ref: 'UpdateParagraphStyleRequest' })

export type UpdateParagraphStyleRequest = typeof UpdateParagraphStyleRequestSchema.infer

export const SectionColumnPropertiesSchema = type({
  'paddingEnd?': DimensionSchema.describe('The padding at the end of the column.'),
  'width?': DimensionSchema.describe('Output only. The width of the column.'),
})
  .describe("Properties that apply to a section's column.")
  .configure({ ref: 'SectionColumnProperties' })

export type SectionColumnProperties = typeof SectionColumnPropertiesSchema.infer

export const SectionStyleSchema = type({
  'columnProperties?': type(SectionColumnPropertiesSchema)
    .array()
    .describe(
      "The section's columns properties. If empty, the section contains one column with the default properties in the Docs editor. A section can be updated to have no more than 3 columns. When updating this property, setting a concrete value is required. Unsetting this property will result in a 400 bad request error.",
    ),
  'columnSeparatorStyle?': type(
    "'COLUMN_SEPARATOR_STYLE_UNSPECIFIED' | 'NONE' | 'BETWEEN_EACH_COLUMN'",
  ).describe(
    "The style of column separators. This style can be set even when there's one column in the section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
  ),
  'contentDirection?': type(
    "'CONTENT_DIRECTION_UNSPECIFIED' | 'LEFT_TO_RIGHT' | 'RIGHT_TO_LEFT'",
  ).describe(
    'The content direction of this section. If unset, the value defaults to LEFT_TO_RIGHT. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
  ),
  'defaultFooterId?': type('string').describe(
    "The ID of the default footer. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_footer_id. This property is read-only.",
  ),
  'defaultHeaderId?': type('string').describe(
    "The ID of the default header. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_header_id. This property is read-only.",
  ),
  'evenPageFooterId?': type('string').describe(
    "The ID of the footer used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the footers on even pages in the section. If it is false, the footers on even pages use the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_footer_id. This property is read-only.",
  ),
  'evenPageHeaderId?': type('string').describe(
    "The ID of the header used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the headers on even pages in the section. If it is false, the headers on even pages use the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_header_id. This property is read-only.",
  ),
  'firstPageFooterId?': type('string').describe(
    "The ID of the footer used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the footer on the first page of the section. If it's false, the footer on the first page of the section uses the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_footer_id. This property is read-only.",
  ),
  'firstPageHeaderId?': type('string').describe(
    "The ID of the header used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the header on the first page of the section. If it's false, the header on the first page of the section uses the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_header_id. This property is read-only.",
  ),
  'flipPageOrientation?': type('boolean').describe(
    "Optional. Indicates whether to flip the dimensions of DocumentStyle's page_size for this section, which allows changing the page orientation between portrait and landscape. If unset, the value inherits from DocumentStyle's flip_page_orientation. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
  ),
  'marginBottom?': DimensionSchema.describe(
    'The bottom page margin of the section. If unset, the value defaults to margin_bottom from DocumentStyle. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
  ),
  'marginFooter?': DimensionSchema.describe(
    'The footer margin of the section. If unset, the value defaults to margin_footer from DocumentStyle. If updated, use_custom_header_footer_margins is set to true on DocumentStyle. The value of use_custom_header_footer_margins on DocumentStyle indicates if a footer margin is being respected for this section When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
  ),
  'marginHeader?': DimensionSchema.describe(
    'The header margin of the section. If unset, the value defaults to margin_header from DocumentStyle. If updated, use_custom_header_footer_margins is set to true on DocumentStyle. The value of use_custom_header_footer_margins on DocumentStyle indicates if a header margin is being respected for this section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
  ),
  'marginLeft?': DimensionSchema.describe(
    "The left page margin of the section. If unset, the value defaults to margin_left from DocumentStyle. Updating the left margin causes columns in this section to resize. Since the margin affects column width, it's applied before column properties. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
  ),
  'marginRight?': DimensionSchema.describe(
    "The right page margin of the section. If unset, the value defaults to margin_right from DocumentStyle. Updating the right margin causes columns in this section to resize. Since the margin affects column width, it's applied before column properties. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
  ),
  'marginTop?': DimensionSchema.describe(
    'The top page margin of the section. If unset, the value defaults to margin_top from DocumentStyle. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
  ),
  'pageNumberStart?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The page number from which to start counting the number of pages for this section. If unset, page numbering continues from the previous section. If the value is unset in the first SectionBreak, refer to DocumentStyle's page_number_start. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
  ),
  'sectionType?': type("'SECTION_TYPE_UNSPECIFIED' | 'CONTINUOUS' | 'NEXT_PAGE'").describe(
    'Output only. The type of section.',
  ),
  'useFirstPageHeaderFooter?': type('boolean').describe(
    "Indicates whether to use the first page header / footer IDs for the first page of the section. If unset, it inherits from DocumentStyle's use_first_page_header_footer for the first section. If the value is unset for subsequent sectors, it should be interpreted as false. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
  ),
})
  .describe('The styling that applies to a section.')
  .configure({ ref: 'SectionStyle' })

export type SectionStyle = typeof SectionStyleSchema.infer

export const UpdateSectionStyleRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `section_style` is implied and must not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the left margin, set `fields` to `"margin_left"`.',
  ),
  'range?': RangeSchema.describe(
    'The range overlapping the sections to style. Because section breaks can only be inserted inside the body, the segment ID field must be empty.',
  ),
  'sectionStyle?': SectionStyleSchema.describe(
    'The styles to be set on the section. Certain section style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of SectionStyle for more information.',
  ),
})
  .describe('Updates the SectionStyle.')
  .configure({ ref: 'UpdateSectionStyleRequest' })

export type UpdateSectionStyleRequest = typeof UpdateSectionStyleRequestSchema.infer

export const TableCellBorderSchema = type({
  'color?': OptionalColorSchema.describe(
    'The color of the border. This color cannot be transparent.',
  ),
  'dashStyle?': type("'DASH_STYLE_UNSPECIFIED' | 'SOLID' | 'DOT' | 'DASH'").describe(
    'The dash style of the border.',
  ),
  'width?': DimensionSchema.describe('The width of the border.'),
})
  .describe(
    'A border around a table cell. Table cell borders cannot be transparent. To hide a table cell border, make its width 0.',
  )
  .configure({ ref: 'TableCellBorder' })

export type TableCellBorder = typeof TableCellBorderSchema.infer

export const TableCellStyleSchema = type({
  'backgroundColor?': OptionalColorSchema.describe('The background color of the cell.'),
  'borderBottom?': TableCellBorderSchema.describe('The bottom border of the cell.'),
  'borderLeft?': TableCellBorderSchema.describe('The left border of the cell.'),
  'borderRight?': TableCellBorderSchema.describe('The right border of the cell.'),
  'borderTop?': TableCellBorderSchema.describe('The top border of the cell.'),
  'columnSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The column span of the cell. This property is read-only.',
  ),
  'contentAlignment?': type(
    "'CONTENT_ALIGNMENT_UNSPECIFIED' | 'CONTENT_ALIGNMENT_UNSUPPORTED' | 'TOP' | 'MIDDLE' | 'BOTTOM'",
  ).describe(
    'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Docs editor.',
  ),
  'paddingBottom?': DimensionSchema.describe('The bottom padding of the cell.'),
  'paddingLeft?': DimensionSchema.describe('The left padding of the cell.'),
  'paddingRight?': DimensionSchema.describe('The right padding of the cell.'),
  'paddingTop?': DimensionSchema.describe('The top padding of the cell.'),
  'rowSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The row span of the cell. This property is read-only.',
  ),
})
  .describe(
    "The style of a TableCell. Inherited table cell styles are represented as unset fields in this message. A table cell style can inherit from the table's style.",
  )
  .configure({ ref: 'TableCellStyle' })

export type TableCellStyle = typeof TableCellStyleSchema.infer

export const UpdateTableCellStyleRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `tableCellStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background color, set `fields` to `"backgroundColor"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'tableCellStyle?': TableCellStyleSchema.describe(
    'The style to set on the table cells. When updating borders, if a cell shares a border with an adjacent cell, the corresponding border property of the adjacent cell is updated as well. Borders that are merged and invisible are not updated. Since updating a border shared by adjacent cells in the same request can cause conflicting border updates, border updates are applied in the following order: - `border_right` - `border_left` - `border_bottom` - `border_top`',
  ),
  'tableRange?': TableRangeSchema.describe(
    'The table range representing the subset of the table to which the updates are applied.',
  ),
  'tableStartLocation?': LocationSchema.describe(
    'The location where the table starts in the document. When specified, the updates are applied to all the cells in the table.',
  ),
})
  .describe('Updates the style of a range of table cells.')
  .configure({ ref: 'UpdateTableCellStyleRequest' })

export type UpdateTableCellStyleRequest = typeof UpdateTableCellStyleRequestSchema.infer

export const TableColumnPropertiesSchema = type({
  'width?': DimensionSchema.describe(
    "The width of the column. Set when the column's `width_type` is FIXED_WIDTH.",
  ),
  'widthType?': type("'WIDTH_TYPE_UNSPECIFIED' | 'EVENLY_DISTRIBUTED' | 'FIXED_WIDTH'").describe(
    'The width type of the column.',
  ),
})
  .describe('The properties of a column in a table.')
  .configure({ ref: 'TableColumnProperties' })

export type TableColumnProperties = typeof TableColumnPropertiesSchema.infer

export const UpdateTableColumnPropertiesRequestSchema = type({
  'columnIndices?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The list of zero-based column indices whose property should be updated. If no indices are specified, all columns will be updated.',
    ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"width"`.',
  ),
  'tableColumnProperties?': TableColumnPropertiesSchema.describe(
    'The table column properties to update. If the value of `table_column_properties#width` is less than 5 points (5/72 inch), a 400 bad request error is returned.',
  ),
  'tableStartLocation?': LocationSchema.describe(
    'The location where the table starts in the document.',
  ),
})
  .describe('Updates the TableColumnProperties of columns in a table.')
  .configure({ ref: 'UpdateTableColumnPropertiesRequest' })

export type UpdateTableColumnPropertiesRequest =
  typeof UpdateTableColumnPropertiesRequestSchema.infer

export const TableRowStyleSchema = type({
  'minRowHeight?': DimensionSchema.describe(
    "The minimum height of the row. The row will be rendered in the Docs editor at a height equal to or greater than this value in order to show all the content in the row's cells.",
  ),
  'preventOverflow?': type('boolean').describe(
    'Whether the row cannot overflow across page or column boundaries.',
  ),
  'tableHeader?': type('boolean').describe('Whether the row is a table header.'),
})
  .describe('Styles that apply to a table row.')
  .configure({ ref: 'TableRowStyle' })

export type TableRowStyle = typeof TableRowStyleSchema.infer

export const UpdateTableRowStyleRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `tableRowStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`.',
  ),
  'rowIndices?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The list of zero-based row indices whose style should be updated. If no indices are specified, all rows will be updated.',
    ),
  'tableRowStyle?': TableRowStyleSchema.describe('The styles to be set on the rows.'),
  'tableStartLocation?': LocationSchema.describe(
    'The location where the table starts in the document.',
  ),
})
  .describe('Updates the TableRowStyle of rows in a table.')
  .configure({ ref: 'UpdateTableRowStyleRequest' })

export type UpdateTableRowStyleRequest = typeof UpdateTableRowStyleRequestSchema.infer

export const UpdateTextStyleRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `text_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
  ),
  'range?': RangeSchema.describe(
    "The range of text to style. The range may be extended to include adjacent newlines. If the range fully contains a paragraph belonging to a list, the paragraph's bullet is also updated with the matching text style. Ranges cannot be inserted inside a relative UpdateTextStyleRequest.",
  ),
  'textStyle?': TextStyleSchema.describe(
    'The styles to set on the text. If the value for a particular style matches that of the parent, that style will be set to inherit. Certain text style changes may cause other changes in order to to mirror the behavior of the Docs editor. See the documentation of TextStyle for more information.',
  ),
})
  .describe('Update the styling of text.')
  .configure({ ref: 'UpdateTextStyleRequest' })

export type UpdateTextStyleRequest = typeof UpdateTextStyleRequestSchema.infer

export const RequestSchema = type({
  'createFooter?': CreateFooterRequestSchema.describe('Creates a footer.'),
  'createFootnote?': CreateFootnoteRequestSchema.describe('Creates a footnote.'),
  'createHeader?': CreateHeaderRequestSchema.describe('Creates a header.'),
  'createNamedRange?': CreateNamedRangeRequestSchema.describe('Creates a named range.'),
  'createParagraphBullets?': CreateParagraphBulletsRequestSchema.describe(
    'Creates bullets for paragraphs.',
  ),
  'deleteContentRange?': DeleteContentRangeRequestSchema.describe(
    'Deletes content from the document.',
  ),
  'deleteFooter?': DeleteFooterRequestSchema.describe('Deletes a footer from the document.'),
  'deleteHeader?': DeleteHeaderRequestSchema.describe('Deletes a header from the document.'),
  'deleteNamedRange?': DeleteNamedRangeRequestSchema.describe('Deletes a named range.'),
  'deleteParagraphBullets?': DeleteParagraphBulletsRequestSchema.describe(
    'Deletes bullets from paragraphs.',
  ),
  'deletePositionedObject?': DeletePositionedObjectRequestSchema.describe(
    'Deletes a positioned object from the document.',
  ),
  'deleteTableColumn?': DeleteTableColumnRequestSchema.describe('Deletes a column from a table.'),
  'deleteTableRow?': DeleteTableRowRequestSchema.describe('Deletes a row from a table.'),
  'insertInlineImage?': InsertInlineImageRequestSchema.describe(
    'Inserts an inline image at the specified location.',
  ),
  'insertPageBreak?': InsertPageBreakRequestSchema.describe(
    'Inserts a page break at the specified location.',
  ),
  'insertSectionBreak?': InsertSectionBreakRequestSchema.describe(
    'Inserts a section break at the specified location.',
  ),
  'insertTable?': InsertTableRequestSchema.describe('Inserts a table at the specified location.'),
  'insertTableColumn?': InsertTableColumnRequestSchema.describe(
    'Inserts an empty column into a table.',
  ),
  'insertTableRow?': InsertTableRowRequestSchema.describe('Inserts an empty row into a table.'),
  'insertText?': InsertTextRequestSchema.describe('Inserts text at the specified location.'),
  'mergeTableCells?': MergeTableCellsRequestSchema.describe('Merges cells in a table.'),
  'pinTableHeaderRows?': PinTableHeaderRowsRequestSchema.describe(
    'Updates the number of pinned header rows in a table.',
  ),
  'replaceAllText?': ReplaceAllTextRequestSchema.describe(
    'Replaces all instances of the specified text.',
  ),
  'replaceImage?': ReplaceImageRequestSchema.describe('Replaces an image in the document.'),
  'replaceNamedRangeContent?': ReplaceNamedRangeContentRequestSchema.describe(
    'Replaces the content in a named range.',
  ),
  'unmergeTableCells?': UnmergeTableCellsRequestSchema.describe('Unmerges cells in a table.'),
  'updateDocumentStyle?': UpdateDocumentStyleRequestSchema.describe(
    'Updates the style of the document.',
  ),
  'updateParagraphStyle?': UpdateParagraphStyleRequestSchema.describe(
    'Updates the paragraph style at the specified range.',
  ),
  'updateSectionStyle?': UpdateSectionStyleRequestSchema.describe(
    'Updates the section style of the specified range.',
  ),
  'updateTableCellStyle?': UpdateTableCellStyleRequestSchema.describe(
    'Updates the style of table cells.',
  ),
  'updateTableColumnProperties?': UpdateTableColumnPropertiesRequestSchema.describe(
    'Updates the properties of columns in a table.',
  ),
  'updateTableRowStyle?': UpdateTableRowStyleRequestSchema.describe(
    'Updates the row style in a table.',
  ),
  'updateTextStyle?': UpdateTextStyleRequestSchema.describe(
    'Updates the text style at the specified range.',
  ),
})
  .describe('A single update to apply to a document.')
  .configure({ ref: 'Request' })

export type Request = typeof RequestSchema.infer

export const WriteControlSchema = type({
  'requiredRevisionId?': type('string').describe(
    'The optional revision ID of the document the write request is applied to. If this is not the latest revision of the document, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.',
  ),
  'targetRevisionId?': type('string').describe(
    "The optional target revision ID of the document the write request is applied to. If collaborator changes have occurred after the document was read using the API, the changes produced by this write request are applied against the collaborator changes. This results in a new revision of the document that incorporates both the collaborator changes and the changes in the request, with the Docs server resolving conflicting changes. When using target revision ID, the API client can be thought of as another collaborator of the document. The target revision ID can only be used to write to recent versions of a document. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 bad request error. The request should be tried again after retrieving the latest version of the document. Usually a revision ID remains valid for use as a target revision for several minutes after it's read, but for frequently edited documents this window might be shorter.",
  ),
})
  .describe('Provides control over how write requests are executed.')
  .configure({ ref: 'WriteControl' })

export type WriteControl = typeof WriteControlSchema.infer

export const BatchUpdateDocumentRequestSchema = type({
  'requests?': type(RequestSchema).array().describe('A list of updates to apply to the document.'),
  'writeControl?': WriteControlSchema.describe(
    'Provides control over how write requests are executed.',
  ),
})
  .describe('Request message for BatchUpdateDocument.')
  .configure({ ref: 'BatchUpdateDocumentRequest' })

export type BatchUpdateDocumentRequest = typeof BatchUpdateDocumentRequestSchema.infer

export const CreateFooterResponseSchema = type({
  'footerId?': type('string').describe('The ID of the created footer.'),
})
  .describe('The result of creating a footer.')
  .configure({ ref: 'CreateFooterResponse' })

export type CreateFooterResponse = typeof CreateFooterResponseSchema.infer

export const CreateFootnoteResponseSchema = type({
  'footnoteId?': type('string').describe('The ID of the created footnote.'),
})
  .describe('The result of creating a footnote.')
  .configure({ ref: 'CreateFootnoteResponse' })

export type CreateFootnoteResponse = typeof CreateFootnoteResponseSchema.infer

export const CreateHeaderResponseSchema = type({
  'headerId?': type('string').describe('The ID of the created header.'),
})
  .describe('The result of creating a header.')
  .configure({ ref: 'CreateHeaderResponse' })

export type CreateHeaderResponse = typeof CreateHeaderResponseSchema.infer

export const CreateNamedRangeResponseSchema = type({
  'namedRangeId?': type('string').describe('The ID of the created named range.'),
})
  .describe('The result of creating a named range.')
  .configure({ ref: 'CreateNamedRangeResponse' })

export type CreateNamedRangeResponse = typeof CreateNamedRangeResponseSchema.infer

export const InsertInlineImageResponseSchema = type({
  'objectId?': type('string').describe('The ID of the created InlineObject.'),
})
  .describe('The result of inserting an inline image.')
  .configure({ ref: 'InsertInlineImageResponse' })

export type InsertInlineImageResponse = typeof InsertInlineImageResponseSchema.infer

export const InsertInlineSheetsChartResponseSchema = type({
  'objectId?': type('string').describe('The object ID of the inserted chart.'),
})
  .describe('The result of inserting an embedded Google Sheets chart.')
  .configure({ ref: 'InsertInlineSheetsChartResponse' })

export type InsertInlineSheetsChartResponse = typeof InsertInlineSheetsChartResponseSchema.infer

export const ReplaceAllTextResponseSchema = type({
  'occurrencesChanged?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of occurrences changed by replacing all text.'),
})
  .describe('The result of replacing text.')
  .configure({ ref: 'ReplaceAllTextResponse' })

export type ReplaceAllTextResponse = typeof ReplaceAllTextResponseSchema.infer

export const ResponseSchema = type({
  'createFooter?': CreateFooterResponseSchema.describe('The result of creating a footer.'),
  'createFootnote?': CreateFootnoteResponseSchema.describe('The result of creating a footnote.'),
  'createHeader?': CreateHeaderResponseSchema.describe('The result of creating a header.'),
  'createNamedRange?': CreateNamedRangeResponseSchema.describe(
    'The result of creating a named range.',
  ),
  'insertInlineImage?': InsertInlineImageResponseSchema.describe(
    'The result of inserting an inline image.',
  ),
  'insertInlineSheetsChart?': InsertInlineSheetsChartResponseSchema.describe(
    'The result of inserting an inline Google Sheets chart.',
  ),
  'replaceAllText?': ReplaceAllTextResponseSchema.describe('The result of replacing text.'),
})
  .describe('A single response from an update.')
  .configure({ ref: 'Response' })

export type Response = typeof ResponseSchema.infer

export const BatchUpdateDocumentResponseSchema = type({
  'documentId?': type('string').describe(
    'The ID of the document to which the updates were applied to.',
  ),
  'replies?': type(ResponseSchema)
    .array()
    .describe(
      'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
    ),
  'writeControl?': WriteControlSchema.describe(
    'The updated write control after applying the request.',
  ),
})
  .describe('Response message from a BatchUpdateDocument request.')
  .configure({ ref: 'BatchUpdateDocumentResponse' })

export type BatchUpdateDocumentResponse = typeof BatchUpdateDocumentResponseSchema.infer

export const BulletSchema = type({
  'listId?': type('string').describe('The ID of the list this paragraph belongs to.'),
  'nestingLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The nesting level of this paragraph in the list.',
  ),
  'textStyle?': TextStyleSchema.describe(
    'The paragraph-specific text style applied to this bullet.',
  ),
})
  .describe('Describes the bullet of a paragraph.')
  .configure({ ref: 'Bullet' })

export type Bullet = typeof BulletSchema.infer

export const ColumnBreakSchema = type({
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "The suggested insertion IDs. A ColumnBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this ColumnBreak, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe(
    'The text style of this ColumnBreak. Similar to text content, like text runs and footnote references, the text style of a column break can affect content layout as well as the styling of text inserted next to it.',
  ),
})
  .describe(
    'A ParagraphElement representing a column break. A column break makes the subsequent text start at the top of the next column.',
  )
  .configure({ ref: 'ColumnBreak' })

export type ColumnBreak = typeof ColumnBreakSchema.infer

export const EquationSchema = type({
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "The suggested insertion IDs. An Equation may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
  ),
})
  .describe('A ParagraphElement representing an equation.')
  .configure({ ref: 'Equation' })

export type Equation = typeof EquationSchema.infer

export const FootnoteReferenceSchema = type({
  'footnoteId?': type('string').describe(
    'The ID of the footnote that contains the content of this footnote reference.',
  ),
  'footnoteNumber?': type('string').describe('The rendered number of this footnote.'),
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "The suggested insertion IDs. A FootnoteReference may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this FootnoteReference, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe('The text style of this FootnoteReference.'),
})
  .describe(
    'A ParagraphElement representing a footnote reference. A footnote reference is the inline content rendered with a number and is used to identify the footnote.',
  )
  .configure({ ref: 'FootnoteReference' })

export type FootnoteReference = typeof FootnoteReferenceSchema.infer

export const HorizontalRuleSchema = type({
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    'The suggested insertion IDs. A HorizontalRule may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this HorizontalRule, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe(
    'The text style of this HorizontalRule. Similar to text content, like text runs and footnote references, the text style of a horizontal rule can affect content layout as well as the styling of text inserted next to it.',
  ),
})
  .describe('A ParagraphElement representing a horizontal line.')
  .configure({ ref: 'HorizontalRule' })

export type HorizontalRule = typeof HorizontalRuleSchema.infer

export const InlineObjectElementSchema = type({
  'inlineObjectId?': type('string').describe('The ID of the InlineObject this element contains.'),
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "The suggested insertion IDs. An InlineObjectElement may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this InlineObject, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe(
    'The text style of this InlineObjectElement. Similar to text content, like text runs and footnote references, the text style of an inline object element can affect content layout as well as the styling of text inserted next to it.',
  ),
})
  .describe('A ParagraphElement that contains an InlineObject.')
  .configure({ ref: 'InlineObjectElement' })

export type InlineObjectElement = typeof InlineObjectElementSchema.infer

export const PageBreakSchema = type({
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "The suggested insertion IDs. A PageBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this PageBreak, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe(
    'The text style of this PageBreak. Similar to text content, like text runs and footnote references, the text style of a page break can affect content layout as well as the styling of text inserted next to it.',
  ),
})
  .describe(
    'A ParagraphElement representing a page break. A page break makes the subsequent text start at the top of the next page.',
  )
  .configure({ ref: 'PageBreak' })

export type PageBreak = typeof PageBreakSchema.infer

export const PersonPropertiesSchema = type({
  'email?': type('string').describe(
    'Output only. The email address linked to this Person. This field is always present.',
  ),
  'name?': type('string').describe(
    "Output only. The name of the person if it's displayed in the link text instead of the person's email address.",
  ),
})
  .describe('Properties specific to a linked Person.')
  .configure({ ref: 'PersonProperties' })

export type PersonProperties = typeof PersonPropertiesSchema.infer

export const PersonSchema = type({
  'personId?': type('string').describe('Output only. The unique ID of this link.'),
  'personProperties?': PersonPropertiesSchema.describe(
    'Output only. The properties of this Person. This field is always present.',
  ),
  'suggestedDeletionIds?': type('string[]').describe(
    "IDs for suggestions that remove this person link from the document. A Person might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "IDs for suggestions that insert this person link into the document. A Person might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this Person, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe('The text style of this Person.'),
})
  .describe(
    "A person or email address mentioned in a document. These mentions behave as a single, immutable element containing the person's name or email address.",
  )
  .configure({ ref: 'Person' })

export type Person = typeof PersonSchema.infer

export const RichLinkPropertiesSchema = type({
  'mimeType?': type('string').describe(
    "Output only. The [MIME type](https://developers.google.com/drive/api/v3/mime-types) of the RichLink, if there's one (for example, when it's a file in Drive).",
  ),
  'title?': type('string').describe(
    'Output only. The title of the RichLink as displayed in the link. This title matches the title of the linked resource at the time of the insertion or last update of the link. This field is always present.',
  ),
  'uri?': type('string').describe('Output only. The URI to the RichLink. This is always present.'),
})
  .describe('Properties specific to a RichLink.')
  .configure({ ref: 'RichLinkProperties' })

export type RichLinkProperties = typeof RichLinkPropertiesSchema.infer

export const RichLinkSchema = type({
  'richLinkId?': type('string').describe('Output only. The ID of this link.'),
  'richLinkProperties?': RichLinkPropertiesSchema.describe(
    'Output only. The properties of this RichLink. This field is always present.',
  ),
  'suggestedDeletionIds?': type('string[]').describe(
    "IDs for suggestions that remove this link from the document. A RichLink might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "IDs for suggestions that insert this link into the document. A RichLink might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this RichLink, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe('The text style of this RichLink.'),
})
  .describe(
    'A link to a Google resource (such as a file in Drive, a YouTube video, or a Calendar event).',
  )
  .configure({ ref: 'RichLink' })

export type RichLink = typeof RichLinkSchema.infer

export const TextRunSchema = type({
  'content?': type('string').describe(
    'The text of this run. Any non-text elements in the run are replaced with the Unicode character U+E907.',
  ),
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "The suggested insertion IDs. A TextRun may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
  ),
  'suggestedTextStyleChanges?': type({ '[string]': SuggestedTextStyleSchema }).describe(
    'The suggested text style changes to this run, keyed by suggestion ID.',
  ),
  'textStyle?': TextStyleSchema.describe('The text style of this run.'),
})
  .describe('A ParagraphElement that represents a run of text that all has the same styling.')
  .configure({ ref: 'TextRun' })

export type TextRun = typeof TextRunSchema.infer

export const ParagraphElementSchema = type({
  'autoText?': AutoTextSchema.describe('An auto text paragraph element.'),
  'columnBreak?': ColumnBreakSchema.describe('A column break paragraph element.'),
  'endIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-base end index of this paragraph element, exclusive, in UTF-16 code units.',
  ),
  'equation?': EquationSchema.describe('An equation paragraph element.'),
  'footnoteReference?': FootnoteReferenceSchema.describe('A footnote reference paragraph element.'),
  'horizontalRule?': HorizontalRuleSchema.describe('A horizontal rule paragraph element.'),
  'inlineObjectElement?': InlineObjectElementSchema.describe('An inline object paragraph element.'),
  'pageBreak?': PageBreakSchema.describe('A page break paragraph element.'),
  'person?': PersonSchema.describe('A paragraph element that links to a person or email address.'),
  'richLink?': RichLinkSchema.describe(
    'A paragraph element that links to a Google resource (such as a file in Google Drive, a YouTube video, or a Calendar event.)',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based start index of this paragraph element, in UTF-16 code units.',
  ),
  'textRun?': TextRunSchema.describe('A text run paragraph element.'),
})
  .describe('A ParagraphElement describes content within a Paragraph.')
  .configure({ ref: 'ParagraphElement' })

export type ParagraphElement = typeof ParagraphElementSchema.infer

export const BulletSuggestionStateSchema = type({
  'listIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to the list_id.',
  ),
  'nestingLevelSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to the nesting_level.',
  ),
  'textStyleSuggestionState?': TextStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in text style have been changed in this suggestion.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base Bullet have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'BulletSuggestionState' })

export type BulletSuggestionState = typeof BulletSuggestionStateSchema.infer

export const SuggestedBulletSchema = type({
  'bullet?': BulletSchema.describe(
    'A Bullet that only includes the changes made in this suggestion. This can be used along with the bullet_suggestion_state to see which fields have changed and their new values.',
  ),
  'bulletSuggestionState?': BulletSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base Bullet have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to a Bullet.')
  .configure({ ref: 'SuggestedBullet' })

export type SuggestedBullet = typeof SuggestedBulletSchema.infer

export const ShadingSuggestionStateSchema = type({
  'backgroundColorSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to the Shading.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base Shading have been changed in this suggested change. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'ShadingSuggestionState' })

export type ShadingSuggestionState = typeof ShadingSuggestionStateSchema.infer

export const ParagraphStyleSuggestionStateSchema = type({
  'alignmentSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to alignment.',
  ),
  'avoidWidowAndOrphanSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to avoid_widow_and_orphan.',
  ),
  'borderBetweenSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_between.',
  ),
  'borderBottomSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_bottom.',
  ),
  'borderLeftSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_left.',
  ),
  'borderRightSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_right.',
  ),
  'borderTopSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_top.',
  ),
  'directionSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to direction.',
  ),
  'headingIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to heading_id.',
  ),
  'indentEndSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to indent_end.',
  ),
  'indentFirstLineSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to indent_first_line.',
  ),
  'indentStartSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to indent_start.',
  ),
  'keepLinesTogetherSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to keep_lines_together.',
  ),
  'keepWithNextSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to keep_with_next.',
  ),
  'lineSpacingSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to line_spacing.',
  ),
  'namedStyleTypeSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to named_style_type.',
  ),
  'pageBreakBeforeSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to page_break_before.',
  ),
  'shadingSuggestionState?': ShadingSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in shading have been changed in this suggestion.',
  ),
  'spaceAboveSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to space_above.',
  ),
  'spaceBelowSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to space_below.',
  ),
  'spacingModeSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to spacing_mode.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'ParagraphStyleSuggestionState' })

export type ParagraphStyleSuggestionState = typeof ParagraphStyleSuggestionStateSchema.infer

export const SuggestedParagraphStyleSchema = type({
  'paragraphStyle?': ParagraphStyleSchema.describe(
    'A ParagraphStyle that only includes the changes made in this suggestion. This can be used along with the paragraph_style_suggestion_state to see which fields have changed and their new values.',
  ),
  'paragraphStyleSuggestionState?': ParagraphStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to a ParagraphStyle.')
  .configure({ ref: 'SuggestedParagraphStyle' })

export type SuggestedParagraphStyle = typeof SuggestedParagraphStyleSchema.infer

export const ObjectReferencesSchema = type({
  'objectIds?': type('string[]').describe('The object IDs.'),
})
  .describe('A collection of object IDs.')
  .configure({ ref: 'ObjectReferences' })

export type ObjectReferences = typeof ObjectReferencesSchema.infer

export const ParagraphSchema = type({
  'bullet?': BulletSchema.describe(
    'The bullet for this paragraph. If not present, the paragraph does not belong to a list.',
  ),
  'elements?': type(ParagraphElementSchema)
    .array()
    .describe('The content of the paragraph, broken down into its component parts.'),
  'paragraphStyle?': ParagraphStyleSchema.describe('The style of this paragraph.'),
  'positionedObjectIds?': type('string[]').describe(
    'The IDs of the positioned objects tethered to this paragraph.',
  ),
  'suggestedBulletChanges?': type({ '[string]': SuggestedBulletSchema }).describe(
    "The suggested changes to this paragraph's bullet.",
  ),
  'suggestedParagraphStyleChanges?': type({ '[string]': SuggestedParagraphStyleSchema }).describe(
    'The suggested paragraph style changes to this paragraph, keyed by suggestion ID.',
  ),
  'suggestedPositionedObjectIds?': type({ '[string]': ObjectReferencesSchema }).describe(
    'The IDs of the positioned objects suggested to be attached to this paragraph, keyed by suggestion ID.',
  ),
})
  .describe(
    "A StructuralElement representing a paragraph. A paragraph is a range of content that's terminated with a newline character.",
  )
  .configure({ ref: 'Paragraph' })

export type Paragraph = typeof ParagraphSchema.infer

export const SectionBreakSchema = type({
  'sectionStyle?': SectionStyleSchema.describe(
    'The style of the section after this section break.',
  ),
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionIds?': type('string[]').describe(
    "The suggested insertion IDs. A SectionBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
  ),
})
  .describe(
    'A StructuralElement representing a section break. A section is a range of content that has the same SectionStyle. A section break represents the start of a new section, and the section style applies to the section after the section break. The document body always begins with a section break.',
  )
  .configure({ ref: 'SectionBreak' })

export type SectionBreak = typeof SectionBreakSchema.infer

export const TableRowStyleSuggestionStateSchema = type({
  'minRowHeightSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to min_row_height.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'TableRowStyleSuggestionState' })

export type TableRowStyleSuggestionState = typeof TableRowStyleSuggestionStateSchema.infer

export const SuggestedTableRowStyleSchema = type({
  'tableRowStyle?': TableRowStyleSchema.describe(
    'A TableRowStyle that only includes the changes made in this suggestion. This can be used along with the table_row_style_suggestion_state to see which fields have changed and their new values.',
  ),
  'tableRowStyleSuggestionState?': TableRowStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to a TableRowStyle.')
  .configure({ ref: 'SuggestedTableRowStyle' })

export type SuggestedTableRowStyle = typeof SuggestedTableRowStyleSchema.infer

export const TableCellStyleSuggestionStateSchema = type({
  'backgroundColorSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to background_color.',
  ),
  'borderBottomSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_bottom.',
  ),
  'borderLeftSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_left.',
  ),
  'borderRightSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_right.',
  ),
  'borderTopSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to border_top.',
  ),
  'columnSpanSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to column_span.',
  ),
  'contentAlignmentSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to content_alignment.',
  ),
  'paddingBottomSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to padding_bottom.',
  ),
  'paddingLeftSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to padding_left.',
  ),
  'paddingRightSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to padding_right.',
  ),
  'paddingTopSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to padding_top.',
  ),
  'rowSpanSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to row_span.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'TableCellStyleSuggestionState' })

export type TableCellStyleSuggestionState = typeof TableCellStyleSuggestionStateSchema.infer

export const SuggestedTableCellStyleSchema = type({
  'tableCellStyle?': TableCellStyleSchema.describe(
    'A TableCellStyle that only includes the changes made in this suggestion. This can be used along with the table_cell_style_suggestion_state to see which fields have changed and their new values.',
  ),
  'tableCellStyleSuggestionState?': TableCellStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to a TableCellStyle.')
  .configure({ ref: 'SuggestedTableCellStyle' })

export type SuggestedTableCellStyle = typeof SuggestedTableCellStyleSchema.infer

export const TableStyleSchema = type({
  'tableColumnProperties?': type(TableColumnPropertiesSchema)
    .array()
    .describe(
      "The properties of each column. Note that in Docs, tables contain rows and rows contain cells, similar to HTML. So the properties for a row can be found on the row's table_row_style.",
    ),
})
  .describe('Styles that apply to a table.')
  .configure({ ref: 'TableStyle' })

export type TableStyle = typeof TableStyleSchema.infer

export const StructuralElementSchema = scope({
  ParagraphSchema: ParagraphSchema,
  SectionBreakSchema: SectionBreakSchema,
  TableStyleSchema: TableStyleSchema,
  SuggestedTableRowStyleSchema: SuggestedTableRowStyleSchema,
  TableRowStyleSchema: TableRowStyleSchema,
  SuggestedTableCellStyleSchema: SuggestedTableCellStyleSchema,
  TableCellStyleSchema: TableCellStyleSchema,
  TableOfContentsSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the table of contents.'],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      ],
    },
    '@',
    'A StructuralElement representing a table of contents.',
  ],
  TableCellSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the cell.'],
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this cell, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableCellStyleChanges?': [
        { '[string]': 'SuggestedTableCellStyleSchema' },
        '@',
        'The suggested changes to the table cell style, keyed by suggestion ID.',
      ],
      'tableCellStyle?': ['TableCellStyleSchema', '@', 'The style of the cell.'],
    },
    '@',
    'The contents and style of a cell in a Table.',
  ],
  TableRowSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this row, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this row, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableRowStyleChanges?': [
        { '[string]': 'SuggestedTableRowStyleSchema' },
        '@',
        'The suggested style changes to this row, keyed by suggestion ID.',
      ],
      'tableCells?': [
        'TableCellSchema[]',
        '@',
        "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
      ],
      'tableRowStyle?': ['TableRowStyleSchema', '@', 'The style of the table row.'],
    },
    '@',
    'The contents and style of a row in a Table.',
  ],
  TableSchema: [
    {
      'columns?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
      ],
      'rows?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Number of rows in the table.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'tableRows?': ['TableRowSchema[]', '@', 'The contents and style of each row.'],
      'tableStyle?': ['TableStyleSchema', '@', 'The style of the table.'],
    },
    '@',
    'A StructuralElement representing a table.',
  ],
  StructuralElementSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
      ],
      'paragraph?': ['ParagraphSchema', '@', 'A paragraph type of structural element.'],
      'sectionBreak?': ['SectionBreakSchema', '@', 'A section break type of structural element.'],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this structural element, in UTF-16 code units.',
      ],
      'table?': ['TableSchema', '@', 'A table type of structural element.'],
      'tableOfContents?': [
        'TableOfContentsSchema',
        '@',
        'A table of contents type of structural element.',
      ],
    },
    '@',
    'A StructuralElement describes content that provides structure to the document.',
  ],
})
  .export()
  .StructuralElementSchema.configure({ ref: 'StructuralElement' })

export type StructuralElement = typeof StructuralElementSchema.infer

export const TableSchema = scope({
  ParagraphSchema: ParagraphSchema,
  SectionBreakSchema: SectionBreakSchema,
  TableStyleSchema: TableStyleSchema,
  SuggestedTableRowStyleSchema: SuggestedTableRowStyleSchema,
  TableRowStyleSchema: TableRowStyleSchema,
  SuggestedTableCellStyleSchema: SuggestedTableCellStyleSchema,
  TableCellStyleSchema: TableCellStyleSchema,
  TableOfContentsSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the table of contents.'],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      ],
    },
    '@',
    'A StructuralElement representing a table of contents.',
  ],
  TableCellSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the cell.'],
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this cell, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableCellStyleChanges?': [
        { '[string]': 'SuggestedTableCellStyleSchema' },
        '@',
        'The suggested changes to the table cell style, keyed by suggestion ID.',
      ],
      'tableCellStyle?': ['TableCellStyleSchema', '@', 'The style of the cell.'],
    },
    '@',
    'The contents and style of a cell in a Table.',
  ],
  TableRowSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this row, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this row, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableRowStyleChanges?': [
        { '[string]': 'SuggestedTableRowStyleSchema' },
        '@',
        'The suggested style changes to this row, keyed by suggestion ID.',
      ],
      'tableCells?': [
        'TableCellSchema[]',
        '@',
        "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
      ],
      'tableRowStyle?': ['TableRowStyleSchema', '@', 'The style of the table row.'],
    },
    '@',
    'The contents and style of a row in a Table.',
  ],
  TableSchema: [
    {
      'columns?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
      ],
      'rows?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Number of rows in the table.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'tableRows?': ['TableRowSchema[]', '@', 'The contents and style of each row.'],
      'tableStyle?': ['TableStyleSchema', '@', 'The style of the table.'],
    },
    '@',
    'A StructuralElement representing a table.',
  ],
  StructuralElementSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
      ],
      'paragraph?': ['ParagraphSchema', '@', 'A paragraph type of structural element.'],
      'sectionBreak?': ['SectionBreakSchema', '@', 'A section break type of structural element.'],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this structural element, in UTF-16 code units.',
      ],
      'table?': ['TableSchema', '@', 'A table type of structural element.'],
      'tableOfContents?': [
        'TableOfContentsSchema',
        '@',
        'A table of contents type of structural element.',
      ],
    },
    '@',
    'A StructuralElement describes content that provides structure to the document.',
  ],
})
  .export()
  .TableSchema.configure({ ref: 'Table' })

export type Table = typeof TableSchema.infer

export const TableRowSchema = scope({
  ParagraphSchema: ParagraphSchema,
  SectionBreakSchema: SectionBreakSchema,
  TableStyleSchema: TableStyleSchema,
  SuggestedTableRowStyleSchema: SuggestedTableRowStyleSchema,
  TableRowStyleSchema: TableRowStyleSchema,
  SuggestedTableCellStyleSchema: SuggestedTableCellStyleSchema,
  TableCellStyleSchema: TableCellStyleSchema,
  TableOfContentsSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the table of contents.'],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      ],
    },
    '@',
    'A StructuralElement representing a table of contents.',
  ],
  TableCellSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the cell.'],
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this cell, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableCellStyleChanges?': [
        { '[string]': 'SuggestedTableCellStyleSchema' },
        '@',
        'The suggested changes to the table cell style, keyed by suggestion ID.',
      ],
      'tableCellStyle?': ['TableCellStyleSchema', '@', 'The style of the cell.'],
    },
    '@',
    'The contents and style of a cell in a Table.',
  ],
  TableRowSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this row, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this row, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableRowStyleChanges?': [
        { '[string]': 'SuggestedTableRowStyleSchema' },
        '@',
        'The suggested style changes to this row, keyed by suggestion ID.',
      ],
      'tableCells?': [
        'TableCellSchema[]',
        '@',
        "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
      ],
      'tableRowStyle?': ['TableRowStyleSchema', '@', 'The style of the table row.'],
    },
    '@',
    'The contents and style of a row in a Table.',
  ],
  TableSchema: [
    {
      'columns?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
      ],
      'rows?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Number of rows in the table.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'tableRows?': ['TableRowSchema[]', '@', 'The contents and style of each row.'],
      'tableStyle?': ['TableStyleSchema', '@', 'The style of the table.'],
    },
    '@',
    'A StructuralElement representing a table.',
  ],
  StructuralElementSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
      ],
      'paragraph?': ['ParagraphSchema', '@', 'A paragraph type of structural element.'],
      'sectionBreak?': ['SectionBreakSchema', '@', 'A section break type of structural element.'],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this structural element, in UTF-16 code units.',
      ],
      'table?': ['TableSchema', '@', 'A table type of structural element.'],
      'tableOfContents?': [
        'TableOfContentsSchema',
        '@',
        'A table of contents type of structural element.',
      ],
    },
    '@',
    'A StructuralElement describes content that provides structure to the document.',
  ],
})
  .export()
  .TableRowSchema.configure({ ref: 'TableRow' })

export type TableRow = typeof TableRowSchema.infer

export const TableCellSchema = scope({
  ParagraphSchema: ParagraphSchema,
  SectionBreakSchema: SectionBreakSchema,
  TableStyleSchema: TableStyleSchema,
  SuggestedTableRowStyleSchema: SuggestedTableRowStyleSchema,
  TableRowStyleSchema: TableRowStyleSchema,
  SuggestedTableCellStyleSchema: SuggestedTableCellStyleSchema,
  TableCellStyleSchema: TableCellStyleSchema,
  TableOfContentsSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the table of contents.'],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      ],
    },
    '@',
    'A StructuralElement representing a table of contents.',
  ],
  TableCellSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the cell.'],
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this cell, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableCellStyleChanges?': [
        { '[string]': 'SuggestedTableCellStyleSchema' },
        '@',
        'The suggested changes to the table cell style, keyed by suggestion ID.',
      ],
      'tableCellStyle?': ['TableCellStyleSchema', '@', 'The style of the cell.'],
    },
    '@',
    'The contents and style of a cell in a Table.',
  ],
  TableRowSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this row, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this row, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableRowStyleChanges?': [
        { '[string]': 'SuggestedTableRowStyleSchema' },
        '@',
        'The suggested style changes to this row, keyed by suggestion ID.',
      ],
      'tableCells?': [
        'TableCellSchema[]',
        '@',
        "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
      ],
      'tableRowStyle?': ['TableRowStyleSchema', '@', 'The style of the table row.'],
    },
    '@',
    'The contents and style of a row in a Table.',
  ],
  TableSchema: [
    {
      'columns?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
      ],
      'rows?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Number of rows in the table.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'tableRows?': ['TableRowSchema[]', '@', 'The contents and style of each row.'],
      'tableStyle?': ['TableStyleSchema', '@', 'The style of the table.'],
    },
    '@',
    'A StructuralElement representing a table.',
  ],
  StructuralElementSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
      ],
      'paragraph?': ['ParagraphSchema', '@', 'A paragraph type of structural element.'],
      'sectionBreak?': ['SectionBreakSchema', '@', 'A section break type of structural element.'],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this structural element, in UTF-16 code units.',
      ],
      'table?': ['TableSchema', '@', 'A table type of structural element.'],
      'tableOfContents?': [
        'TableOfContentsSchema',
        '@',
        'A table of contents type of structural element.',
      ],
    },
    '@',
    'A StructuralElement describes content that provides structure to the document.',
  ],
})
  .export()
  .TableCellSchema.configure({ ref: 'TableCell' })

export type TableCell = typeof TableCellSchema.infer

export const TableOfContentsSchema = scope({
  ParagraphSchema: ParagraphSchema,
  SectionBreakSchema: SectionBreakSchema,
  TableStyleSchema: TableStyleSchema,
  SuggestedTableRowStyleSchema: SuggestedTableRowStyleSchema,
  TableRowStyleSchema: TableRowStyleSchema,
  SuggestedTableCellStyleSchema: SuggestedTableCellStyleSchema,
  TableCellStyleSchema: TableCellStyleSchema,
  TableOfContentsSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the table of contents.'],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      ],
    },
    '@',
    'A StructuralElement representing a table of contents.',
  ],
  TableCellSchema: [
    {
      'content?': ['StructuralElementSchema[]', '@', 'The content of the cell.'],
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this cell, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableCellStyleChanges?': [
        { '[string]': 'SuggestedTableCellStyleSchema' },
        '@',
        'The suggested changes to the table cell style, keyed by suggestion ID.',
      ],
      'tableCellStyle?': ['TableCellStyleSchema', '@', 'The style of the cell.'],
    },
    '@',
    'The contents and style of a cell in a Table.',
  ],
  TableRowSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this row, exclusive, in UTF-16 code units.',
      ],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this row, in UTF-16 code units.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'suggestedTableRowStyleChanges?': [
        { '[string]': 'SuggestedTableRowStyleSchema' },
        '@',
        'The suggested style changes to this row, keyed by suggestion ID.',
      ],
      'tableCells?': [
        'TableCellSchema[]',
        '@',
        "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
      ],
      'tableRowStyle?': ['TableRowStyleSchema', '@', 'The style of the table row.'],
    },
    '@',
    'The contents and style of a row in a Table.',
  ],
  TableSchema: [
    {
      'columns?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
      ],
      'rows?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Number of rows in the table.',
      ],
      'suggestedDeletionIds?': [
        'string[]',
        '@',
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      ],
      'suggestedInsertionIds?': [
        'string[]',
        '@',
        "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      ],
      'tableRows?': ['TableRowSchema[]', '@', 'The contents and style of each row.'],
      'tableStyle?': ['TableStyleSchema', '@', 'The style of the table.'],
    },
    '@',
    'A StructuralElement representing a table.',
  ],
  StructuralElementSchema: [
    {
      'endIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
      ],
      'paragraph?': ['ParagraphSchema', '@', 'A paragraph type of structural element.'],
      'sectionBreak?': ['SectionBreakSchema', '@', 'A section break type of structural element.'],
      'startIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The zero-based start index of this structural element, in UTF-16 code units.',
      ],
      'table?': ['TableSchema', '@', 'A table type of structural element.'],
      'tableOfContents?': [
        'TableOfContentsSchema',
        '@',
        'A table of contents type of structural element.',
      ],
    },
    '@',
    'A StructuralElement describes content that provides structure to the document.',
  ],
})
  .export()
  .TableOfContentsSchema.configure({ ref: 'TableOfContents' })

export type TableOfContents = typeof TableOfContentsSchema.infer

export const BodySchema = type({
  'content?': type(StructuralElementSchema)
    .array()
    .describe("The contents of the body. The indexes for the body's content begin at zero."),
})
  .describe(
    'The document body. The body typically contains the full document contents except for headers, footers, and footnotes.',
  )
  .configure({ ref: 'Body' })

export type Body = typeof BodySchema.infer

export const CropPropertiesSchema = type({
  'angle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The clockwise rotation angle of the crop rectangle around its center, in radians. Rotation is applied after the offsets.',
    ),
  'offsetBottom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The offset specifies how far inwards the bottom edge of the crop rectangle is from the bottom edge of the original content as a fraction of the original content's height.",
    ),
  'offsetLeft?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The offset specifies how far inwards the left edge of the crop rectangle is from the left edge of the original content as a fraction of the original content's width.",
    ),
  'offsetRight?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The offset specifies how far inwards the right edge of the crop rectangle is from the right edge of the original content as a fraction of the original content's width.",
    ),
  'offsetTop?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The offset specifies how far inwards the top edge of the crop rectangle is from the top edge of the original content as a fraction of the original content's height.",
    ),
})
  .describe(
    "The crop properties of an image. The crop rectangle is represented using fractional offsets from the original content's 4 edges. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the image's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the image's original bounding rectangle. - If all offsets and rotation angle are 0, the image is not cropped.",
  )
  .configure({ ref: 'CropProperties' })

export type CropProperties = typeof CropPropertiesSchema.infer

export const CropPropertiesSuggestionStateSchema = type({
  'angleSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to angle.',
  ),
  'offsetBottomSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to offset_bottom.',
  ),
  'offsetLeftSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to offset_left.',
  ),
  'offsetRightSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to offset_right.',
  ),
  'offsetTopSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to offset_top.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base CropProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'CropPropertiesSuggestionState' })

export type CropPropertiesSuggestionState = typeof CropPropertiesSuggestionStateSchema.infer

export const FooterSchema = type({
  'content?': type(StructuralElementSchema)
    .array()
    .describe("The contents of the footer. The indexes for a footer's content begin at zero."),
  'footerId?': type('string').describe('The ID of the footer.'),
})
  .describe('A document footer.')
  .configure({ ref: 'Footer' })

export type Footer = typeof FooterSchema.infer

export const FootnoteSchema = type({
  'content?': type(StructuralElementSchema)
    .array()
    .describe("The contents of the footnote. The indexes for a footnote's content begin at zero."),
  'footnoteId?': type('string').describe('The ID of the footnote.'),
})
  .describe('A document footnote.')
  .configure({ ref: 'Footnote' })

export type Footnote = typeof FootnoteSchema.infer

export const HeaderSchema = type({
  'content?': type(StructuralElementSchema)
    .array()
    .describe("The contents of the header. The indexes for a header's content begin at zero."),
  'headerId?': type('string').describe('The ID of the header.'),
})
  .describe('A document header.')
  .configure({ ref: 'Header' })

export type Header = typeof HeaderSchema.infer

export const EmbeddedDrawingPropertiesSchema = type({})
  .describe(
    "The properties of an embedded drawing and used to differentiate the object type. An embedded drawing is one that's created and edited within a document. Note that extensive details are not supported.",
  )
  .configure({ ref: 'EmbeddedDrawingProperties' })

export type EmbeddedDrawingProperties = typeof EmbeddedDrawingPropertiesSchema.infer

export const EmbeddedObjectBorderSchema = type({
  'color?': OptionalColorSchema.describe('The color of the border.'),
  'dashStyle?': type("'DASH_STYLE_UNSPECIFIED' | 'SOLID' | 'DOT' | 'DASH'").describe(
    'The dash style of the border.',
  ),
  'propertyState?': type("'RENDERED' | 'NOT_RENDERED'").describe(
    'The property state of the border property.',
  ),
  'width?': DimensionSchema.describe('The width of the border.'),
})
  .describe('A border around an EmbeddedObject.')
  .configure({ ref: 'EmbeddedObjectBorder' })

export type EmbeddedObjectBorder = typeof EmbeddedObjectBorderSchema.infer

export const ImagePropertiesSchema = type({
  'angle?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The clockwise rotation angle of the image, in radians.'),
  'brightness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
    ),
  'contentUri?': type('string').describe(
    "A URI to the image with a default lifetime of 30 minutes. This URI is tagged with the account of the requester. Anyone with the URI effectively accesses the image as the original requester. Access to the image may be lost if the document's sharing settings change.",
  ),
  'contrast?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
    ),
  'cropProperties?': CropPropertiesSchema.describe('The crop properties of the image.'),
  'sourceUri?': type('string').describe(
    'The source URI is the URI used to insert the image. The source URI can be empty.',
  ),
  'transparency?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means transparent.',
    ),
})
  .describe('The properties of an image.')
  .configure({ ref: 'ImageProperties' })

export type ImageProperties = typeof ImagePropertiesSchema.infer

export const SheetsChartReferenceSchema = type({
  'chartId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The ID of the specific chart in the Google Sheets spreadsheet that's embedded.",
  ),
  'spreadsheetId?': type('string').describe(
    'The ID of the Google Sheets spreadsheet that contains the source chart.',
  ),
})
  .describe('A reference to a linked chart embedded from Google Sheets.')
  .configure({ ref: 'SheetsChartReference' })

export type SheetsChartReference = typeof SheetsChartReferenceSchema.infer

export const LinkedContentReferenceSchema = type({
  'sheetsChartReference?': SheetsChartReferenceSchema.describe('A reference to the linked chart.'),
})
  .describe('A reference to the external linked source content.')
  .configure({ ref: 'LinkedContentReference' })

export type LinkedContentReference = typeof LinkedContentReferenceSchema.infer

export const EmbeddedObjectSchema = type({
  'description?': type('string').describe(
    'The description of the embedded object. The `title` and `description` are both combined to display alt text.',
  ),
  'embeddedDrawingProperties?': EmbeddedDrawingPropertiesSchema.describe(
    'The properties of an embedded drawing.',
  ),
  'embeddedObjectBorder?': EmbeddedObjectBorderSchema.describe(
    'The border of the embedded object.',
  ),
  'imageProperties?': ImagePropertiesSchema.describe('The properties of an image.'),
  'linkedContentReference?': LinkedContentReferenceSchema.describe(
    'A reference to the external linked source content. For example, it contains a reference to the source Google Sheets chart when the embedded object is a linked chart. If unset, then the embedded object is not linked.',
  ),
  'marginBottom?': DimensionSchema.describe('The bottom margin of the embedded object.'),
  'marginLeft?': DimensionSchema.describe('The left margin of the embedded object.'),
  'marginRight?': DimensionSchema.describe('The right margin of the embedded object.'),
  'marginTop?': DimensionSchema.describe('The top margin of the embedded object.'),
  'size?': SizeSchema.describe('The visible size of the image after cropping.'),
  'title?': type('string').describe(
    'The title of the embedded object. The `title` and `description` are both combined to display alt text.',
  ),
})
  .describe('An embedded object in the document.')
  .configure({ ref: 'EmbeddedObject' })

export type EmbeddedObject = typeof EmbeddedObjectSchema.infer

export const InlineObjectPropertiesSchema = type({
  'embeddedObject?': EmbeddedObjectSchema.describe('The embedded object of this inline object.'),
})
  .describe('Properties of an InlineObject.')
  .configure({ ref: 'InlineObjectProperties' })

export type InlineObjectProperties = typeof InlineObjectPropertiesSchema.infer

export const EmbeddedDrawingPropertiesSuggestionStateSchema = type({})
  .describe(
    "A mask that indicates which of the fields on the base EmbeddedDrawingProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'EmbeddedDrawingPropertiesSuggestionState' })

export type EmbeddedDrawingPropertiesSuggestionState =
  typeof EmbeddedDrawingPropertiesSuggestionStateSchema.infer

export const EmbeddedObjectBorderSuggestionStateSchema = type({
  'colorSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to color.',
  ),
  'dashStyleSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to dash_style.',
  ),
  'propertyStateSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to property_state.',
  ),
  'widthSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to width.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base EmbeddedObjectBorder have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'EmbeddedObjectBorderSuggestionState' })

export type EmbeddedObjectBorderSuggestionState =
  typeof EmbeddedObjectBorderSuggestionStateSchema.infer

export const ImagePropertiesSuggestionStateSchema = type({
  'angleSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to angle.',
  ),
  'brightnessSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to brightness.',
  ),
  'contentUriSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to content_uri.',
  ),
  'contrastSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to contrast.',
  ),
  'cropPropertiesSuggestionState?': CropPropertiesSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in crop_properties have been changed in this suggestion.',
  ),
  'sourceUriSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to source_uri.',
  ),
  'transparencySuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to transparency.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base ImageProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'ImagePropertiesSuggestionState' })

export type ImagePropertiesSuggestionState = typeof ImagePropertiesSuggestionStateSchema.infer

export const SheetsChartReferenceSuggestionStateSchema = type({
  'chartIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to chart_id.',
  ),
  'spreadsheetIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to spreadsheet_id.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base SheetsChartReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'SheetsChartReferenceSuggestionState' })

export type SheetsChartReferenceSuggestionState =
  typeof SheetsChartReferenceSuggestionStateSchema.infer

export const LinkedContentReferenceSuggestionStateSchema = type({
  'sheetsChartReferenceSuggestionState?': SheetsChartReferenceSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in sheets_chart_reference have been changed in this suggestion.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base LinkedContentReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'LinkedContentReferenceSuggestionState' })

export type LinkedContentReferenceSuggestionState =
  typeof LinkedContentReferenceSuggestionStateSchema.infer

export const SizeSuggestionStateSchema = type({
  'heightSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to height.',
  ),
  'widthSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to width.',
  ),
})
  .describe(
    'A mask that indicates which of the fields on the base Size have been changed in this suggestion. For any field set to true, the Size has a new suggested value.',
  )
  .configure({ ref: 'SizeSuggestionState' })

export type SizeSuggestionState = typeof SizeSuggestionStateSchema.infer

export const EmbeddedObjectSuggestionStateSchema = type({
  'descriptionSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to description.',
  ),
  'embeddedDrawingPropertiesSuggestionState?':
    EmbeddedDrawingPropertiesSuggestionStateSchema.describe(
      'A mask that indicates which of the fields in embedded_drawing_properties have been changed in this suggestion.',
    ),
  'embeddedObjectBorderSuggestionState?': EmbeddedObjectBorderSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in embedded_object_border have been changed in this suggestion.',
  ),
  'imagePropertiesSuggestionState?': ImagePropertiesSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in image_properties have been changed in this suggestion.',
  ),
  'linkedContentReferenceSuggestionState?': LinkedContentReferenceSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in linked_content_reference have been changed in this suggestion.',
  ),
  'marginBottomSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_bottom.',
  ),
  'marginLeftSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_left.',
  ),
  'marginRightSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_right.',
  ),
  'marginTopSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_top.',
  ),
  'sizeSuggestionState?': SizeSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in size have been changed in this suggestion.',
  ),
  'titleSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to title.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base EmbeddedObject have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'EmbeddedObjectSuggestionState' })

export type EmbeddedObjectSuggestionState = typeof EmbeddedObjectSuggestionStateSchema.infer

export const InlineObjectPropertiesSuggestionStateSchema = type({
  'embeddedObjectSuggestionState?': EmbeddedObjectSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in embedded_object have been changed in this suggestion.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'InlineObjectPropertiesSuggestionState' })

export type InlineObjectPropertiesSuggestionState =
  typeof InlineObjectPropertiesSuggestionStateSchema.infer

export const SuggestedInlineObjectPropertiesSchema = type({
  'inlineObjectProperties?': InlineObjectPropertiesSchema.describe(
    'An InlineObjectProperties that only includes the changes made in this suggestion. This can be used along with the inline_object_properties_suggestion_state to see which fields have changed and their new values.',
  ),
  'inlineObjectPropertiesSuggestionState?': InlineObjectPropertiesSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to InlineObjectProperties.')
  .configure({ ref: 'SuggestedInlineObjectProperties' })

export type SuggestedInlineObjectProperties = typeof SuggestedInlineObjectPropertiesSchema.infer

export const InlineObjectSchema = type({
  'inlineObjectProperties?': InlineObjectPropertiesSchema.describe(
    'The properties of this inline object.',
  ),
  'objectId?': type('string').describe(
    'The ID of this inline object. Can be used to update an object’s properties.',
  ),
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInlineObjectPropertiesChanges?': type({
    '[string]': SuggestedInlineObjectPropertiesSchema,
  }).describe('The suggested changes to the inline object properties, keyed by suggestion ID.'),
  'suggestedInsertionId?': type('string').describe(
    'The suggested insertion ID. If empty, then this is not a suggested insertion.',
  ),
})
  .describe(
    'An object that appears inline with text. An InlineObject contains an EmbeddedObject such as an image.',
  )
  .configure({ ref: 'InlineObject' })

export type InlineObject = typeof InlineObjectSchema.infer

export const NestingLevelSchema = type({
  'bulletAlignment?': type("'BULLET_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'").describe(
    'The alignment of the bullet within the space allotted for rendering the bullet.',
  ),
  'glyphFormat?': type('string').describe(
    "The format string used by bullets at this level of nesting. The glyph format contains one or more placeholders, and these placeholders are replaced with the appropriate values depending on the glyph_type or glyph_symbol. The placeholders follow the pattern `%[nesting_level]`. Furthermore, placeholders can have prefixes and suffixes. Thus, the glyph format follows the pattern `%[nesting_level]`. Note that the prefix and suffix are optional and can be arbitrary strings. For example, the glyph format `%0.` indicates that the rendered glyph will replace the placeholder with the corresponding glyph for nesting level 0 followed by a period as the suffix. So a list with a glyph type of UPPER_ALPHA and glyph format `%0.` at nesting level 0 will result in a list with rendered glyphs `A.` `B.` `C.` The glyph format can contain placeholders for the current nesting level as well as placeholders for parent nesting levels. For example, a list can have a glyph format of `%0.` at nesting level 0 and a glyph format of `%0.%1.` at nesting level 1. Assuming both nesting levels have DECIMAL glyph types, this would result in a list with rendered glyphs `1.` `2.` ` 2.1.` ` 2.2.` `3.` For nesting levels that are ordered, the string that replaces a placeholder in the glyph format for a particular paragraph depends on the paragraph's order within the list.",
  ),
  'glyphSymbol?': type('string').describe(
    'A custom glyph symbol used by bullets when paragraphs at this level of nesting are unordered. The glyph symbol replaces placeholders within the glyph_format. For example, if the glyph_symbol is the solid circle corresponding to Unicode U+25cf code point and the glyph_format is `%0`, the rendered glyph would be the solid circle.',
  ),
  'glyphType?': type(
    "'GLYPH_TYPE_UNSPECIFIED' | 'NONE' | 'DECIMAL' | 'ZERO_DECIMAL' | 'UPPER_ALPHA' | 'ALPHA' | 'UPPER_ROMAN' | 'ROMAN'",
  ).describe(
    "The type of glyph used by bullets when paragraphs at this level of nesting are ordered. The glyph type determines the type of glyph used to replace placeholders within the glyph_format when paragraphs at this level of nesting are ordered. For example, if the nesting level is 0, the glyph_format is `%0.` and the glyph type is DECIMAL, then the rendered glyph would replace the placeholder `%0` in the glyph format with a number corresponding to list item's order within the list.",
  ),
  'indentFirstLine?': DimensionSchema.describe(
    'The amount of indentation for the first line of paragraphs at this level of nesting.',
  ),
  'indentStart?': DimensionSchema.describe(
    "The amount of indentation for paragraphs at this level of nesting. Applied to the side that corresponds to the start of the text, based on the paragraph's content direction.",
  ),
  'startNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of the first list item at this nesting level. A value of 0 is treated as a value of 1 for lettered lists and Roman numeral lists. For values of both 0 and 1, lettered and Roman numeral lists will begin at `a` and `i` respectively. This value is ignored for nesting levels with unordered glyphs.',
  ),
  'textStyle?': TextStyleSchema.describe('The text style of bullets at this level of nesting.'),
})
  .describe(
    'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  )
  .configure({ ref: 'NestingLevel' })

export type NestingLevel = typeof NestingLevelSchema.infer

export const ListPropertiesSchema = type({
  'nestingLevels?': type(NestingLevelSchema)
    .array()
    .describe(
      'Describes the properties of the bullets at the associated level. A list has at most 9 levels of nesting with nesting level 0 corresponding to the top-most level and nesting level 8 corresponding to the most nested level. The nesting levels are returned in ascending order with the least nested returned first.',
    ),
})
  .describe(
    'The properties of a list that describe the look and feel of bullets belonging to paragraphs associated with a list.',
  )
  .configure({ ref: 'ListProperties' })

export type ListProperties = typeof ListPropertiesSchema.infer

export const NestingLevelSuggestionStateSchema = type({
  'bulletAlignmentSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to bullet_alignment.',
  ),
  'glyphFormatSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to glyph_format.',
  ),
  'glyphSymbolSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to glyph_symbol.',
  ),
  'glyphTypeSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to glyph_type.',
  ),
  'indentFirstLineSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to indent_first_line.',
  ),
  'indentStartSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to indent_start.',
  ),
  'startNumberSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to start_number.',
  ),
  'textStyleSuggestionState?': TextStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in text style have been changed in this suggestion.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base NestingLevel have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'NestingLevelSuggestionState' })

export type NestingLevelSuggestionState = typeof NestingLevelSuggestionStateSchema.infer

export const ListPropertiesSuggestionStateSchema = type({
  'nestingLevelsSuggestionStates?': type(NestingLevelSuggestionStateSchema)
    .array()
    .describe(
      'A mask that indicates which of the fields on the corresponding NestingLevel in nesting_levels have been changed in this suggestion. The nesting level suggestion states are returned in ascending order of the nesting level with the least nested returned first.',
    ),
})
  .describe(
    "A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'ListPropertiesSuggestionState' })

export type ListPropertiesSuggestionState = typeof ListPropertiesSuggestionStateSchema.infer

export const SuggestedListPropertiesSchema = type({
  'listProperties?': ListPropertiesSchema.describe(
    'A ListProperties that only includes the changes made in this suggestion. This can be used along with the list_properties_suggestion_state to see which fields have changed and their new values.',
  ),
  'listPropertiesSuggestionState?': ListPropertiesSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to ListProperties.')
  .configure({ ref: 'SuggestedListProperties' })

export type SuggestedListProperties = typeof SuggestedListPropertiesSchema.infer

export const ListSchema = type({
  'listProperties?': ListPropertiesSchema.describe('The properties of the list.'),
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this list.',
  ),
  'suggestedInsertionId?': type('string').describe(
    'The suggested insertion ID. If empty, then this is not a suggested insertion.',
  ),
  'suggestedListPropertiesChanges?': type({ '[string]': SuggestedListPropertiesSchema }).describe(
    'The suggested changes to the list properties, keyed by suggestion ID.',
  ),
})
  .describe(
    "A List represents the list attributes for a group of paragraphs that all belong to the same list. A paragraph that's part of a list has a reference to the list's ID in its bullet.",
  )
  .configure({ ref: 'List' })

export type List = typeof ListSchema.infer

export const NamedRangeSchema = type({
  'name?': type('string').describe('The name of the named range.'),
  'namedRangeId?': type('string').describe('The ID of the named range.'),
  'ranges?': type(RangeSchema).array().describe('The ranges that belong to this named range.'),
})
  .describe(
    'A collection of Ranges with the same named range ID. Named ranges allow developers to associate parts of a document with an arbitrary user-defined label so their contents can be programmatically read or edited later. A document can contain multiple named ranges with the same name, but every named range has a unique ID. A named range is created with a single Range, and content inserted inside a named range generally expands that range. However, certain document changes can cause the range to be split into multiple ranges. Named ranges are not private. All applications and collaborators that have access to the document can see its named ranges.',
  )
  .configure({ ref: 'NamedRange' })

export type NamedRange = typeof NamedRangeSchema.infer

export const NamedRangesSchema = type({
  'name?': type('string').describe('The name that all the named ranges share.'),
  'namedRanges?': type(NamedRangeSchema)
    .array()
    .describe('The NamedRanges that share the same name.'),
})
  .describe('A collection of all the NamedRanges in the document that share a given name.')
  .configure({ ref: 'NamedRanges' })

export type NamedRanges = typeof NamedRangesSchema.infer

export const NamedStyleSchema = type({
  'namedStyleType?': type(
    "'NAMED_STYLE_TYPE_UNSPECIFIED' | 'NORMAL_TEXT' | 'TITLE' | 'SUBTITLE' | 'HEADING_1' | 'HEADING_2' | 'HEADING_3' | 'HEADING_4' | 'HEADING_5' | 'HEADING_6'",
  ).describe('The type of this named style.'),
  'paragraphStyle?': ParagraphStyleSchema.describe('The paragraph style of this named style.'),
  'textStyle?': TextStyleSchema.describe('The text style of this named style.'),
})
  .describe(
    'A named style. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from this named style when they have the same named style type.',
  )
  .configure({ ref: 'NamedStyle' })

export type NamedStyle = typeof NamedStyleSchema.infer

export const NamedStylesSchema = type({
  'styles?': type(NamedStyleSchema)
    .array()
    .describe("The named styles. There's an entry for each of the possible named style types."),
})
  .describe(
    'The named styles. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from these named styles.',
  )
  .configure({ ref: 'NamedStyles' })

export type NamedStyles = typeof NamedStylesSchema.infer

export const PositionedObjectPositioningSchema = type({
  'layout?': type(
    "'POSITIONED_OBJECT_LAYOUT_UNSPECIFIED' | 'WRAP_TEXT' | 'BREAK_LEFT' | 'BREAK_RIGHT' | 'BREAK_LEFT_RIGHT' | 'IN_FRONT_OF_TEXT' | 'BEHIND_TEXT'",
  ).describe('The layout of this positioned object.'),
  'leftOffset?': DimensionSchema.describe(
    "The offset of the left edge of the positioned object relative to the beginning of the Paragraph it's tethered to. The exact positioning of the object can depend on other content in the document and the document's styling.",
  ),
  'topOffset?': DimensionSchema.describe(
    "The offset of the top edge of the positioned object relative to the beginning of the Paragraph it's tethered to. The exact positioning of the object can depend on other content in the document and the document's styling.",
  ),
})
  .describe(
    "The positioning of a PositionedObject. The positioned object is positioned relative to the beginning of the Paragraph it's tethered to.",
  )
  .configure({ ref: 'PositionedObjectPositioning' })

export type PositionedObjectPositioning = typeof PositionedObjectPositioningSchema.infer

export const PositionedObjectPropertiesSchema = type({
  'embeddedObject?': EmbeddedObjectSchema.describe(
    'The embedded object of this positioned object.',
  ),
  'positioning?': PositionedObjectPositioningSchema.describe(
    'The positioning of this positioned object relative to the newline of the Paragraph that references this positioned object.',
  ),
})
  .describe('Properties of a PositionedObject.')
  .configure({ ref: 'PositionedObjectProperties' })

export type PositionedObjectProperties = typeof PositionedObjectPropertiesSchema.infer

export const PositionedObjectPositioningSuggestionStateSchema = type({
  'layoutSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to layout.',
  ),
  'leftOffsetSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to left_offset.',
  ),
  'topOffsetSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to top_offset.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base PositionedObjectPositioning have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'PositionedObjectPositioningSuggestionState' })

export type PositionedObjectPositioningSuggestionState =
  typeof PositionedObjectPositioningSuggestionStateSchema.infer

export const PositionedObjectPropertiesSuggestionStateSchema = type({
  'embeddedObjectSuggestionState?': EmbeddedObjectSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in embedded_object have been changed in this suggestion.',
  ),
  'positioningSuggestionState?': PositionedObjectPositioningSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in positioning have been changed in this suggestion.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'PositionedObjectPropertiesSuggestionState' })

export type PositionedObjectPropertiesSuggestionState =
  typeof PositionedObjectPropertiesSuggestionStateSchema.infer

export const SuggestedPositionedObjectPropertiesSchema = type({
  'positionedObjectProperties?': PositionedObjectPropertiesSchema.describe(
    'A PositionedObjectProperties that only includes the changes made in this suggestion. This can be used along with the positioned_object_properties_suggestion_state to see which fields have changed and their new values.',
  ),
  'positionedObjectPropertiesSuggestionState?':
    PositionedObjectPropertiesSuggestionStateSchema.describe(
      'A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion.',
    ),
})
  .describe('A suggested change to PositionedObjectProperties.')
  .configure({ ref: 'SuggestedPositionedObjectProperties' })

export type SuggestedPositionedObjectProperties =
  typeof SuggestedPositionedObjectPropertiesSchema.infer

export const PositionedObjectSchema = type({
  'objectId?': type('string').describe('The ID of this positioned object.'),
  'positionedObjectProperties?': PositionedObjectPropertiesSchema.describe(
    'The properties of this positioned object.',
  ),
  'suggestedDeletionIds?': type('string[]').describe(
    'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
  ),
  'suggestedInsertionId?': type('string').describe(
    'The suggested insertion ID. If empty, then this is not a suggested insertion.',
  ),
  'suggestedPositionedObjectPropertiesChanges?': type({
    '[string]': SuggestedPositionedObjectPropertiesSchema,
  }).describe('The suggested changes to the positioned object properties, keyed by suggestion ID.'),
})
  .describe(
    "An object that's tethered to a Paragraph and positioned relative to the beginning of the paragraph. A PositionedObject contains an EmbeddedObject such as an image.",
  )
  .configure({ ref: 'PositionedObject' })

export type PositionedObject = typeof PositionedObjectSchema.infer

export const DocumentStyleSuggestionStateSchema = type({
  'backgroundSuggestionState?': BackgroundSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in background have been changed in this suggestion.',
  ),
  'defaultFooterIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to default_footer_id.',
  ),
  'defaultHeaderIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to default_header_id.',
  ),
  'evenPageFooterIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to even_page_footer_id.',
  ),
  'evenPageHeaderIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to even_page_header_id.',
  ),
  'firstPageFooterIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to first_page_footer_id.',
  ),
  'firstPageHeaderIdSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to first_page_header_id.',
  ),
  'flipPageOrientationSuggested?': type('boolean').describe(
    'Optional. Indicates if there was a suggested change to flip_page_orientation.',
  ),
  'marginBottomSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_bottom.',
  ),
  'marginFooterSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_footer.',
  ),
  'marginHeaderSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_header.',
  ),
  'marginLeftSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_left.',
  ),
  'marginRightSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_right.',
  ),
  'marginTopSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to margin_top.',
  ),
  'pageNumberStartSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to page_number_start.',
  ),
  'pageSizeSuggestionState?': SizeSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in size have been changed in this suggestion.',
  ),
  'useCustomHeaderFooterMarginsSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to use_custom_header_footer_margins.',
  ),
  'useEvenPageHeaderFooterSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to use_even_page_header_footer.',
  ),
  'useFirstPageHeaderFooterSuggested?': type('boolean').describe(
    'Indicates if there was a suggested change to use_first_page_header_footer.',
  ),
})
  .describe(
    "A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  )
  .configure({ ref: 'DocumentStyleSuggestionState' })

export type DocumentStyleSuggestionState = typeof DocumentStyleSuggestionStateSchema.infer

export const SuggestedDocumentStyleSchema = type({
  'documentStyle?': DocumentStyleSchema.describe(
    'A DocumentStyle that only includes the changes made in this suggestion. This can be used along with the document_style_suggestion_state to see which fields have changed and their new values.',
  ),
  'documentStyleSuggestionState?': DocumentStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to the DocumentStyle.')
  .configure({ ref: 'SuggestedDocumentStyle' })

export type SuggestedDocumentStyle = typeof SuggestedDocumentStyleSchema.infer

export const NamedStyleSuggestionStateSchema = type({
  'namedStyleType?': type(
    "'NAMED_STYLE_TYPE_UNSPECIFIED' | 'NORMAL_TEXT' | 'TITLE' | 'SUBTITLE' | 'HEADING_1' | 'HEADING_2' | 'HEADING_3' | 'HEADING_4' | 'HEADING_5' | 'HEADING_6'",
  ).describe(
    'The named style type that this suggestion state corresponds to. This field is provided as a convenience for matching the NamedStyleSuggestionState with its corresponding NamedStyle.',
  ),
  'paragraphStyleSuggestionState?': ParagraphStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in paragraph style have been changed in this suggestion.',
  ),
  'textStyleSuggestionState?': TextStyleSuggestionStateSchema.describe(
    'A mask that indicates which of the fields in text style have been changed in this suggestion.',
  ),
})
  .describe('A suggestion state of a NamedStyle message.')
  .configure({ ref: 'NamedStyleSuggestionState' })

export type NamedStyleSuggestionState = typeof NamedStyleSuggestionStateSchema.infer

export const NamedStylesSuggestionStateSchema = type({
  'stylesSuggestionStates?': type(NamedStyleSuggestionStateSchema)
    .array()
    .describe(
      'A mask that indicates which of the fields on the corresponding NamedStyle in styles have been changed in this suggestion. The order of these named style suggestion states matches the order of the corresponding named style within the named styles suggestion.',
    ),
})
  .describe('The suggestion state of a NamedStyles message.')
  .configure({ ref: 'NamedStylesSuggestionState' })

export type NamedStylesSuggestionState = typeof NamedStylesSuggestionStateSchema.infer

export const SuggestedNamedStylesSchema = type({
  'namedStyles?': NamedStylesSchema.describe(
    'A NamedStyles that only includes the changes made in this suggestion. This can be used along with the named_styles_suggestion_state to see which fields have changed and their new values.',
  ),
  'namedStylesSuggestionState?': NamedStylesSuggestionStateSchema.describe(
    'A mask that indicates which of the fields on the base NamedStyles have been changed in this suggestion.',
  ),
})
  .describe('A suggested change to the NamedStyles.')
  .configure({ ref: 'SuggestedNamedStyles' })

export type SuggestedNamedStyles = typeof SuggestedNamedStylesSchema.infer

export const DocumentSchema = type({
  'body?': BodySchema.describe('Output only. The main body of the document.'),
  'documentId?': type('string').describe('Output only. The ID of the document.'),
  'documentStyle?': DocumentStyleSchema.describe('Output only. The style of the document.'),
  'footers?': type({ '[string]': FooterSchema }).describe(
    'Output only. The footers in the document, keyed by footer ID.',
  ),
  'footnotes?': type({ '[string]': FootnoteSchema }).describe(
    'Output only. The footnotes in the document, keyed by footnote ID.',
  ),
  'headers?': type({ '[string]': HeaderSchema }).describe(
    'Output only. The headers in the document, keyed by header ID.',
  ),
  'inlineObjects?': type({ '[string]': InlineObjectSchema }).describe(
    'Output only. The inline objects in the document, keyed by object ID.',
  ),
  'lists?': type({ '[string]': ListSchema }).describe(
    'Output only. The lists in the document, keyed by list ID.',
  ),
  'namedRanges?': type({ '[string]': NamedRangesSchema }).describe(
    'Output only. The named ranges in the document, keyed by name.',
  ),
  'namedStyles?': NamedStylesSchema.describe('Output only. The named styles of the document.'),
  'positionedObjects?': type({ '[string]': PositionedObjectSchema }).describe(
    'Output only. The positioned objects in the document, keyed by object ID.',
  ),
  'revisionId?': type('string').describe(
    'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
  ),
  'suggestedDocumentStyleChanges?': type({ '[string]': SuggestedDocumentStyleSchema }).describe(
    'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
  ),
  'suggestedNamedStylesChanges?': type({ '[string]': SuggestedNamedStylesSchema }).describe(
    'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
  ),
  'suggestionsViewMode?': type(
    "'DEFAULT_FOR_CURRENT_ACCESS' | 'SUGGESTIONS_INLINE' | 'PREVIEW_SUGGESTIONS_ACCEPTED' | 'PREVIEW_WITHOUT_SUGGESTIONS'",
  ).describe(
    'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
  ),
  'title?': type('string').describe('The title of the document.'),
})
  .describe('A Google Docs document.')
  .configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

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
