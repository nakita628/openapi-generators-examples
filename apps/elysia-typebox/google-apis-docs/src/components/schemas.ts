import { t } from 'elysia'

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

export const ColorSchema = t.Object(
  { rgbColor: t.Optional(RgbColorSchema) },
  { description: 'A solid color.' },
)

export const OptionalColorSchema = t.Object(
  { color: t.Optional(ColorSchema) },
  { description: 'A color that can either be fully opaque or fully transparent.' },
)

export const DimensionSchema = t.Object(
  {
    magnitude: t.Optional(t.Number({ format: 'double', description: 'The magnitude.' })),
    unit: t.Optional(
      t.UnionEnum(['UNIT_UNSPECIFIED', 'PT'], {
        description: 'The units for magnitude.',
        default: undefined,
      }),
    ),
  },
  { description: 'A magnitude in a single direction in the specified units.' },
)

export const LinkSchema = t.Object(
  {
    bookmarkId: t.Optional(t.String({ description: 'The ID of a bookmark in this document.' })),
    headingId: t.Optional(t.String({ description: 'The ID of a heading in this document.' })),
    url: t.Optional(t.String({ description: 'An external URL.' })),
  },
  { description: 'A reference to another portion of a document or an external URL resource.' },
)

export const WeightedFontFamilySchema = t.Object(
  {
    fontFamily: t.Optional(
      t.String({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Docs or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
      }),
    ),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The weight of the font. This field can have any value that\'s a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. The default value is `400` ("normal"). The font weight makes up just one component of the rendered font weight. A combination of the `weight` and the text style\'s resolved `bold` value determine the rendered weight, after accounting for inheritance: * If the text is bold and the weight is less than `400`, the rendered weight is 400. * If the text is bold and the weight is greater than or equal to `400` but is less than `700`, the rendered weight is `700`. * If the weight is greater than or equal to `700`, the rendered weight is equal to the weight. * If the text is not bold, the rendered weight is equal to the weight.',
      }),
    ),
  },
  { description: 'Represents a font family and weight of text.' },
)

export const TextStyleSchema = t.Object(
  {
    backgroundColor: t.Optional(OptionalColorSchema),
    baselineOffset: t.Optional(
      t.UnionEnum(['BASELINE_OFFSET_UNSPECIFIED', 'NONE', 'SUPERSCRIPT', 'SUBSCRIPT'], {
        description:
          "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. Changes in this field don't affect the `font_size`.",
        default: undefined,
      }),
    ),
    bold: t.Optional(t.Boolean({ description: 'Whether or not the text is rendered as bold.' })),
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
      "Represents the styling that can be applied to text. Inherited text styles are represented as unset fields in this message. A text style's parent depends on where the text style is defined: * The TextStyle of text in a Paragraph inherits from the paragraph's corresponding named style type. * The TextStyle on a named style inherits from the normal text named style. * The TextStyle of the normal text named style inherits from the default text style in the Docs editor. * The TextStyle on a Paragraph element that's contained in a table may inherit its text style from the table style. If the text style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  },
)

export const TextStyleSuggestionStateSchema = t.Object(
  {
    backgroundColorSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to background_color.' }),
    ),
    baselineOffsetSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to baseline_offset.' }),
    ),
    boldSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to bold.' }),
    ),
    fontSizeSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to font_size.' }),
    ),
    foregroundColorSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to foreground_color.' }),
    ),
    italicSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to italic.' }),
    ),
    linkSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to link.' }),
    ),
    smallCapsSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to small_caps.' }),
    ),
    strikethroughSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to strikethrough.' }),
    ),
    underlineSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to underline.' }),
    ),
    weightedFontFamilySuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to weighted_font_family.',
      }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedTextStyleSchema = t.Object(
  {
    textStyle: t.Optional(TextStyleSchema),
    textStyleSuggestionState: t.Optional(TextStyleSuggestionStateSchema),
  },
  { description: 'A suggested change to a TextStyle.' },
)

export const AutoTextSchema = t.Object(
  {
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The suggested insertion IDs. An AutoText may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this AutoText, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'PAGE_NUMBER', 'PAGE_COUNT'], {
        description: 'The type of this auto text.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "A ParagraphElement representing a spot in the text that's dynamically replaced with content that can change over time, like a page number.",
  },
)

export const BackgroundSchema = t.Object(
  { color: t.Optional(OptionalColorSchema) },
  { description: 'Represents the background of a document.' },
)

export const BackgroundSuggestionStateSchema = t.Object(
  {
    backgroundColorSuggested: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the current background color has been modified in this suggestion.',
      }),
    ),
  },
  {
    description:
      'A mask that indicates which of the fields on the base Background have been changed in this suggestion. For any field set to true, the Backgound has a new suggested value.',
  },
)

export const LocationSchema = t.Object(
  {
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based index, in UTF-16 code units. The index is relative to the beginning of the segment specified by segment_id.',
      }),
    ),
    segmentId: t.Optional(
      t.String({
        description:
          "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
      }),
    ),
  },
  { description: 'A particular location in the document.' },
)

export const CreateFooterRequestSchema = t.Object(
  {
    sectionBreakLocation: t.Optional(LocationSchema),
    type: t.Optional(
      t.UnionEnum(['HEADER_FOOTER_TYPE_UNSPECIFIED', 'DEFAULT'], {
        description: 'The type of footer to create.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Creates a Footer. The new footer is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a footer of the specified type already exists, a 400 bad request error is returned.',
  },
)

export const EndOfSegmentLocationSchema = t.Object(
  {
    segmentId: t.Optional(
      t.String({
        description:
          "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
      }),
    ),
  },
  {
    description:
      'Location at the end of a body, header, footer or footnote. The location is immediately before the last newline in the document segment.',
  },
)

export const CreateFootnoteRequestSchema = t.Object(
  {
    endOfSegmentLocation: t.Optional(EndOfSegmentLocationSchema),
    location: t.Optional(LocationSchema),
  },
  {
    description:
      'Creates a Footnote segment and inserts a new FootnoteReference to it at the given location. The new Footnote segment will contain a space followed by a newline character.',
  },
)

export const CreateHeaderRequestSchema = t.Object(
  {
    sectionBreakLocation: t.Optional(LocationSchema),
    type: t.Optional(
      t.UnionEnum(['HEADER_FOOTER_TYPE_UNSPECIFIED', 'DEFAULT'], {
        description: 'The type of header to create.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Creates a Header. The new header is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a header of the specified type already exists, a 400 bad request error is returned.',
  },
)

export const RangeSchema = t.Object(
  {
    endIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based end index of this range, exclusive, in UTF-16 code units. In all current uses, an end index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
      }),
    ),
    segmentId: t.Optional(
      t.String({
        description:
          "The ID of the header, footer, or footnote that this range is contained in. An empty segment ID signifies the document's body.",
      }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based start index of this range, in UTF-16 code units. In all current uses, a start index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
      }),
    ),
  },
  { description: 'Specifies a contiguous range of text.' },
)

export const CreateNamedRangeRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the NamedRange. Names do not need to be unique. Names must be at least 1 character and no more than 256 characters, measured in UTF-16 code units.',
      }),
    ),
    range: t.Optional(RangeSchema),
  },
  { description: 'Creates a NamedRange referencing the given range.' },
)

export const CreateParagraphBulletsRequestSchema = t.Object(
  {
    bulletPreset: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The kinds of bullet glyphs to be used.', default: undefined },
      ),
    ),
    range: t.Optional(RangeSchema),
  },
  {
    description:
      'Creates bullets for all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  },
)

export const DeleteContentRangeRequestSchema = t.Object(
  { range: t.Optional(RangeSchema) },
  { description: 'Deletes content from the document.' },
)

export const DeleteFooterRequestSchema = t.Object(
  {
    footerId: t.Optional(
      t.String({
        description:
          'The id of the footer to delete. If this footer is defined on DocumentStyle, the reference to this footer is removed, resulting in no footer of that type for the first section of the document. If this footer is defined on a SectionStyle, the reference to this footer is removed and the footer of that type is now continued from the previous section.',
      }),
    ),
  },
  { description: 'Deletes a Footer from the document.' },
)

export const DeleteHeaderRequestSchema = t.Object(
  {
    headerId: t.Optional(
      t.String({
        description:
          'The id of the header to delete. If this header is defined on DocumentStyle, the reference to this header is removed, resulting in no header of that type for the first section of the document. If this header is defined on a SectionStyle, the reference to this header is removed and the header of that type is now continued from the previous section.',
      }),
    ),
  },
  { description: 'Deletes a Header from the document.' },
)

export const DeleteNamedRangeRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the range(s) to delete. All named ranges with the given name will be deleted.',
      }),
    ),
    namedRangeId: t.Optional(t.String({ description: 'The ID of the named range to delete.' })),
  },
  { description: 'Deletes a NamedRange.' },
)

export const DeleteParagraphBulletsRequestSchema = t.Object(
  { range: t.Optional(RangeSchema) },
  {
    description:
      'Deletes bullets from all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  },
)

export const DeletePositionedObjectRequestSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The ID of the positioned object to delete.' })) },
  { description: 'Deletes a PositionedObject from the document.' },
)

export const TableCellLocationSchema = t.Object(
  {
    columnIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based column index. For example, the second column in the table has a column index of 1.',
      }),
    ),
    rowIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based row index. For example, the second row in the table has a row index of 1.',
      }),
    ),
    tableStartLocation: t.Optional(LocationSchema),
  },
  { description: 'Location of a single cell within a table.' },
)

export const DeleteTableColumnRequestSchema = t.Object(
  { tableCellLocation: t.Optional(TableCellLocationSchema) },
  { description: 'Deletes a column from a table.' },
)

export const DeleteTableRowRequestSchema = t.Object(
  { tableCellLocation: t.Optional(TableCellLocationSchema) },
  { description: 'Deletes a row from a table.' },
)

export const SizeSchema = t.Object(
  { height: t.Optional(DimensionSchema), width: t.Optional(DimensionSchema) },
  { description: 'A width and height.' },
)

export const InsertInlineImageRequestSchema = t.Object(
  {
    endOfSegmentLocation: t.Optional(EndOfSegmentLocationSchema),
    location: t.Optional(LocationSchema),
    objectSize: t.Optional(SizeSchema),
    uri: t.Optional(
      t.String({
        description:
          'The image URI. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URI must be publicly accessible and at most 2 kB in length. The URI itself is saved with the image, and exposed via the ImageProperties.content_uri field.',
      }),
    ),
  },
  { description: 'Inserts an InlineObject containing an image at the given location.' },
)

export const InsertPageBreakRequestSchema = t.Object(
  {
    endOfSegmentLocation: t.Optional(EndOfSegmentLocationSchema),
    location: t.Optional(LocationSchema),
  },
  { description: 'Inserts a page break followed by a newline at the specified location.' },
)

export const InsertSectionBreakRequestSchema = t.Object(
  {
    endOfSegmentLocation: t.Optional(EndOfSegmentLocationSchema),
    location: t.Optional(LocationSchema),
    sectionType: t.Optional(
      t.UnionEnum(['SECTION_TYPE_UNSPECIFIED', 'CONTINUOUS', 'NEXT_PAGE'], {
        description: 'The type of section to insert.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Inserts a section break at the given location. A newline character will be inserted before the section break.',
  },
)

export const InsertTableRequestSchema = t.Object(
  {
    columns: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of columns in the table.',
      }),
    ),
    endOfSegmentLocation: t.Optional(EndOfSegmentLocationSchema),
    location: t.Optional(LocationSchema),
    rows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of rows in the table.',
      }),
    ),
  },
  {
    description:
      'Inserts a table at the specified location. A newline character will be inserted before the inserted table.',
  },
)

export const InsertTableColumnRequestSchema = t.Object(
  {
    insertRight: t.Optional(
      t.Boolean({
        description:
          'Whether to insert new column to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
      }),
    ),
    tableCellLocation: t.Optional(TableCellLocationSchema),
  },
  { description: 'Inserts an empty column into a table.' },
)

export const InsertTableRowRequestSchema = t.Object(
  {
    insertBelow: t.Optional(
      t.Boolean({
        description:
          'Whether to insert new row below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
      }),
    ),
    tableCellLocation: t.Optional(TableCellLocationSchema),
  },
  { description: 'Inserts an empty row into a table.' },
)

export const InsertTextRequestSchema = t.Object(
  {
    endOfSegmentLocation: t.Optional(EndOfSegmentLocationSchema),
    location: t.Optional(LocationSchema),
    text: t.Optional(
      t.String({
        description:
          'The text to be inserted. Inserting a newline character will implicitly create a new Paragraph at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text style for the inserted text will match the text immediately before the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
      }),
    ),
  },
  { description: 'Inserts text at the specified location.' },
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
    rowSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The row span of the table range.',
      }),
    ),
    tableCellLocation: t.Optional(TableCellLocationSchema),
  },
  {
    description:
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with table cell location = (table_start_location, row = 0, column = 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  },
)

export const MergeTableCellsRequestSchema = t.Object(
  { tableRange: t.Optional(TableRangeSchema) },
  { description: 'Merges cells in a Table.' },
)

export const PinTableHeaderRowsRequestSchema = t.Object(
  {
    pinnedHeaderRowsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of table rows to pin, where 0 implies that all rows are unpinned.',
      }),
    ),
    tableStartLocation: t.Optional(LocationSchema),
  },
  { description: 'Updates the number of pinned table header rows in a table.' },
)

export const SubstringMatchCriteriaSchema = t.Object(
  {
    matchCase: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The text to search for in the document.' })),
  },
  { description: 'A criteria that matches a specific string of text in the document.' },
)

export const ReplaceAllTextRequestSchema = t.Object(
  {
    containsText: t.Optional(SubstringMatchCriteriaSchema),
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
      t.UnionEnum(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_CROP'], {
        description: 'The replacement method.',
        default: undefined,
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          "The URI of the new image. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URI can't surpass 2 KB in length. The URI is saved with the image, and exposed through the ImageProperties.source_uri field.",
      }),
    ),
  },
  {
    description:
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image in order to mirror the behavior of the Docs editor.',
  },
)

export const ReplaceNamedRangeContentRequestSchema = t.Object(
  {
    namedRangeId: t.Optional(
      t.String({
        description:
          'The ID of the named range whose content will be replaced. If there is no named range with the given ID a 400 bad request error is returned.',
      }),
    ),
    namedRangeName: t.Optional(
      t.String({
        description:
          'The name of the NamedRanges whose content will be replaced. If there are multiple named ranges with the given name, then the content of each one will be replaced. If there are no named ranges with the given name, then the request will be a no-op.',
      }),
    ),
    text: t.Optional(
      t.String({
        description: 'Replaces the content of the specified named range(s) with the given text.',
      }),
    ),
  },
  {
    description:
      'Replaces the contents of the specified NamedRange or NamedRanges with the given replacement content. Note that an individual NamedRange may consist of multiple discontinuous ranges. In this case, only the content in the first range will be replaced. The other ranges and their content will be deleted. In cases where replacing or deleting any ranges would result in an invalid document structure, a 400 bad request error is returned.',
  },
)

export const UnmergeTableCellsRequestSchema = t.Object(
  { tableRange: t.Optional(TableRangeSchema) },
  { description: 'Unmerges cells in a Table.' },
)

export const DocumentStyleSchema = t.Object(
  {
    background: t.Optional(BackgroundSchema),
    defaultFooterId: t.Optional(
      t.String({
        description:
          "The ID of the default footer. If not set, there's no default footer. This property is read-only.",
      }),
    ),
    defaultHeaderId: t.Optional(
      t.String({
        description:
          "The ID of the default header. If not set, there's no default header. This property is read-only.",
      }),
    ),
    evenPageFooterId: t.Optional(
      t.String({
        description:
          "The ID of the footer used only for even pages. The value of use_even_page_header_footer determines whether to use the default_footer_id or this value for the footer on even pages. If not set, there's no even page footer. This property is read-only.",
      }),
    ),
    evenPageHeaderId: t.Optional(
      t.String({
        description:
          "The ID of the header used only for even pages. The value of use_even_page_header_footer determines whether to use the default_header_id or this value for the header on even pages. If not set, there's no even page header. This property is read-only.",
      }),
    ),
    firstPageFooterId: t.Optional(
      t.String({
        description:
          "The ID of the footer used only for the first page. If not set then a unique footer for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_footer_id or this value for the footer on the first page. If not set, there's no first page footer. This property is read-only.",
      }),
    ),
    firstPageHeaderId: t.Optional(
      t.String({
        description:
          "The ID of the header used only for the first page. If not set then a unique header for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_header_id or this value for the header on the first page. If not set, there's no first page header. This property is read-only.",
      }),
    ),
    flipPageOrientation: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether to flip the dimensions of the page_size, which allows changing the page orientation between portrait and landscape.',
      }),
    ),
    marginBottom: t.Optional(DimensionSchema),
    marginFooter: t.Optional(DimensionSchema),
    marginHeader: t.Optional(DimensionSchema),
    marginLeft: t.Optional(DimensionSchema),
    marginRight: t.Optional(DimensionSchema),
    marginTop: t.Optional(DimensionSchema),
    pageNumberStart: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The page number from which to start counting the number of pages.',
      }),
    ),
    pageSize: t.Optional(SizeSchema),
    useCustomHeaderFooterMargins: t.Optional(
      t.Boolean({
        description:
          'Indicates whether DocumentStyle margin_header, SectionStyle margin_header and DocumentStyle margin_footer, SectionStyle margin_footer are respected. When false, the default values in the Docs editor for header and footer margin are used. This property is read-only.',
      }),
    ),
    useEvenPageHeaderFooter: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to use the even page header / footer IDs for the even pages.',
      }),
    ),
    useFirstPageHeaderFooter: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to use the first page header / footer IDs for the first page.',
      }),
    ),
  },
  { description: 'The style of the document.' },
)

export const UpdateDocumentStyleRequestSchema = t.Object(
  {
    documentStyle: t.Optional(DocumentStyleSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `document_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the background, set `fields` to `"background"`.',
      }),
    ),
  },
  { description: 'Updates the DocumentStyle.' },
)

export const ParagraphBorderSchema = t.Object(
  {
    color: t.Optional(OptionalColorSchema),
    dashStyle: t.Optional(
      t.UnionEnum(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH'], {
        description: 'The dash style of the border.',
        default: undefined,
      }),
    ),
    padding: t.Optional(DimensionSchema),
    width: t.Optional(DimensionSchema),
  },
  { description: 'A border around a paragraph.' },
)

export const ShadingSchema = t.Object(
  { backgroundColor: t.Optional(OptionalColorSchema) },
  { description: 'The shading of a paragraph.' },
)

export const TabStopSchema = t.Object(
  {
    alignment: t.Optional(
      t.UnionEnum(['TAB_STOP_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
        description: 'The alignment of this tab stop. If unset, the value defaults to START.',
        default: undefined,
      }),
    ),
    offset: t.Optional(DimensionSchema),
  },
  { description: 'A tab stop within a paragraph.' },
)

export const ParagraphStyleSchema = t.Object(
  {
    alignment: t.Optional(
      t.UnionEnum(['ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END', 'JUSTIFIED'], {
        description: 'The text alignment for this paragraph.',
        default: undefined,
      }),
    ),
    avoidWidowAndOrphan: t.Optional(
      t.Boolean({
        description:
          'Whether to avoid widows and orphans for the paragraph. If unset, the value is inherited from the parent.',
      }),
    ),
    borderBetween: t.Optional(ParagraphBorderSchema),
    borderBottom: t.Optional(ParagraphBorderSchema),
    borderLeft: t.Optional(ParagraphBorderSchema),
    borderRight: t.Optional(ParagraphBorderSchema),
    borderTop: t.Optional(ParagraphBorderSchema),
    direction: t.Optional(
      t.UnionEnum(['CONTENT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT'], {
        description:
          'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since paragraph direction is not inherited.',
        default: undefined,
      }),
    ),
    headingId: t.Optional(
      t.String({
        description:
          'The heading ID of the paragraph. If empty, then this paragraph is not a heading. This property is read-only.',
      }),
    ),
    indentEnd: t.Optional(DimensionSchema),
    indentFirstLine: t.Optional(DimensionSchema),
    indentStart: t.Optional(DimensionSchema),
    keepLinesTogether: t.Optional(
      t.Boolean({
        description:
          'Whether all lines of the paragraph should be laid out on the same page or column if possible. If unset, the value is inherited from the parent.',
      }),
    ),
    keepWithNext: t.Optional(
      t.Boolean({
        description:
          'Whether at least a part of this paragraph should be laid out on the same page or column as the next paragraph if possible. If unset, the value is inherited from the parent.',
      }),
    ),
    lineSpacing: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
      }),
    ),
    namedStyleType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The named style type of the paragraph. Since updating the named style type affects other properties within ParagraphStyle, the named style type is applied before the other properties are updated.',
          default: undefined,
        },
      ),
    ),
    pageBreakBefore: t.Optional(
      t.Boolean({
        description:
          'Whether the current paragraph should always start at the beginning of a page. If unset, the value is inherited from the parent. Attempting to update page_break_before for paragraphs in unsupported regions, including Table, Header, Footer and Footnote, can result in an invalid document state that returns a 400 bad request error.',
      }),
    ),
    shading: t.Optional(ShadingSchema),
    spaceAbove: t.Optional(DimensionSchema),
    spaceBelow: t.Optional(DimensionSchema),
    spacingMode: t.Optional(
      t.UnionEnum(['SPACING_MODE_UNSPECIFIED', 'NEVER_COLLAPSE', 'COLLAPSE_LISTS'], {
        description: 'The spacing mode for the paragraph.',
        default: undefined,
      }),
    ),
    tabStops: t.Optional(
      t.Array(TabStopSchema, {
        description:
          'A list of the tab stops for this paragraph. The list of tab stops is not inherited. This property is read-only.',
      }),
    ),
  },
  {
    description:
      "Styles that apply to a whole paragraph. Inherited paragraph styles are represented as unset fields in this message. A paragraph style's parent depends on where the paragraph style is defined: * The ParagraphStyle on a Paragraph inherits from the paragraph's corresponding named style type. * The ParagraphStyle on a named style inherits from the normal text named style. * The ParagraphStyle of the normal text named style inherits from the default paragraph style in the Docs editor. * The ParagraphStyle on a Paragraph element that's contained in a table may inherit its paragraph style from the table style. If the paragraph style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  },
)

export const UpdateParagraphStyleRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `paragraph_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph style\'s alignment property, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    paragraphStyle: t.Optional(ParagraphStyleSchema),
    range: t.Optional(RangeSchema),
  },
  { description: 'Update the styling of all paragraphs that overlap with the given range.' },
)

export const SectionColumnPropertiesSchema = t.Object(
  { paddingEnd: t.Optional(DimensionSchema), width: t.Optional(DimensionSchema) },
  { description: "Properties that apply to a section's column." },
)

export const SectionStyleSchema = t.Object(
  {
    columnProperties: t.Optional(
      t.Array(SectionColumnPropertiesSchema, {
        description:
          "The section's columns properties. If empty, the section contains one column with the default properties in the Docs editor. A section can be updated to have no more than 3 columns. When updating this property, setting a concrete value is required. Unsetting this property will result in a 400 bad request error.",
      }),
    ),
    columnSeparatorStyle: t.Optional(
      t.UnionEnum(['COLUMN_SEPARATOR_STYLE_UNSPECIFIED', 'NONE', 'BETWEEN_EACH_COLUMN'], {
        description:
          "The style of column separators. This style can be set even when there's one column in the section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
        default: undefined,
      }),
    ),
    contentDirection: t.Optional(
      t.UnionEnum(['CONTENT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT'], {
        description:
          'The content direction of this section. If unset, the value defaults to LEFT_TO_RIGHT. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
        default: undefined,
      }),
    ),
    defaultFooterId: t.Optional(
      t.String({
        description:
          "The ID of the default footer. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_footer_id. This property is read-only.",
      }),
    ),
    defaultHeaderId: t.Optional(
      t.String({
        description:
          "The ID of the default header. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_header_id. This property is read-only.",
      }),
    ),
    evenPageFooterId: t.Optional(
      t.String({
        description:
          "The ID of the footer used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the footers on even pages in the section. If it is false, the footers on even pages use the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_footer_id. This property is read-only.",
      }),
    ),
    evenPageHeaderId: t.Optional(
      t.String({
        description:
          "The ID of the header used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the headers on even pages in the section. If it is false, the headers on even pages use the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_header_id. This property is read-only.",
      }),
    ),
    firstPageFooterId: t.Optional(
      t.String({
        description:
          "The ID of the footer used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the footer on the first page of the section. If it's false, the footer on the first page of the section uses the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_footer_id. This property is read-only.",
      }),
    ),
    firstPageHeaderId: t.Optional(
      t.String({
        description:
          "The ID of the header used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the header on the first page of the section. If it's false, the header on the first page of the section uses the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_header_id. This property is read-only.",
      }),
    ),
    flipPageOrientation: t.Optional(
      t.Boolean({
        description:
          "Optional. Indicates whether to flip the dimensions of DocumentStyle's page_size for this section, which allows changing the page orientation between portrait and landscape. If unset, the value inherits from DocumentStyle's flip_page_orientation. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      }),
    ),
    marginBottom: t.Optional(DimensionSchema),
    marginFooter: t.Optional(DimensionSchema),
    marginHeader: t.Optional(DimensionSchema),
    marginLeft: t.Optional(DimensionSchema),
    marginRight: t.Optional(DimensionSchema),
    marginTop: t.Optional(DimensionSchema),
    pageNumberStart: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The page number from which to start counting the number of pages for this section. If unset, page numbering continues from the previous section. If the value is unset in the first SectionBreak, refer to DocumentStyle's page_number_start. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      }),
    ),
    sectionType: t.Optional(
      t.UnionEnum(['SECTION_TYPE_UNSPECIFIED', 'CONTINUOUS', 'NEXT_PAGE'], {
        description: 'Output only. The type of section.',
        default: undefined,
      }),
    ),
    useFirstPageHeaderFooter: t.Optional(
      t.Boolean({
        description:
          "Indicates whether to use the first page header / footer IDs for the first page of the section. If unset, it inherits from DocumentStyle's use_first_page_header_footer for the first section. If the value is unset for subsequent sectors, it should be interpreted as false. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      }),
    ),
  },
  { description: 'The styling that applies to a section.' },
)

export const UpdateSectionStyleRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `section_style` is implied and must not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the left margin, set `fields` to `"margin_left"`.',
      }),
    ),
    range: t.Optional(RangeSchema),
    sectionStyle: t.Optional(SectionStyleSchema),
  },
  { description: 'Updates the SectionStyle.' },
)

export const TableCellBorderSchema = t.Object(
  {
    color: t.Optional(OptionalColorSchema),
    dashStyle: t.Optional(
      t.UnionEnum(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH'], {
        description: 'The dash style of the border.',
        default: undefined,
      }),
    ),
    width: t.Optional(DimensionSchema),
  },
  {
    description:
      'A border around a table cell. Table cell borders cannot be transparent. To hide a table cell border, make its width 0.',
  },
)

export const TableCellStyleSchema = t.Object(
  {
    backgroundColor: t.Optional(OptionalColorSchema),
    borderBottom: t.Optional(TableCellBorderSchema),
    borderLeft: t.Optional(TableCellBorderSchema),
    borderRight: t.Optional(TableCellBorderSchema),
    borderTop: t.Optional(TableCellBorderSchema),
    columnSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The column span of the cell. This property is read-only.',
      }),
    ),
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
            'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Docs editor.',
          default: undefined,
        },
      ),
    ),
    paddingBottom: t.Optional(DimensionSchema),
    paddingLeft: t.Optional(DimensionSchema),
    paddingRight: t.Optional(DimensionSchema),
    paddingTop: t.Optional(DimensionSchema),
    rowSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The row span of the cell. This property is read-only.',
      }),
    ),
  },
  {
    description:
      "The style of a TableCell. Inherited table cell styles are represented as unset fields in this message. A table cell style can inherit from the table's style.",
  },
)

export const UpdateTableCellStyleRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableCellStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background color, set `fields` to `"backgroundColor"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    tableCellStyle: t.Optional(TableCellStyleSchema),
    tableRange: t.Optional(TableRangeSchema),
    tableStartLocation: t.Optional(LocationSchema),
  },
  { description: 'Updates the style of a range of table cells.' },
)

export const TableColumnPropertiesSchema = t.Object(
  {
    width: t.Optional(DimensionSchema),
    widthType: t.Optional(
      t.UnionEnum(['WIDTH_TYPE_UNSPECIFIED', 'EVENLY_DISTRIBUTED', 'FIXED_WIDTH'], {
        description: 'The width type of the column.',
        default: undefined,
      }),
    ),
  },
  { description: 'The properties of a column in a table.' },
)

export const UpdateTableColumnPropertiesRequestSchema = t.Object(
  {
    columnIndices: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The list of zero-based column indices whose property should be updated. If no indices are specified, all columns will be updated.',
      }),
    ),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"width"`.',
      }),
    ),
    tableColumnProperties: t.Optional(TableColumnPropertiesSchema),
    tableStartLocation: t.Optional(LocationSchema),
  },
  { description: 'Updates the TableColumnProperties of columns in a table.' },
)

export const TableRowStyleSchema = t.Object(
  {
    minRowHeight: t.Optional(DimensionSchema),
    preventOverflow: t.Optional(
      t.Boolean({
        description: 'Whether the row cannot overflow across page or column boundaries.',
      }),
    ),
    tableHeader: t.Optional(t.Boolean({ description: 'Whether the row is a table header.' })),
  },
  { description: 'Styles that apply to a table row.' },
)

export const UpdateTableRowStyleRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableRowStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`.',
      }),
    ),
    rowIndices: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The list of zero-based row indices whose style should be updated. If no indices are specified, all rows will be updated.',
      }),
    ),
    tableRowStyle: t.Optional(TableRowStyleSchema),
    tableStartLocation: t.Optional(LocationSchema),
  },
  { description: 'Updates the TableRowStyle of rows in a table.' },
)

export const UpdateTextStyleRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `text_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    range: t.Optional(RangeSchema),
    textStyle: t.Optional(TextStyleSchema),
  },
  { description: 'Update the styling of text.' },
)

export const RequestSchema = t.Object(
  {
    createFooter: t.Optional(CreateFooterRequestSchema),
    createFootnote: t.Optional(CreateFootnoteRequestSchema),
    createHeader: t.Optional(CreateHeaderRequestSchema),
    createNamedRange: t.Optional(CreateNamedRangeRequestSchema),
    createParagraphBullets: t.Optional(CreateParagraphBulletsRequestSchema),
    deleteContentRange: t.Optional(DeleteContentRangeRequestSchema),
    deleteFooter: t.Optional(DeleteFooterRequestSchema),
    deleteHeader: t.Optional(DeleteHeaderRequestSchema),
    deleteNamedRange: t.Optional(DeleteNamedRangeRequestSchema),
    deleteParagraphBullets: t.Optional(DeleteParagraphBulletsRequestSchema),
    deletePositionedObject: t.Optional(DeletePositionedObjectRequestSchema),
    deleteTableColumn: t.Optional(DeleteTableColumnRequestSchema),
    deleteTableRow: t.Optional(DeleteTableRowRequestSchema),
    insertInlineImage: t.Optional(InsertInlineImageRequestSchema),
    insertPageBreak: t.Optional(InsertPageBreakRequestSchema),
    insertSectionBreak: t.Optional(InsertSectionBreakRequestSchema),
    insertTable: t.Optional(InsertTableRequestSchema),
    insertTableColumn: t.Optional(InsertTableColumnRequestSchema),
    insertTableRow: t.Optional(InsertTableRowRequestSchema),
    insertText: t.Optional(InsertTextRequestSchema),
    mergeTableCells: t.Optional(MergeTableCellsRequestSchema),
    pinTableHeaderRows: t.Optional(PinTableHeaderRowsRequestSchema),
    replaceAllText: t.Optional(ReplaceAllTextRequestSchema),
    replaceImage: t.Optional(ReplaceImageRequestSchema),
    replaceNamedRangeContent: t.Optional(ReplaceNamedRangeContentRequestSchema),
    unmergeTableCells: t.Optional(UnmergeTableCellsRequestSchema),
    updateDocumentStyle: t.Optional(UpdateDocumentStyleRequestSchema),
    updateParagraphStyle: t.Optional(UpdateParagraphStyleRequestSchema),
    updateSectionStyle: t.Optional(UpdateSectionStyleRequestSchema),
    updateTableCellStyle: t.Optional(UpdateTableCellStyleRequestSchema),
    updateTableColumnProperties: t.Optional(UpdateTableColumnPropertiesRequestSchema),
    updateTableRowStyle: t.Optional(UpdateTableRowStyleRequestSchema),
    updateTextStyle: t.Optional(UpdateTextStyleRequestSchema),
  },
  { description: 'A single update to apply to a document.' },
)

export const WriteControlSchema = t.Object(
  {
    requiredRevisionId: t.Optional(
      t.String({
        description:
          'The optional revision ID of the document the write request is applied to. If this is not the latest revision of the document, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.',
      }),
    ),
    targetRevisionId: t.Optional(
      t.String({
        description:
          "The optional target revision ID of the document the write request is applied to. If collaborator changes have occurred after the document was read using the API, the changes produced by this write request are applied against the collaborator changes. This results in a new revision of the document that incorporates both the collaborator changes and the changes in the request, with the Docs server resolving conflicting changes. When using target revision ID, the API client can be thought of as another collaborator of the document. The target revision ID can only be used to write to recent versions of a document. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 bad request error. The request should be tried again after retrieving the latest version of the document. Usually a revision ID remains valid for use as a target revision for several minutes after it's read, but for frequently edited documents this window might be shorter.",
      }),
    ),
  },
  { description: 'Provides control over how write requests are executed.' },
)

export const BatchUpdateDocumentRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(RequestSchema, { description: 'A list of updates to apply to the document.' }),
    ),
    writeControl: t.Optional(WriteControlSchema),
  },
  { description: 'Request message for BatchUpdateDocument.' },
)

export const CreateFooterResponseSchema = t.Object(
  { footerId: t.Optional(t.String({ description: 'The ID of the created footer.' })) },
  { description: 'The result of creating a footer.' },
)

export const CreateFootnoteResponseSchema = t.Object(
  { footnoteId: t.Optional(t.String({ description: 'The ID of the created footnote.' })) },
  { description: 'The result of creating a footnote.' },
)

export const CreateHeaderResponseSchema = t.Object(
  { headerId: t.Optional(t.String({ description: 'The ID of the created header.' })) },
  { description: 'The result of creating a header.' },
)

export const CreateNamedRangeResponseSchema = t.Object(
  { namedRangeId: t.Optional(t.String({ description: 'The ID of the created named range.' })) },
  { description: 'The result of creating a named range.' },
)

export const InsertInlineImageResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The ID of the created InlineObject.' })) },
  { description: 'The result of inserting an inline image.' },
)

export const InsertInlineSheetsChartResponseSchema = t.Object(
  { objectId: t.Optional(t.String({ description: 'The object ID of the inserted chart.' })) },
  { description: 'The result of inserting an embedded Google Sheets chart.' },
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
    createFooter: t.Optional(CreateFooterResponseSchema),
    createFootnote: t.Optional(CreateFootnoteResponseSchema),
    createHeader: t.Optional(CreateHeaderResponseSchema),
    createNamedRange: t.Optional(CreateNamedRangeResponseSchema),
    insertInlineImage: t.Optional(InsertInlineImageResponseSchema),
    insertInlineSheetsChart: t.Optional(InsertInlineSheetsChartResponseSchema),
    replaceAllText: t.Optional(ReplaceAllTextResponseSchema),
  },
  { description: 'A single response from an update.' },
)

export const BatchUpdateDocumentResponseSchema = t.Object(
  {
    documentId: t.Optional(
      t.String({ description: 'The ID of the document to which the updates were applied to.' }),
    ),
    replies: t.Optional(
      t.Array(ResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
      }),
    ),
    writeControl: t.Optional(WriteControlSchema),
  },
  { description: 'Response message from a BatchUpdateDocument request.' },
)

export const BulletSchema = t.Object(
  {
    listId: t.Optional(t.String({ description: 'The ID of the list this paragraph belongs to.' })),
    nestingLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The nesting level of this paragraph in the list.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  { description: 'Describes the bullet of a paragraph.' },
)

export const ColumnBreakSchema = t.Object(
  {
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The suggested insertion IDs. A ColumnBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description:
          'The suggested text style changes to this ColumnBreak, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  {
    description:
      'A ParagraphElement representing a column break. A column break makes the subsequent text start at the top of the next column.',
  },
)

export const EquationSchema = t.Object(
  {
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The suggested insertion IDs. An Equation may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
  },
  { description: 'A ParagraphElement representing an equation.' },
)

export const FootnoteReferenceSchema = t.Object(
  {
    footnoteId: t.Optional(
      t.String({
        description: 'The ID of the footnote that contains the content of this footnote reference.',
      }),
    ),
    footnoteNumber: t.Optional(t.String({ description: 'The rendered number of this footnote.' })),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The suggested insertion IDs. A FootnoteReference may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description:
          'The suggested text style changes to this FootnoteReference, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  {
    description:
      'A ParagraphElement representing a footnote reference. A footnote reference is the inline content rendered with a number and is used to identify the footnote.',
  },
)

export const HorizontalRuleSchema = t.Object(
  {
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested insertion IDs. A HorizontalRule may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description:
          'The suggested text style changes to this HorizontalRule, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  { description: 'A ParagraphElement representing a horizontal line.' },
)

export const InlineObjectElementSchema = t.Object(
  {
    inlineObjectId: t.Optional(
      t.String({ description: 'The ID of the InlineObject this element contains.' }),
    ),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The suggested insertion IDs. An InlineObjectElement may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description:
          'The suggested text style changes to this InlineObject, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  { description: 'A ParagraphElement that contains an InlineObject.' },
)

export const PageBreakSchema = t.Object(
  {
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The suggested insertion IDs. A PageBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this PageBreak, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  {
    description:
      'A ParagraphElement representing a page break. A page break makes the subsequent text start at the top of the next page.',
  },
)

export const PersonPropertiesSchema = t.Object(
  {
    email: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The email address linked to this Person. This field is always present.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The name of the person if it's displayed in the link text instead of the person's email address.",
        readOnly: true,
      }),
    ),
  },
  { description: 'Properties specific to a linked Person.' },
)

export const PersonSchema = t.Object(
  {
    personId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The unique ID of this link.', readOnly: true }),
    ),
    personProperties: t.ReadonlyOptional(PersonPropertiesSchema),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "IDs for suggestions that remove this person link from the document. A Person might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "IDs for suggestions that insert this person link into the document. A Person might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this Person, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  {
    description:
      "A person or email address mentioned in a document. These mentions behave as a single, immutable element containing the person's name or email address.",
  },
)

export const RichLinkPropertiesSchema = t.Object(
  {
    mimeType: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The [MIME type](https://developers.google.com/drive/api/v3/mime-types) of the RichLink, if there's one (for example, when it's a file in Drive).",
        readOnly: true,
      }),
    ),
    title: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The title of the RichLink as displayed in the link. This title matches the title of the linked resource at the time of the insertion or last update of the link. This field is always present.',
        readOnly: true,
      }),
    ),
    uri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The URI to the RichLink. This is always present.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Properties specific to a RichLink.' },
)

export const RichLinkSchema = t.Object(
  {
    richLinkId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of this link.', readOnly: true }),
    ),
    richLinkProperties: t.ReadonlyOptional(RichLinkPropertiesSchema),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "IDs for suggestions that remove this link from the document. A RichLink might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "IDs for suggestions that insert this link into the document. A RichLink might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this RichLink, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  {
    description:
      'A link to a Google resource (such as a file in Drive, a YouTube video, or a Calendar event).',
  },
)

export const TextRunSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        description:
          'The text of this run. Any non-text elements in the run are replaced with the Unicode character U+E907.',
      }),
    ),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The suggested insertion IDs. A TextRun may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this run, keyed by suggestion ID.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  {
    description: 'A ParagraphElement that represents a run of text that all has the same styling.',
  },
)

export const ParagraphElementSchema = t.Object(
  {
    autoText: t.Optional(AutoTextSchema),
    columnBreak: t.Optional(ColumnBreakSchema),
    endIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-base end index of this paragraph element, exclusive, in UTF-16 code units.',
      }),
    ),
    equation: t.Optional(EquationSchema),
    footnoteReference: t.Optional(FootnoteReferenceSchema),
    horizontalRule: t.Optional(HorizontalRuleSchema),
    inlineObjectElement: t.Optional(InlineObjectElementSchema),
    pageBreak: t.Optional(PageBreakSchema),
    person: t.Optional(PersonSchema),
    richLink: t.Optional(RichLinkSchema),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based start index of this paragraph element, in UTF-16 code units.',
      }),
    ),
    textRun: t.Optional(TextRunSchema),
  },
  { description: 'A ParagraphElement describes content within a Paragraph.' },
)

export const BulletSuggestionStateSchema = t.Object(
  {
    listIdSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to the list_id.' }),
    ),
    nestingLevelSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to the nesting_level.' }),
    ),
    textStyleSuggestionState: t.Optional(TextStyleSuggestionStateSchema),
  },
  {
    description:
      "A mask that indicates which of the fields on the base Bullet have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedBulletSchema = t.Object(
  {
    bullet: t.Optional(BulletSchema),
    bulletSuggestionState: t.Optional(BulletSuggestionStateSchema),
  },
  { description: 'A suggested change to a Bullet.' },
)

export const ShadingSuggestionStateSchema = t.Object(
  {
    backgroundColorSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to the Shading.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base Shading have been changed in this suggested change. For any field set to true, there's a new suggested value.",
  },
)

export const ParagraphStyleSuggestionStateSchema = t.Object(
  {
    alignmentSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to alignment.' }),
    ),
    avoidWidowAndOrphanSuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to avoid_widow_and_orphan.',
      }),
    ),
    borderBetweenSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_between.' }),
    ),
    borderBottomSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_bottom.' }),
    ),
    borderLeftSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_left.' }),
    ),
    borderRightSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_right.' }),
    ),
    borderTopSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_top.' }),
    ),
    directionSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to direction.' }),
    ),
    headingIdSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to heading_id.' }),
    ),
    indentEndSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to indent_end.' }),
    ),
    indentFirstLineSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to indent_first_line.' }),
    ),
    indentStartSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to indent_start.' }),
    ),
    keepLinesTogetherSuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to keep_lines_together.',
      }),
    ),
    keepWithNextSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to keep_with_next.' }),
    ),
    lineSpacingSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to line_spacing.' }),
    ),
    namedStyleTypeSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to named_style_type.' }),
    ),
    pageBreakBeforeSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to page_break_before.' }),
    ),
    shadingSuggestionState: t.Optional(ShadingSuggestionStateSchema),
    spaceAboveSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to space_above.' }),
    ),
    spaceBelowSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to space_below.' }),
    ),
    spacingModeSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to spacing_mode.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedParagraphStyleSchema = t.Object(
  {
    paragraphStyle: t.Optional(ParagraphStyleSchema),
    paragraphStyleSuggestionState: t.Optional(ParagraphStyleSuggestionStateSchema),
  },
  { description: 'A suggested change to a ParagraphStyle.' },
)

export const ObjectReferencesSchema = t.Object(
  { objectIds: t.Optional(t.Array(t.String(), { description: 'The object IDs.' })) },
  { description: 'A collection of object IDs.' },
)

export const ParagraphSchema = t.Object(
  {
    bullet: t.Optional(BulletSchema),
    elements: t.Optional(
      t.Array(ParagraphElementSchema, {
        description: 'The content of the paragraph, broken down into its component parts.',
      }),
    ),
    paragraphStyle: t.Optional(ParagraphStyleSchema),
    positionedObjectIds: t.Optional(
      t.Array(t.String(), {
        description: 'The IDs of the positioned objects tethered to this paragraph.',
      }),
    ),
    suggestedBulletChanges: t.Optional(
      t.Record(t.String(), SuggestedBulletSchema, {
        description: "The suggested changes to this paragraph's bullet.",
      }),
    ),
    suggestedParagraphStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedParagraphStyleSchema, {
        description:
          'The suggested paragraph style changes to this paragraph, keyed by suggestion ID.',
      }),
    ),
    suggestedPositionedObjectIds: t.Optional(
      t.Record(t.String(), ObjectReferencesSchema, {
        description:
          'The IDs of the positioned objects suggested to be attached to this paragraph, keyed by suggestion ID.',
      }),
    ),
  },
  {
    description:
      "A StructuralElement representing a paragraph. A paragraph is a range of content that's terminated with a newline character.",
  },
)

export const SectionBreakSchema = t.Object(
  {
    sectionStyle: t.Optional(SectionStyleSchema),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The suggested insertion IDs. A SectionBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
  },
  {
    description:
      'A StructuralElement representing a section break. A section is a range of content that has the same SectionStyle. A section break represents the start of a new section, and the section style applies to the section after the section break. The document body always begins with a section break.',
  },
)

export const TableRowStyleSuggestionStateSchema = t.Object(
  {
    minRowHeightSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to min_row_height.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedTableRowStyleSchema = t.Object(
  {
    tableRowStyle: t.Optional(TableRowStyleSchema),
    tableRowStyleSuggestionState: t.Optional(TableRowStyleSuggestionStateSchema),
  },
  { description: 'A suggested change to a TableRowStyle.' },
)

export const TableCellStyleSuggestionStateSchema = t.Object(
  {
    backgroundColorSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to background_color.' }),
    ),
    borderBottomSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_bottom.' }),
    ),
    borderLeftSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_left.' }),
    ),
    borderRightSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_right.' }),
    ),
    borderTopSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to border_top.' }),
    ),
    columnSpanSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to column_span.' }),
    ),
    contentAlignmentSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to content_alignment.' }),
    ),
    paddingBottomSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to padding_bottom.' }),
    ),
    paddingLeftSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to padding_left.' }),
    ),
    paddingRightSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to padding_right.' }),
    ),
    paddingTopSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to padding_top.' }),
    ),
    rowSpanSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to row_span.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedTableCellStyleSchema = t.Object(
  {
    tableCellStyle: t.Optional(TableCellStyleSchema),
    tableCellStyleSuggestionState: t.Optional(TableCellStyleSuggestionStateSchema),
  },
  { description: 'A suggested change to a TableCellStyle.' },
)

export const TableStyleSchema = t.Object(
  {
    tableColumnProperties: t.Optional(
      t.Array(TableColumnPropertiesSchema, {
        description:
          "The properties of each column. Note that in Docs, tables contain rows and rows contain cells, similar to HTML. So the properties for a row can be found on the row's table_row_style.",
      }),
    ),
  },
  { description: 'Styles that apply to a table.' },
)

const TableOfContentsModule = t.Module({
  TableOfContents: t.Object(
    {
      content: t.Optional(
        t.Array(t.Ref('StructuralElement'), {
          description: 'The content of the table of contents.',
        }),
      ),
      suggestedDeletionIds: t.Optional(
        t.Array(t.String(), {
          description:
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
        }),
      ),
      suggestedInsertionIds: t.Optional(
        t.Array(t.String(), {
          description:
            'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
        }),
      ),
    },
    { description: 'A StructuralElement representing a table of contents.' },
  ),
  TableCell: t.Object(
    {
      content: t.Optional(
        t.Array(t.Ref('StructuralElement'), { description: 'The content of the cell.' }),
      ),
      endIndex: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
        }),
      ),
      startIndex: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The zero-based start index of this cell, in UTF-16 code units.',
        }),
      ),
      suggestedDeletionIds: t.Optional(
        t.Array(t.String(), {
          description:
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
        }),
      ),
      suggestedInsertionIds: t.Optional(
        t.Array(t.String(), {
          description:
            "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
        }),
      ),
      suggestedTableCellStyleChanges: t.Optional(
        t.Record(t.String(), SuggestedTableCellStyleSchema, {
          description: 'The suggested changes to the table cell style, keyed by suggestion ID.',
        }),
      ),
      tableCellStyle: t.Optional(TableCellStyleSchema),
    },
    { description: 'The contents and style of a cell in a Table.' },
  ),
  TableRow: t.Object(
    {
      endIndex: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The zero-based end index of this row, exclusive, in UTF-16 code units.',
        }),
      ),
      startIndex: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The zero-based start index of this row, in UTF-16 code units.',
        }),
      ),
      suggestedDeletionIds: t.Optional(
        t.Array(t.String(), {
          description:
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
        }),
      ),
      suggestedInsertionIds: t.Optional(
        t.Array(t.String(), {
          description:
            "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
        }),
      ),
      suggestedTableRowStyleChanges: t.Optional(
        t.Record(t.String(), SuggestedTableRowStyleSchema, {
          description: 'The suggested style changes to this row, keyed by suggestion ID.',
        }),
      ),
      tableCells: t.Optional(
        t.Array(t.Ref('TableCell'), {
          description:
            "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
        }),
      ),
      tableRowStyle: t.Optional(TableRowStyleSchema),
    },
    { description: 'The contents and style of a row in a Table.' },
  ),
  Table: t.Object(
    {
      columns: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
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
      suggestedDeletionIds: t.Optional(
        t.Array(t.String(), {
          description:
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
        }),
      ),
      suggestedInsertionIds: t.Optional(
        t.Array(t.String(), {
          description:
            "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
        }),
      ),
      tableRows: t.Optional(
        t.Array(t.Ref('TableRow'), { description: 'The contents and style of each row.' }),
      ),
      tableStyle: t.Optional(TableStyleSchema),
    },
    { description: 'A StructuralElement representing a table.' },
  ),
  StructuralElement: t.Object(
    {
      endIndex: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
        }),
      ),
      paragraph: t.Optional(ParagraphSchema),
      sectionBreak: t.Optional(SectionBreakSchema),
      startIndex: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The zero-based start index of this structural element, in UTF-16 code units.',
        }),
      ),
      table: t.Optional(t.Ref('Table')),
      tableOfContents: t.Optional(t.Ref('TableOfContents')),
    },
    {
      description: 'A StructuralElement describes content that provides structure to the document.',
    },
  ),
})

export const TableOfContentsSchema = TableOfContentsModule.Import('TableOfContents')

export const TableCellSchema = TableOfContentsModule.Import('TableCell')

export const TableRowSchema = TableOfContentsModule.Import('TableRow')

export const TableSchema = TableOfContentsModule.Import('Table')

export const StructuralElementSchema = TableOfContentsModule.Import('StructuralElement')

export const BodySchema = t.Object(
  {
    content: t.Optional(
      t.Array(StructuralElementSchema, {
        description: "The contents of the body. The indexes for the body's content begin at zero.",
      }),
    ),
  },
  {
    description:
      'The document body. The body typically contains the full document contents except for headers, footers, and footnotes.',
  },
)

export const CropPropertiesSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The clockwise rotation angle of the crop rectangle around its center, in radians. Rotation is applied after the offsets.',
      }),
    ),
    offsetBottom: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The offset specifies how far inwards the bottom edge of the crop rectangle is from the bottom edge of the original content as a fraction of the original content's height.",
      }),
    ),
    offsetLeft: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The offset specifies how far inwards the left edge of the crop rectangle is from the left edge of the original content as a fraction of the original content's width.",
      }),
    ),
    offsetRight: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The offset specifies how far inwards the right edge of the crop rectangle is from the right edge of the original content as a fraction of the original content's width.",
      }),
    ),
    offsetTop: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The offset specifies how far inwards the top edge of the crop rectangle is from the top edge of the original content as a fraction of the original content's height.",
      }),
    ),
  },
  {
    description:
      "The crop properties of an image. The crop rectangle is represented using fractional offsets from the original content's 4 edges. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the image's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the image's original bounding rectangle. - If all offsets and rotation angle are 0, the image is not cropped.",
  },
)

export const CropPropertiesSuggestionStateSchema = t.Object(
  {
    angleSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to angle.' }),
    ),
    offsetBottomSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to offset_bottom.' }),
    ),
    offsetLeftSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to offset_left.' }),
    ),
    offsetRightSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to offset_right.' }),
    ),
    offsetTopSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to offset_top.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base CropProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const FooterSchema = t.Object(
  {
    content: t.Optional(
      t.Array(StructuralElementSchema, {
        description:
          "The contents of the footer. The indexes for a footer's content begin at zero.",
      }),
    ),
    footerId: t.Optional(t.String({ description: 'The ID of the footer.' })),
  },
  { description: 'A document footer.' },
)

export const FootnoteSchema = t.Object(
  {
    content: t.Optional(
      t.Array(StructuralElementSchema, {
        description:
          "The contents of the footnote. The indexes for a footnote's content begin at zero.",
      }),
    ),
    footnoteId: t.Optional(t.String({ description: 'The ID of the footnote.' })),
  },
  { description: 'A document footnote.' },
)

export const HeaderSchema = t.Object(
  {
    content: t.Optional(
      t.Array(StructuralElementSchema, {
        description:
          "The contents of the header. The indexes for a header's content begin at zero.",
      }),
    ),
    headerId: t.Optional(t.String({ description: 'The ID of the header.' })),
  },
  { description: 'A document header.' },
)

export const EmbeddedDrawingPropertiesSchema = t.Object(
  {},
  {
    description:
      "The properties of an embedded drawing and used to differentiate the object type. An embedded drawing is one that's created and edited within a document. Note that extensive details are not supported.",
  },
)

export const EmbeddedObjectBorderSchema = t.Object(
  {
    color: t.Optional(OptionalColorSchema),
    dashStyle: t.Optional(
      t.UnionEnum(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH'], {
        description: 'The dash style of the border.',
        default: undefined,
      }),
    ),
    propertyState: t.Optional(
      t.UnionEnum(['RENDERED', 'NOT_RENDERED'], {
        description: 'The property state of the border property.',
        default: undefined,
      }),
    ),
    width: t.Optional(DimensionSchema),
  },
  { description: 'A border around an EmbeddedObject.' },
)

export const ImagePropertiesSchema = t.Object(
  {
    angle: t.Optional(
      t.Number({
        format: 'float',
        description: 'The clockwise rotation angle of the image, in radians.',
      }),
    ),
    brightness: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
      }),
    ),
    contentUri: t.Optional(
      t.String({
        description:
          "A URI to the image with a default lifetime of 30 minutes. This URI is tagged with the account of the requester. Anyone with the URI effectively accesses the image as the original requester. Access to the image may be lost if the document's sharing settings change.",
      }),
    ),
    contrast: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
      }),
    ),
    cropProperties: t.Optional(CropPropertiesSchema),
    sourceUri: t.Optional(
      t.String({
        description:
          'The source URI is the URI used to insert the image. The source URI can be empty.',
      }),
    ),
    transparency: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means transparent.',
      }),
    ),
  },
  { description: 'The properties of an image.' },
)

export const SheetsChartReferenceSchema = t.Object(
  {
    chartId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The ID of the specific chart in the Google Sheets spreadsheet that's embedded.",
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({
        description: 'The ID of the Google Sheets spreadsheet that contains the source chart.',
      }),
    ),
  },
  { description: 'A reference to a linked chart embedded from Google Sheets.' },
)

export const LinkedContentReferenceSchema = t.Object(
  { sheetsChartReference: t.Optional(SheetsChartReferenceSchema) },
  { description: 'A reference to the external linked source content.' },
)

export const EmbeddedObjectSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The description of the embedded object. The `title` and `description` are both combined to display alt text.',
      }),
    ),
    embeddedDrawingProperties: t.Optional(EmbeddedDrawingPropertiesSchema),
    embeddedObjectBorder: t.Optional(EmbeddedObjectBorderSchema),
    imageProperties: t.Optional(ImagePropertiesSchema),
    linkedContentReference: t.Optional(LinkedContentReferenceSchema),
    marginBottom: t.Optional(DimensionSchema),
    marginLeft: t.Optional(DimensionSchema),
    marginRight: t.Optional(DimensionSchema),
    marginTop: t.Optional(DimensionSchema),
    size: t.Optional(SizeSchema),
    title: t.Optional(
      t.String({
        description:
          'The title of the embedded object. The `title` and `description` are both combined to display alt text.',
      }),
    ),
  },
  { description: 'An embedded object in the document.' },
)

export const InlineObjectPropertiesSchema = t.Object(
  { embeddedObject: t.Optional(EmbeddedObjectSchema) },
  { description: 'Properties of an InlineObject.' },
)

export const EmbeddedDrawingPropertiesSuggestionStateSchema = t.Object(
  {},
  {
    description:
      "A mask that indicates which of the fields on the base EmbeddedDrawingProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const EmbeddedObjectBorderSuggestionStateSchema = t.Object(
  {
    colorSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to color.' }),
    ),
    dashStyleSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to dash_style.' }),
    ),
    propertyStateSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to property_state.' }),
    ),
    widthSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to width.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base EmbeddedObjectBorder have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const ImagePropertiesSuggestionStateSchema = t.Object(
  {
    angleSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to angle.' }),
    ),
    brightnessSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to brightness.' }),
    ),
    contentUriSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to content_uri.' }),
    ),
    contrastSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to contrast.' }),
    ),
    cropPropertiesSuggestionState: t.Optional(CropPropertiesSuggestionStateSchema),
    sourceUriSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to source_uri.' }),
    ),
    transparencySuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to transparency.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base ImageProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SheetsChartReferenceSuggestionStateSchema = t.Object(
  {
    chartIdSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to chart_id.' }),
    ),
    spreadsheetIdSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to spreadsheet_id.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base SheetsChartReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const LinkedContentReferenceSuggestionStateSchema = t.Object(
  { sheetsChartReferenceSuggestionState: t.Optional(SheetsChartReferenceSuggestionStateSchema) },
  {
    description:
      "A mask that indicates which of the fields on the base LinkedContentReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SizeSuggestionStateSchema = t.Object(
  {
    heightSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to height.' }),
    ),
    widthSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to width.' }),
    ),
  },
  {
    description:
      'A mask that indicates which of the fields on the base Size have been changed in this suggestion. For any field set to true, the Size has a new suggested value.',
  },
)

export const EmbeddedObjectSuggestionStateSchema = t.Object(
  {
    descriptionSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to description.' }),
    ),
    embeddedDrawingPropertiesSuggestionState: t.Optional(
      EmbeddedDrawingPropertiesSuggestionStateSchema,
    ),
    embeddedObjectBorderSuggestionState: t.Optional(EmbeddedObjectBorderSuggestionStateSchema),
    imagePropertiesSuggestionState: t.Optional(ImagePropertiesSuggestionStateSchema),
    linkedContentReferenceSuggestionState: t.Optional(LinkedContentReferenceSuggestionStateSchema),
    marginBottomSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_bottom.' }),
    ),
    marginLeftSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_left.' }),
    ),
    marginRightSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_right.' }),
    ),
    marginTopSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_top.' }),
    ),
    sizeSuggestionState: t.Optional(SizeSuggestionStateSchema),
    titleSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to title.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base EmbeddedObject have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const InlineObjectPropertiesSuggestionStateSchema = t.Object(
  { embeddedObjectSuggestionState: t.Optional(EmbeddedObjectSuggestionStateSchema) },
  {
    description:
      "A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedInlineObjectPropertiesSchema = t.Object(
  {
    inlineObjectProperties: t.Optional(InlineObjectPropertiesSchema),
    inlineObjectPropertiesSuggestionState: t.Optional(InlineObjectPropertiesSuggestionStateSchema),
  },
  { description: 'A suggested change to InlineObjectProperties.' },
)

export const InlineObjectSchema = t.Object(
  {
    inlineObjectProperties: t.Optional(InlineObjectPropertiesSchema),
    objectId: t.Optional(
      t.String({
        description: 'The ID of this inline object. Can be used to update an object’s properties.',
      }),
    ),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInlineObjectPropertiesChanges: t.Optional(
      t.Record(t.String(), SuggestedInlineObjectPropertiesSchema, {
        description:
          'The suggested changes to the inline object properties, keyed by suggestion ID.',
      }),
    ),
    suggestedInsertionId: t.Optional(
      t.String({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      }),
    ),
  },
  {
    description:
      'An object that appears inline with text. An InlineObject contains an EmbeddedObject such as an image.',
  },
)

export const NestingLevelSchema = t.Object(
  {
    bulletAlignment: t.Optional(
      t.UnionEnum(['BULLET_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
        description:
          'The alignment of the bullet within the space allotted for rendering the bullet.',
        default: undefined,
      }),
    ),
    glyphFormat: t.Optional(
      t.String({
        description:
          "The format string used by bullets at this level of nesting. The glyph format contains one or more placeholders, and these placeholders are replaced with the appropriate values depending on the glyph_type or glyph_symbol. The placeholders follow the pattern `%[nesting_level]`. Furthermore, placeholders can have prefixes and suffixes. Thus, the glyph format follows the pattern `%[nesting_level]`. Note that the prefix and suffix are optional and can be arbitrary strings. For example, the glyph format `%0.` indicates that the rendered glyph will replace the placeholder with the corresponding glyph for nesting level 0 followed by a period as the suffix. So a list with a glyph type of UPPER_ALPHA and glyph format `%0.` at nesting level 0 will result in a list with rendered glyphs `A.` `B.` `C.` The glyph format can contain placeholders for the current nesting level as well as placeholders for parent nesting levels. For example, a list can have a glyph format of `%0.` at nesting level 0 and a glyph format of `%0.%1.` at nesting level 1. Assuming both nesting levels have DECIMAL glyph types, this would result in a list with rendered glyphs `1.` `2.` ` 2.1.` ` 2.2.` `3.` For nesting levels that are ordered, the string that replaces a placeholder in the glyph format for a particular paragraph depends on the paragraph's order within the list.",
      }),
    ),
    glyphSymbol: t.Optional(
      t.String({
        description:
          'A custom glyph symbol used by bullets when paragraphs at this level of nesting are unordered. The glyph symbol replaces placeholders within the glyph_format. For example, if the glyph_symbol is the solid circle corresponding to Unicode U+25cf code point and the glyph_format is `%0`, the rendered glyph would be the solid circle.',
      }),
    ),
    glyphType: t.Optional(
      t.UnionEnum(
        [
          'GLYPH_TYPE_UNSPECIFIED',
          'NONE',
          'DECIMAL',
          'ZERO_DECIMAL',
          'UPPER_ALPHA',
          'ALPHA',
          'UPPER_ROMAN',
          'ROMAN',
        ],
        {
          description:
            "The type of glyph used by bullets when paragraphs at this level of nesting are ordered. The glyph type determines the type of glyph used to replace placeholders within the glyph_format when paragraphs at this level of nesting are ordered. For example, if the nesting level is 0, the glyph_format is `%0.` and the glyph type is DECIMAL, then the rendered glyph would replace the placeholder `%0` in the glyph format with a number corresponding to list item's order within the list.",
          default: undefined,
        },
      ),
    ),
    indentFirstLine: t.Optional(DimensionSchema),
    indentStart: t.Optional(DimensionSchema),
    startNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of the first list item at this nesting level. A value of 0 is treated as a value of 1 for lettered lists and Roman numeral lists. For values of both 0 and 1, lettered and Roman numeral lists will begin at `a` and `i` respectively. This value is ignored for nesting levels with unordered glyphs.',
      }),
    ),
    textStyle: t.Optional(TextStyleSchema),
  },
  {
    description:
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  },
)

export const ListPropertiesSchema = t.Object(
  {
    nestingLevels: t.Optional(
      t.Array(NestingLevelSchema, {
        description:
          'Describes the properties of the bullets at the associated level. A list has at most 9 levels of nesting with nesting level 0 corresponding to the top-most level and nesting level 8 corresponding to the most nested level. The nesting levels are returned in ascending order with the least nested returned first.',
      }),
    ),
  },
  {
    description:
      'The properties of a list that describe the look and feel of bullets belonging to paragraphs associated with a list.',
  },
)

export const NestingLevelSuggestionStateSchema = t.Object(
  {
    bulletAlignmentSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to bullet_alignment.' }),
    ),
    glyphFormatSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to glyph_format.' }),
    ),
    glyphSymbolSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to glyph_symbol.' }),
    ),
    glyphTypeSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to glyph_type.' }),
    ),
    indentFirstLineSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to indent_first_line.' }),
    ),
    indentStartSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to indent_start.' }),
    ),
    startNumberSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to start_number.' }),
    ),
    textStyleSuggestionState: t.Optional(TextStyleSuggestionStateSchema),
  },
  {
    description:
      "A mask that indicates which of the fields on the base NestingLevel have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const ListPropertiesSuggestionStateSchema = t.Object(
  {
    nestingLevelsSuggestionStates: t.Optional(
      t.Array(NestingLevelSuggestionStateSchema, {
        description:
          'A mask that indicates which of the fields on the corresponding NestingLevel in nesting_levels have been changed in this suggestion. The nesting level suggestion states are returned in ascending order of the nesting level with the least nested returned first.',
      }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedListPropertiesSchema = t.Object(
  {
    listProperties: t.Optional(ListPropertiesSchema),
    listPropertiesSuggestionState: t.Optional(ListPropertiesSuggestionStateSchema),
  },
  { description: 'A suggested change to ListProperties.' },
)

export const ListSchema = t.Object(
  {
    listProperties: t.Optional(ListPropertiesSchema),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this list.',
      }),
    ),
    suggestedInsertionId: t.Optional(
      t.String({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      }),
    ),
    suggestedListPropertiesChanges: t.Optional(
      t.Record(t.String(), SuggestedListPropertiesSchema, {
        description: 'The suggested changes to the list properties, keyed by suggestion ID.',
      }),
    ),
  },
  {
    description:
      "A List represents the list attributes for a group of paragraphs that all belong to the same list. A paragraph that's part of a list has a reference to the list's ID in its bullet.",
  },
)

export const NamedRangeSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the named range.' })),
    namedRangeId: t.Optional(t.String({ description: 'The ID of the named range.' })),
    ranges: t.Optional(
      t.Array(RangeSchema, { description: 'The ranges that belong to this named range.' }),
    ),
  },
  {
    description:
      'A collection of Ranges with the same named range ID. Named ranges allow developers to associate parts of a document with an arbitrary user-defined label so their contents can be programmatically read or edited later. A document can contain multiple named ranges with the same name, but every named range has a unique ID. A named range is created with a single Range, and content inserted inside a named range generally expands that range. However, certain document changes can cause the range to be split into multiple ranges. Named ranges are not private. All applications and collaborators that have access to the document can see its named ranges.',
  },
)

export const NamedRangesSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name that all the named ranges share.' })),
    namedRanges: t.Optional(
      t.Array(NamedRangeSchema, { description: 'The NamedRanges that share the same name.' }),
    ),
  },
  { description: 'A collection of all the NamedRanges in the document that share a given name.' },
)

export const NamedStyleSchema = t.Object(
  {
    namedStyleType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of this named style.', default: undefined },
      ),
    ),
    paragraphStyle: t.Optional(ParagraphStyleSchema),
    textStyle: t.Optional(TextStyleSchema),
  },
  {
    description:
      'A named style. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from this named style when they have the same named style type.',
  },
)

export const NamedStylesSchema = t.Object(
  {
    styles: t.Optional(
      t.Array(NamedStyleSchema, {
        description:
          "The named styles. There's an entry for each of the possible named style types.",
      }),
    ),
  },
  {
    description:
      'The named styles. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from these named styles.',
  },
)

export const PositionedObjectPositioningSchema = t.Object(
  {
    layout: t.Optional(
      t.UnionEnum(
        [
          'POSITIONED_OBJECT_LAYOUT_UNSPECIFIED',
          'WRAP_TEXT',
          'BREAK_LEFT',
          'BREAK_RIGHT',
          'BREAK_LEFT_RIGHT',
          'IN_FRONT_OF_TEXT',
          'BEHIND_TEXT',
        ],
        { description: 'The layout of this positioned object.', default: undefined },
      ),
    ),
    leftOffset: t.Optional(DimensionSchema),
    topOffset: t.Optional(DimensionSchema),
  },
  {
    description:
      "The positioning of a PositionedObject. The positioned object is positioned relative to the beginning of the Paragraph it's tethered to.",
  },
)

export const PositionedObjectPropertiesSchema = t.Object(
  {
    embeddedObject: t.Optional(EmbeddedObjectSchema),
    positioning: t.Optional(PositionedObjectPositioningSchema),
  },
  { description: 'Properties of a PositionedObject.' },
)

export const PositionedObjectPositioningSuggestionStateSchema = t.Object(
  {
    layoutSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to layout.' }),
    ),
    leftOffsetSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to left_offset.' }),
    ),
    topOffsetSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to top_offset.' }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base PositionedObjectPositioning have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const PositionedObjectPropertiesSuggestionStateSchema = t.Object(
  {
    embeddedObjectSuggestionState: t.Optional(EmbeddedObjectSuggestionStateSchema),
    positioningSuggestionState: t.Optional(PositionedObjectPositioningSuggestionStateSchema),
  },
  {
    description:
      "A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedPositionedObjectPropertiesSchema = t.Object(
  {
    positionedObjectProperties: t.Optional(PositionedObjectPropertiesSchema),
    positionedObjectPropertiesSuggestionState: t.Optional(
      PositionedObjectPropertiesSuggestionStateSchema,
    ),
  },
  { description: 'A suggested change to PositionedObjectProperties.' },
)

export const PositionedObjectSchema = t.Object(
  {
    objectId: t.Optional(t.String({ description: 'The ID of this positioned object.' })),
    positionedObjectProperties: t.Optional(PositionedObjectPropertiesSchema),
    suggestedDeletionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionId: t.Optional(
      t.String({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      }),
    ),
    suggestedPositionedObjectPropertiesChanges: t.Optional(
      t.Record(t.String(), SuggestedPositionedObjectPropertiesSchema, {
        description:
          'The suggested changes to the positioned object properties, keyed by suggestion ID.',
      }),
    ),
  },
  {
    description:
      "An object that's tethered to a Paragraph and positioned relative to the beginning of the paragraph. A PositionedObject contains an EmbeddedObject such as an image.",
  },
)

export const DocumentStyleSuggestionStateSchema = t.Object(
  {
    backgroundSuggestionState: t.Optional(BackgroundSuggestionStateSchema),
    defaultFooterIdSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to default_footer_id.' }),
    ),
    defaultHeaderIdSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to default_header_id.' }),
    ),
    evenPageFooterIdSuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to even_page_footer_id.',
      }),
    ),
    evenPageHeaderIdSuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to even_page_header_id.',
      }),
    ),
    firstPageFooterIdSuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to first_page_footer_id.',
      }),
    ),
    firstPageHeaderIdSuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to first_page_header_id.',
      }),
    ),
    flipPageOrientationSuggested: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates if there was a suggested change to flip_page_orientation.',
      }),
    ),
    marginBottomSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_bottom.' }),
    ),
    marginFooterSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_footer.' }),
    ),
    marginHeaderSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_header.' }),
    ),
    marginLeftSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_left.' }),
    ),
    marginRightSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_right.' }),
    ),
    marginTopSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to margin_top.' }),
    ),
    pageNumberStartSuggested: t.Optional(
      t.Boolean({ description: 'Indicates if there was a suggested change to page_number_start.' }),
    ),
    pageSizeSuggestionState: t.Optional(SizeSuggestionStateSchema),
    useCustomHeaderFooterMarginsSuggested: t.Optional(
      t.Boolean({
        description:
          'Indicates if there was a suggested change to use_custom_header_footer_margins.',
      }),
    ),
    useEvenPageHeaderFooterSuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to use_even_page_header_footer.',
      }),
    ),
    useFirstPageHeaderFooterSuggested: t.Optional(
      t.Boolean({
        description: 'Indicates if there was a suggested change to use_first_page_header_footer.',
      }),
    ),
  },
  {
    description:
      "A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export const SuggestedDocumentStyleSchema = t.Object(
  {
    documentStyle: t.Optional(DocumentStyleSchema),
    documentStyleSuggestionState: t.Optional(DocumentStyleSuggestionStateSchema),
  },
  { description: 'A suggested change to the DocumentStyle.' },
)

export const NamedStyleSuggestionStateSchema = t.Object(
  {
    namedStyleType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The named style type that this suggestion state corresponds to. This field is provided as a convenience for matching the NamedStyleSuggestionState with its corresponding NamedStyle.',
          default: undefined,
        },
      ),
    ),
    paragraphStyleSuggestionState: t.Optional(ParagraphStyleSuggestionStateSchema),
    textStyleSuggestionState: t.Optional(TextStyleSuggestionStateSchema),
  },
  { description: 'A suggestion state of a NamedStyle message.' },
)

export const NamedStylesSuggestionStateSchema = t.Object(
  {
    stylesSuggestionStates: t.Optional(
      t.Array(NamedStyleSuggestionStateSchema, {
        description:
          'A mask that indicates which of the fields on the corresponding NamedStyle in styles have been changed in this suggestion. The order of these named style suggestion states matches the order of the corresponding named style within the named styles suggestion.',
      }),
    ),
  },
  { description: 'The suggestion state of a NamedStyles message.' },
)

export const SuggestedNamedStylesSchema = t.Object(
  {
    namedStyles: t.Optional(NamedStylesSchema),
    namedStylesSuggestionState: t.Optional(NamedStylesSuggestionStateSchema),
  },
  { description: 'A suggested change to the NamedStyles.' },
)

export const DocumentSchema = t.Object(
  {
    body: t.Optional(BodySchema),
    documentId: t.Optional(t.String({ description: 'Output only. The ID of the document.' })),
    documentStyle: t.Optional(DocumentStyleSchema),
    footers: t.Optional(
      t.Record(t.String(), FooterSchema, {
        description: 'Output only. The footers in the document, keyed by footer ID.',
      }),
    ),
    footnotes: t.Optional(
      t.Record(t.String(), FootnoteSchema, {
        description: 'Output only. The footnotes in the document, keyed by footnote ID.',
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), HeaderSchema, {
        description: 'Output only. The headers in the document, keyed by header ID.',
      }),
    ),
    inlineObjects: t.Optional(
      t.Record(t.String(), InlineObjectSchema, {
        description: 'Output only. The inline objects in the document, keyed by object ID.',
      }),
    ),
    lists: t.Optional(
      t.Record(t.String(), ListSchema, {
        description: 'Output only. The lists in the document, keyed by list ID.',
      }),
    ),
    namedRanges: t.Optional(
      t.Record(t.String(), NamedRangesSchema, {
        description: 'Output only. The named ranges in the document, keyed by name.',
      }),
    ),
    namedStyles: t.Optional(NamedStylesSchema),
    positionedObjects: t.Optional(
      t.Record(t.String(), PositionedObjectSchema, {
        description: 'Output only. The positioned objects in the document, keyed by object ID.',
      }),
    ),
    revisionId: t.Optional(
      t.String({
        description:
          'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
      }),
    ),
    suggestedDocumentStyleChanges: t.Optional(
      t.Record(t.String(), SuggestedDocumentStyleSchema, {
        description:
          'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
      }),
    ),
    suggestedNamedStylesChanges: t.Optional(
      t.Record(t.String(), SuggestedNamedStylesSchema, {
        description:
          'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
      }),
    ),
    suggestionsViewMode: t.Optional(
      t.UnionEnum(
        [
          'DEFAULT_FOR_CURRENT_ACCESS',
          'SUGGESTIONS_INLINE',
          'PREVIEW_SUGGESTIONS_ACCEPTED',
          'PREVIEW_WITHOUT_SUGGESTIONS',
        ],
        {
          description:
            'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
          default: undefined,
        },
      ),
    ),
    title: t.Optional(t.String({ description: 'The title of the document.' })),
  },
  { description: 'A Google Docs document.' },
)
