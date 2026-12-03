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

export const ColorSchema = Type.Object(
  { rgbColor: Type.Optional(RgbColorSchema) },
  { ref: 'Color', description: 'A solid color.' },
)

export type Color = Static<typeof ColorSchema>

export const OptionalColorSchema = Type.Object(
  { color: Type.Optional(ColorSchema) },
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
      Type.Union([Type.Literal('UNIT_UNSPECIFIED'), Type.Literal('PT')], {
        description: 'The units for magnitude.',
      }),
    ),
  },
  { ref: 'Dimension', description: 'A magnitude in a single direction in the specified units.' },
)

export type Dimension = Static<typeof DimensionSchema>

export const LinkSchema = Type.Object(
  {
    bookmarkId: Type.Optional(
      Type.String({ description: 'The ID of a bookmark in this document.' }),
    ),
    headingId: Type.Optional(Type.String({ description: 'The ID of a heading in this document.' })),
    url: Type.Optional(Type.String({ description: 'An external URL.' })),
  },
  {
    ref: 'Link',
    description: 'A reference to another portion of a document or an external URL resource.',
  },
)

export type Link = Static<typeof LinkSchema>

export const WeightedFontFamilySchema = Type.Object(
  {
    fontFamily: Type.Optional(
      Type.String({
        description:
          'The font family of the text. The font family can be any font from the Font menu in Docs or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        description:
          'The weight of the font. This field can have any value that\'s a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. The default value is `400` ("normal"). The font weight makes up just one component of the rendered font weight. A combination of the `weight` and the text style\'s resolved `bold` value determine the rendered weight, after accounting for inheritance: * If the text is bold and the weight is less than `400`, the rendered weight is 400. * If the text is bold and the weight is greater than or equal to `400` but is less than `700`, the rendered weight is `700`. * If the weight is greater than or equal to `700`, the rendered weight is equal to the weight. * If the text is not bold, the rendered weight is equal to the weight.',
      }),
    ),
  },
  { ref: 'WeightedFontFamily', description: 'Represents a font family and weight of text.' },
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
            "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. Changes in this field don't affect the `font_size`.",
        },
      ),
    ),
    bold: Type.Optional(
      Type.Boolean({ description: 'Whether or not the text is rendered as bold.' }),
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
      "Represents the styling that can be applied to text. Inherited text styles are represented as unset fields in this message. A text style's parent depends on where the text style is defined: * The TextStyle of text in a Paragraph inherits from the paragraph's corresponding named style type. * The TextStyle on a named style inherits from the normal text named style. * The TextStyle of the normal text named style inherits from the default text style in the Docs editor. * The TextStyle on a Paragraph element that's contained in a table may inherit its text style from the table style. If the text style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  },
)

export type TextStyle = Static<typeof TextStyleSchema>

export const TextStyleSuggestionStateSchema = Type.Object(
  {
    backgroundColorSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to background_color.',
      }),
    ),
    baselineOffsetSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to baseline_offset.',
      }),
    ),
    boldSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to bold.' }),
    ),
    fontSizeSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to font_size.' }),
    ),
    foregroundColorSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to foreground_color.',
      }),
    ),
    italicSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to italic.' }),
    ),
    linkSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to link.' }),
    ),
    smallCapsSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to small_caps.' }),
    ),
    strikethroughSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to strikethrough.' }),
    ),
    underlineSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to underline.' }),
    ),
    weightedFontFamilySuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to weighted_font_family.',
      }),
    ),
  },
  {
    ref: 'TextStyleSuggestionState',
    description:
      "A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type TextStyleSuggestionState = Static<typeof TextStyleSuggestionStateSchema>

export const SuggestedTextStyleSchema = Type.Object(
  {
    textStyle: Type.Optional(TextStyleSchema),
    textStyleSuggestionState: Type.Optional(TextStyleSuggestionStateSchema),
  },
  { ref: 'SuggestedTextStyle', description: 'A suggested change to a TextStyle.' },
)

export type SuggestedTextStyle = Static<typeof SuggestedTextStyleSchema>

export const AutoTextSchema = Type.Object(
  {
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The suggested insertion IDs. An AutoText may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this AutoText, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('PAGE_NUMBER'), Type.Literal('PAGE_COUNT')],
        { description: 'The type of this auto text.' },
      ),
    ),
  },
  {
    ref: 'AutoText',
    description:
      "A ParagraphElement representing a spot in the text that's dynamically replaced with content that can change over time, like a page number.",
  },
)

export type AutoText = Static<typeof AutoTextSchema>

export const BackgroundSchema = Type.Object(
  { color: Type.Optional(OptionalColorSchema) },
  { ref: 'Background', description: 'Represents the background of a document.' },
)

export type Background = Static<typeof BackgroundSchema>

export const BackgroundSuggestionStateSchema = Type.Object(
  {
    backgroundColorSuggested: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the current background color has been modified in this suggestion.',
      }),
    ),
  },
  {
    ref: 'BackgroundSuggestionState',
    description:
      'A mask that indicates which of the fields on the base Background have been changed in this suggestion. For any field set to true, the Backgound has a new suggested value.',
  },
)

export type BackgroundSuggestionState = Static<typeof BackgroundSuggestionStateSchema>

export const LocationSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Integer({
        description:
          'The zero-based index, in UTF-16 code units. The index is relative to the beginning of the segment specified by segment_id.',
      }),
    ),
    segmentId: Type.Optional(
      Type.String({
        description:
          "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
      }),
    ),
  },
  { ref: 'Location', description: 'A particular location in the document.' },
)

export type Location = Static<typeof LocationSchema>

export const CreateFooterRequestSchema = Type.Object(
  {
    sectionBreakLocation: Type.Optional(LocationSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('HEADER_FOOTER_TYPE_UNSPECIFIED'), Type.Literal('DEFAULT')], {
        description: 'The type of footer to create.',
      }),
    ),
  },
  {
    ref: 'CreateFooterRequest',
    description:
      'Creates a Footer. The new footer is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a footer of the specified type already exists, a 400 bad request error is returned.',
  },
)

export type CreateFooterRequest = Static<typeof CreateFooterRequestSchema>

export const EndOfSegmentLocationSchema = Type.Object(
  {
    segmentId: Type.Optional(
      Type.String({
        description:
          "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
      }),
    ),
  },
  {
    ref: 'EndOfSegmentLocation',
    description:
      'Location at the end of a body, header, footer or footnote. The location is immediately before the last newline in the document segment.',
  },
)

export type EndOfSegmentLocation = Static<typeof EndOfSegmentLocationSchema>

export const CreateFootnoteRequestSchema = Type.Object(
  {
    endOfSegmentLocation: Type.Optional(EndOfSegmentLocationSchema),
    location: Type.Optional(LocationSchema),
  },
  {
    ref: 'CreateFootnoteRequest',
    description:
      'Creates a Footnote segment and inserts a new FootnoteReference to it at the given location. The new Footnote segment will contain a space followed by a newline character.',
  },
)

export type CreateFootnoteRequest = Static<typeof CreateFootnoteRequestSchema>

export const CreateHeaderRequestSchema = Type.Object(
  {
    sectionBreakLocation: Type.Optional(LocationSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('HEADER_FOOTER_TYPE_UNSPECIFIED'), Type.Literal('DEFAULT')], {
        description: 'The type of header to create.',
      }),
    ),
  },
  {
    ref: 'CreateHeaderRequest',
    description:
      'Creates a Header. The new header is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a header of the specified type already exists, a 400 bad request error is returned.',
  },
)

export type CreateHeaderRequest = Static<typeof CreateHeaderRequestSchema>

export const RangeSchema = Type.Object(
  {
    endIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based end index of this range, exclusive, in UTF-16 code units. In all current uses, an end index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
      }),
    ),
    segmentId: Type.Optional(
      Type.String({
        description:
          "The ID of the header, footer, or footnote that this range is contained in. An empty segment ID signifies the document's body.",
      }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based start index of this range, in UTF-16 code units. In all current uses, a start index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
      }),
    ),
  },
  { ref: 'Range', description: 'Specifies a contiguous range of text.' },
)

export type Range = Static<typeof RangeSchema>

export const CreateNamedRangeRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the NamedRange. Names do not need to be unique. Names must be at least 1 character and no more than 256 characters, measured in UTF-16 code units.',
      }),
    ),
    range: Type.Optional(RangeSchema),
  },
  {
    ref: 'CreateNamedRangeRequest',
    description: 'Creates a NamedRange referencing the given range.',
  },
)

export type CreateNamedRangeRequest = Static<typeof CreateNamedRangeRequestSchema>

export const CreateParagraphBulletsRequestSchema = Type.Object(
  {
    bulletPreset: Type.Optional(
      Type.Union(
        [
          Type.Literal('BULLET_GLYPH_PRESET_UNSPECIFIED'),
          Type.Literal('BULLET_DISC_CIRCLE_SQUARE'),
          Type.Literal('BULLET_DIAMONDX_ARROW3D_SQUARE'),
          Type.Literal('BULLET_CHECKBOX'),
          Type.Literal('BULLET_ARROW_DIAMOND_DISC'),
          Type.Literal('BULLET_STAR_CIRCLE_SQUARE'),
          Type.Literal('BULLET_ARROW3D_CIRCLE_SQUARE'),
          Type.Literal('BULLET_LEFTTRIANGLE_DIAMOND_DISC'),
          Type.Literal('BULLET_DIAMONDX_HOLLOWDIAMOND_SQUARE'),
          Type.Literal('BULLET_DIAMOND_CIRCLE_SQUARE'),
          Type.Literal('NUMBERED_DECIMAL_ALPHA_ROMAN'),
          Type.Literal('NUMBERED_DECIMAL_ALPHA_ROMAN_PARENS'),
          Type.Literal('NUMBERED_DECIMAL_NESTED'),
          Type.Literal('NUMBERED_UPPERALPHA_ALPHA_ROMAN'),
          Type.Literal('NUMBERED_UPPERROMAN_UPPERALPHA_DECIMAL'),
          Type.Literal('NUMBERED_ZERODECIMAL_ALPHA_ROMAN'),
        ],
        { description: 'The kinds of bullet glyphs to be used.' },
      ),
    ),
    range: Type.Optional(RangeSchema),
  },
  {
    ref: 'CreateParagraphBulletsRequest',
    description:
      'Creates bullets for all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  },
)

export type CreateParagraphBulletsRequest = Static<typeof CreateParagraphBulletsRequestSchema>

export const DeleteContentRangeRequestSchema = Type.Object(
  { range: Type.Optional(RangeSchema) },
  { ref: 'DeleteContentRangeRequest', description: 'Deletes content from the document.' },
)

export type DeleteContentRangeRequest = Static<typeof DeleteContentRangeRequestSchema>

export const DeleteFooterRequestSchema = Type.Object(
  {
    footerId: Type.Optional(
      Type.String({
        description:
          'The id of the footer to delete. If this footer is defined on DocumentStyle, the reference to this footer is removed, resulting in no footer of that type for the first section of the document. If this footer is defined on a SectionStyle, the reference to this footer is removed and the footer of that type is now continued from the previous section.',
      }),
    ),
  },
  { ref: 'DeleteFooterRequest', description: 'Deletes a Footer from the document.' },
)

export type DeleteFooterRequest = Static<typeof DeleteFooterRequestSchema>

export const DeleteHeaderRequestSchema = Type.Object(
  {
    headerId: Type.Optional(
      Type.String({
        description:
          'The id of the header to delete. If this header is defined on DocumentStyle, the reference to this header is removed, resulting in no header of that type for the first section of the document. If this header is defined on a SectionStyle, the reference to this header is removed and the header of that type is now continued from the previous section.',
      }),
    ),
  },
  { ref: 'DeleteHeaderRequest', description: 'Deletes a Header from the document.' },
)

export type DeleteHeaderRequest = Static<typeof DeleteHeaderRequestSchema>

export const DeleteNamedRangeRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the range(s) to delete. All named ranges with the given name will be deleted.',
      }),
    ),
    namedRangeId: Type.Optional(
      Type.String({ description: 'The ID of the named range to delete.' }),
    ),
  },
  { ref: 'DeleteNamedRangeRequest', description: 'Deletes a NamedRange.' },
)

export type DeleteNamedRangeRequest = Static<typeof DeleteNamedRangeRequestSchema>

export const DeleteParagraphBulletsRequestSchema = Type.Object(
  { range: Type.Optional(RangeSchema) },
  {
    ref: 'DeleteParagraphBulletsRequest',
    description:
      'Deletes bullets from all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  },
)

export type DeleteParagraphBulletsRequest = Static<typeof DeleteParagraphBulletsRequestSchema>

export const DeletePositionedObjectRequestSchema = Type.Object(
  {
    objectId: Type.Optional(
      Type.String({ description: 'The ID of the positioned object to delete.' }),
    ),
  },
  {
    ref: 'DeletePositionedObjectRequest',
    description: 'Deletes a PositionedObject from the document.',
  },
)

export type DeletePositionedObjectRequest = Static<typeof DeletePositionedObjectRequestSchema>

export const TableCellLocationSchema = Type.Object(
  {
    columnIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based column index. For example, the second column in the table has a column index of 1.',
      }),
    ),
    rowIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based row index. For example, the second row in the table has a row index of 1.',
      }),
    ),
    tableStartLocation: Type.Optional(LocationSchema),
  },
  { ref: 'TableCellLocation', description: 'Location of a single cell within a table.' },
)

export type TableCellLocation = Static<typeof TableCellLocationSchema>

export const DeleteTableColumnRequestSchema = Type.Object(
  { tableCellLocation: Type.Optional(TableCellLocationSchema) },
  { ref: 'DeleteTableColumnRequest', description: 'Deletes a column from a table.' },
)

export type DeleteTableColumnRequest = Static<typeof DeleteTableColumnRequestSchema>

export const DeleteTableRowRequestSchema = Type.Object(
  { tableCellLocation: Type.Optional(TableCellLocationSchema) },
  { ref: 'DeleteTableRowRequest', description: 'Deletes a row from a table.' },
)

export type DeleteTableRowRequest = Static<typeof DeleteTableRowRequestSchema>

export const SizeSchema = Type.Object(
  { height: Type.Optional(DimensionSchema), width: Type.Optional(DimensionSchema) },
  { ref: 'Size', description: 'A width and height.' },
)

export type Size = Static<typeof SizeSchema>

export const InsertInlineImageRequestSchema = Type.Object(
  {
    endOfSegmentLocation: Type.Optional(EndOfSegmentLocationSchema),
    location: Type.Optional(LocationSchema),
    objectSize: Type.Optional(SizeSchema),
    uri: Type.Optional(
      Type.String({
        description:
          'The image URI. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URI must be publicly accessible and at most 2 kB in length. The URI itself is saved with the image, and exposed via the ImageProperties.content_uri field.',
      }),
    ),
  },
  {
    ref: 'InsertInlineImageRequest',
    description: 'Inserts an InlineObject containing an image at the given location.',
  },
)

export type InsertInlineImageRequest = Static<typeof InsertInlineImageRequestSchema>

export const InsertPageBreakRequestSchema = Type.Object(
  {
    endOfSegmentLocation: Type.Optional(EndOfSegmentLocationSchema),
    location: Type.Optional(LocationSchema),
  },
  {
    ref: 'InsertPageBreakRequest',
    description: 'Inserts a page break followed by a newline at the specified location.',
  },
)

export type InsertPageBreakRequest = Static<typeof InsertPageBreakRequestSchema>

export const InsertSectionBreakRequestSchema = Type.Object(
  {
    endOfSegmentLocation: Type.Optional(EndOfSegmentLocationSchema),
    location: Type.Optional(LocationSchema),
    sectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_TYPE_UNSPECIFIED'),
          Type.Literal('CONTINUOUS'),
          Type.Literal('NEXT_PAGE'),
        ],
        { description: 'The type of section to insert.' },
      ),
    ),
  },
  {
    ref: 'InsertSectionBreakRequest',
    description:
      'Inserts a section break at the given location. A newline character will be inserted before the section break.',
  },
)

export type InsertSectionBreakRequest = Static<typeof InsertSectionBreakRequestSchema>

export const InsertTableRequestSchema = Type.Object(
  {
    columns: Type.Optional(Type.Integer({ description: 'The number of columns in the table.' })),
    endOfSegmentLocation: Type.Optional(EndOfSegmentLocationSchema),
    location: Type.Optional(LocationSchema),
    rows: Type.Optional(Type.Integer({ description: 'The number of rows in the table.' })),
  },
  {
    ref: 'InsertTableRequest',
    description:
      'Inserts a table at the specified location. A newline character will be inserted before the inserted table.',
  },
)

export type InsertTableRequest = Static<typeof InsertTableRequestSchema>

export const InsertTableColumnRequestSchema = Type.Object(
  {
    insertRight: Type.Optional(
      Type.Boolean({
        description:
          'Whether to insert new column to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
      }),
    ),
    tableCellLocation: Type.Optional(TableCellLocationSchema),
  },
  { ref: 'InsertTableColumnRequest', description: 'Inserts an empty column into a table.' },
)

export type InsertTableColumnRequest = Static<typeof InsertTableColumnRequestSchema>

export const InsertTableRowRequestSchema = Type.Object(
  {
    insertBelow: Type.Optional(
      Type.Boolean({
        description:
          'Whether to insert new row below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
      }),
    ),
    tableCellLocation: Type.Optional(TableCellLocationSchema),
  },
  { ref: 'InsertTableRowRequest', description: 'Inserts an empty row into a table.' },
)

export type InsertTableRowRequest = Static<typeof InsertTableRowRequestSchema>

export const InsertTextRequestSchema = Type.Object(
  {
    endOfSegmentLocation: Type.Optional(EndOfSegmentLocationSchema),
    location: Type.Optional(LocationSchema),
    text: Type.Optional(
      Type.String({
        description:
          'The text to be inserted. Inserting a newline character will implicitly create a new Paragraph at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text style for the inserted text will match the text immediately before the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
      }),
    ),
  },
  { ref: 'InsertTextRequest', description: 'Inserts text at the specified location.' },
)

export type InsertTextRequest = Static<typeof InsertTextRequestSchema>

export const TableRangeSchema = Type.Object(
  {
    columnSpan: Type.Optional(Type.Integer({ description: 'The column span of the table range.' })),
    rowSpan: Type.Optional(Type.Integer({ description: 'The row span of the table range.' })),
    tableCellLocation: Type.Optional(TableCellLocationSchema),
  },
  {
    ref: 'TableRange',
    description:
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with table cell location = (table_start_location, row = 0, column = 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  },
)

export type TableRange = Static<typeof TableRangeSchema>

export const MergeTableCellsRequestSchema = Type.Object(
  { tableRange: Type.Optional(TableRangeSchema) },
  { ref: 'MergeTableCellsRequest', description: 'Merges cells in a Table.' },
)

export type MergeTableCellsRequest = Static<typeof MergeTableCellsRequestSchema>

export const PinTableHeaderRowsRequestSchema = Type.Object(
  {
    pinnedHeaderRowsCount: Type.Optional(
      Type.Integer({
        description: 'The number of table rows to pin, where 0 implies that all rows are unpinned.',
      }),
    ),
    tableStartLocation: Type.Optional(LocationSchema),
  },
  {
    ref: 'PinTableHeaderRowsRequest',
    description: 'Updates the number of pinned table header rows in a table.',
  },
)

export type PinTableHeaderRowsRequest = Static<typeof PinTableHeaderRowsRequestSchema>

export const SubstringMatchCriteriaSchema = Type.Object(
  {
    matchCase: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The text to search for in the document.' })),
  },
  {
    ref: 'SubstringMatchCriteria',
    description: 'A criteria that matches a specific string of text in the document.',
  },
)

export type SubstringMatchCriteria = Static<typeof SubstringMatchCriteriaSchema>

export const ReplaceAllTextRequestSchema = Type.Object(
  {
    containsText: Type.Optional(SubstringMatchCriteriaSchema),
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
      Type.Union([Type.Literal('IMAGE_REPLACE_METHOD_UNSPECIFIED'), Type.Literal('CENTER_CROP')], {
        description: 'The replacement method.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          "The URI of the new image. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URI can't surpass 2 KB in length. The URI is saved with the image, and exposed through the ImageProperties.source_uri field.",
      }),
    ),
  },
  {
    ref: 'ReplaceImageRequest',
    description:
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image in order to mirror the behavior of the Docs editor.',
  },
)

export type ReplaceImageRequest = Static<typeof ReplaceImageRequestSchema>

export const ReplaceNamedRangeContentRequestSchema = Type.Object(
  {
    namedRangeId: Type.Optional(
      Type.String({
        description:
          'The ID of the named range whose content will be replaced. If there is no named range with the given ID a 400 bad request error is returned.',
      }),
    ),
    namedRangeName: Type.Optional(
      Type.String({
        description:
          'The name of the NamedRanges whose content will be replaced. If there are multiple named ranges with the given name, then the content of each one will be replaced. If there are no named ranges with the given name, then the request will be a no-op.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'Replaces the content of the specified named range(s) with the given text.',
      }),
    ),
  },
  {
    ref: 'ReplaceNamedRangeContentRequest',
    description:
      'Replaces the contents of the specified NamedRange or NamedRanges with the given replacement content. Note that an individual NamedRange may consist of multiple discontinuous ranges. In this case, only the content in the first range will be replaced. The other ranges and their content will be deleted. In cases where replacing or deleting any ranges would result in an invalid document structure, a 400 bad request error is returned.',
  },
)

export type ReplaceNamedRangeContentRequest = Static<typeof ReplaceNamedRangeContentRequestSchema>

export const UnmergeTableCellsRequestSchema = Type.Object(
  { tableRange: Type.Optional(TableRangeSchema) },
  { ref: 'UnmergeTableCellsRequest', description: 'Unmerges cells in a Table.' },
)

export type UnmergeTableCellsRequest = Static<typeof UnmergeTableCellsRequestSchema>

export const DocumentStyleSchema = Type.Object(
  {
    background: Type.Optional(BackgroundSchema),
    defaultFooterId: Type.Optional(
      Type.String({
        description:
          "The ID of the default footer. If not set, there's no default footer. This property is read-only.",
      }),
    ),
    defaultHeaderId: Type.Optional(
      Type.String({
        description:
          "The ID of the default header. If not set, there's no default header. This property is read-only.",
      }),
    ),
    evenPageFooterId: Type.Optional(
      Type.String({
        description:
          "The ID of the footer used only for even pages. The value of use_even_page_header_footer determines whether to use the default_footer_id or this value for the footer on even pages. If not set, there's no even page footer. This property is read-only.",
      }),
    ),
    evenPageHeaderId: Type.Optional(
      Type.String({
        description:
          "The ID of the header used only for even pages. The value of use_even_page_header_footer determines whether to use the default_header_id or this value for the header on even pages. If not set, there's no even page header. This property is read-only.",
      }),
    ),
    firstPageFooterId: Type.Optional(
      Type.String({
        description:
          "The ID of the footer used only for the first page. If not set then a unique footer for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_footer_id or this value for the footer on the first page. If not set, there's no first page footer. This property is read-only.",
      }),
    ),
    firstPageHeaderId: Type.Optional(
      Type.String({
        description:
          "The ID of the header used only for the first page. If not set then a unique header for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_header_id or this value for the header on the first page. If not set, there's no first page header. This property is read-only.",
      }),
    ),
    flipPageOrientation: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether to flip the dimensions of the page_size, which allows changing the page orientation between portrait and landscape.',
      }),
    ),
    marginBottom: Type.Optional(DimensionSchema),
    marginFooter: Type.Optional(DimensionSchema),
    marginHeader: Type.Optional(DimensionSchema),
    marginLeft: Type.Optional(DimensionSchema),
    marginRight: Type.Optional(DimensionSchema),
    marginTop: Type.Optional(DimensionSchema),
    pageNumberStart: Type.Optional(
      Type.Integer({
        description: 'The page number from which to start counting the number of pages.',
      }),
    ),
    pageSize: Type.Optional(SizeSchema),
    useCustomHeaderFooterMargins: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether DocumentStyle margin_header, SectionStyle margin_header and DocumentStyle margin_footer, SectionStyle margin_footer are respected. When false, the default values in the Docs editor for header and footer margin are used. This property is read-only.',
      }),
    ),
    useEvenPageHeaderFooter: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to use the even page header / footer IDs for the even pages.',
      }),
    ),
    useFirstPageHeaderFooter: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to use the first page header / footer IDs for the first page.',
      }),
    ),
  },
  { ref: 'DocumentStyle', description: 'The style of the document.' },
)

export type DocumentStyle = Static<typeof DocumentStyleSchema>

export const UpdateDocumentStyleRequestSchema = Type.Object(
  {
    documentStyle: Type.Optional(DocumentStyleSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `document_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the background, set `fields` to `"background"`.',
      }),
    ),
  },
  { ref: 'UpdateDocumentStyleRequest', description: 'Updates the DocumentStyle.' },
)

export type UpdateDocumentStyleRequest = Static<typeof UpdateDocumentStyleRequestSchema>

export const ParagraphBorderSchema = Type.Object(
  {
    color: Type.Optional(OptionalColorSchema),
    dashStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('DASH_STYLE_UNSPECIFIED'),
          Type.Literal('SOLID'),
          Type.Literal('DOT'),
          Type.Literal('DASH'),
        ],
        { description: 'The dash style of the border.' },
      ),
    ),
    padding: Type.Optional(DimensionSchema),
    width: Type.Optional(DimensionSchema),
  },
  { ref: 'ParagraphBorder', description: 'A border around a paragraph.' },
)

export type ParagraphBorder = Static<typeof ParagraphBorderSchema>

export const ShadingSchema = Type.Object(
  { backgroundColor: Type.Optional(OptionalColorSchema) },
  { ref: 'Shading', description: 'The shading of a paragraph.' },
)

export type Shading = Static<typeof ShadingSchema>

export const TabStopSchema = Type.Object(
  {
    alignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('TAB_STOP_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('START'),
          Type.Literal('CENTER'),
          Type.Literal('END'),
        ],
        { description: 'The alignment of this tab stop. If unset, the value defaults to START.' },
      ),
    ),
    offset: Type.Optional(DimensionSchema),
  },
  { ref: 'TabStop', description: 'A tab stop within a paragraph.' },
)

export type TabStop = Static<typeof TabStopSchema>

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
    avoidWidowAndOrphan: Type.Optional(
      Type.Boolean({
        description:
          'Whether to avoid widows and orphans for the paragraph. If unset, the value is inherited from the parent.',
      }),
    ),
    borderBetween: Type.Optional(ParagraphBorderSchema),
    borderBottom: Type.Optional(ParagraphBorderSchema),
    borderLeft: Type.Optional(ParagraphBorderSchema),
    borderRight: Type.Optional(ParagraphBorderSchema),
    borderTop: Type.Optional(ParagraphBorderSchema),
    direction: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_DIRECTION_UNSPECIFIED'),
          Type.Literal('LEFT_TO_RIGHT'),
          Type.Literal('RIGHT_TO_LEFT'),
        ],
        {
          description:
            'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since paragraph direction is not inherited.',
        },
      ),
    ),
    headingId: Type.Optional(
      Type.String({
        description:
          'The heading ID of the paragraph. If empty, then this paragraph is not a heading. This property is read-only.',
      }),
    ),
    indentEnd: Type.Optional(DimensionSchema),
    indentFirstLine: Type.Optional(DimensionSchema),
    indentStart: Type.Optional(DimensionSchema),
    keepLinesTogether: Type.Optional(
      Type.Boolean({
        description:
          'Whether all lines of the paragraph should be laid out on the same page or column if possible. If unset, the value is inherited from the parent.',
      }),
    ),
    keepWithNext: Type.Optional(
      Type.Boolean({
        description:
          'Whether at least a part of this paragraph should be laid out on the same page or column as the next paragraph if possible. If unset, the value is inherited from the parent.',
      }),
    ),
    lineSpacing: Type.Optional(
      Type.Number({
        description:
          'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
      }),
    ),
    namedStyleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NAMED_STYLE_TYPE_UNSPECIFIED'),
          Type.Literal('NORMAL_TEXT'),
          Type.Literal('TITLE'),
          Type.Literal('SUBTITLE'),
          Type.Literal('HEADING_1'),
          Type.Literal('HEADING_2'),
          Type.Literal('HEADING_3'),
          Type.Literal('HEADING_4'),
          Type.Literal('HEADING_5'),
          Type.Literal('HEADING_6'),
        ],
        {
          description:
            'The named style type of the paragraph. Since updating the named style type affects other properties within ParagraphStyle, the named style type is applied before the other properties are updated.',
        },
      ),
    ),
    pageBreakBefore: Type.Optional(
      Type.Boolean({
        description:
          'Whether the current paragraph should always start at the beginning of a page. If unset, the value is inherited from the parent. Attempting to update page_break_before for paragraphs in unsupported regions, including Table, Header, Footer and Footnote, can result in an invalid document state that returns a 400 bad request error.',
      }),
    ),
    shading: Type.Optional(ShadingSchema),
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
    tabStops: Type.Optional(
      Type.Array(TabStopSchema, {
        description:
          'A list of the tab stops for this paragraph. The list of tab stops is not inherited. This property is read-only.',
      }),
    ),
  },
  {
    ref: 'ParagraphStyle',
    description:
      "Styles that apply to a whole paragraph. Inherited paragraph styles are represented as unset fields in this message. A paragraph style's parent depends on where the paragraph style is defined: * The ParagraphStyle on a Paragraph inherits from the paragraph's corresponding named style type. * The ParagraphStyle on a named style inherits from the normal text named style. * The ParagraphStyle of the normal text named style inherits from the default paragraph style in the Docs editor. * The ParagraphStyle on a Paragraph element that's contained in a table may inherit its paragraph style from the table style. If the paragraph style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  },
)

export type ParagraphStyle = Static<typeof ParagraphStyleSchema>

export const UpdateParagraphStyleRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `paragraph_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph style\'s alignment property, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    paragraphStyle: Type.Optional(ParagraphStyleSchema),
    range: Type.Optional(RangeSchema),
  },
  {
    ref: 'UpdateParagraphStyleRequest',
    description: 'Update the styling of all paragraphs that overlap with the given range.',
  },
)

export type UpdateParagraphStyleRequest = Static<typeof UpdateParagraphStyleRequestSchema>

export const SectionColumnPropertiesSchema = Type.Object(
  { paddingEnd: Type.Optional(DimensionSchema), width: Type.Optional(DimensionSchema) },
  { ref: 'SectionColumnProperties', description: "Properties that apply to a section's column." },
)

export type SectionColumnProperties = Static<typeof SectionColumnPropertiesSchema>

export const SectionStyleSchema = Type.Object(
  {
    columnProperties: Type.Optional(
      Type.Array(SectionColumnPropertiesSchema, {
        description:
          "The section's columns properties. If empty, the section contains one column with the default properties in the Docs editor. A section can be updated to have no more than 3 columns. When updating this property, setting a concrete value is required. Unsetting this property will result in a 400 bad request error.",
      }),
    ),
    columnSeparatorStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('COLUMN_SEPARATOR_STYLE_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('BETWEEN_EACH_COLUMN'),
        ],
        {
          description:
            "The style of column separators. This style can be set even when there's one column in the section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
        },
      ),
    ),
    contentDirection: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_DIRECTION_UNSPECIFIED'),
          Type.Literal('LEFT_TO_RIGHT'),
          Type.Literal('RIGHT_TO_LEFT'),
        ],
        {
          description:
            'The content direction of this section. If unset, the value defaults to LEFT_TO_RIGHT. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
        },
      ),
    ),
    defaultFooterId: Type.Optional(
      Type.String({
        description:
          "The ID of the default footer. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_footer_id. This property is read-only.",
      }),
    ),
    defaultHeaderId: Type.Optional(
      Type.String({
        description:
          "The ID of the default header. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_header_id. This property is read-only.",
      }),
    ),
    evenPageFooterId: Type.Optional(
      Type.String({
        description:
          "The ID of the footer used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the footers on even pages in the section. If it is false, the footers on even pages use the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_footer_id. This property is read-only.",
      }),
    ),
    evenPageHeaderId: Type.Optional(
      Type.String({
        description:
          "The ID of the header used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the headers on even pages in the section. If it is false, the headers on even pages use the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_header_id. This property is read-only.",
      }),
    ),
    firstPageFooterId: Type.Optional(
      Type.String({
        description:
          "The ID of the footer used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the footer on the first page of the section. If it's false, the footer on the first page of the section uses the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_footer_id. This property is read-only.",
      }),
    ),
    firstPageHeaderId: Type.Optional(
      Type.String({
        description:
          "The ID of the header used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the header on the first page of the section. If it's false, the header on the first page of the section uses the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_header_id. This property is read-only.",
      }),
    ),
    flipPageOrientation: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Indicates whether to flip the dimensions of DocumentStyle's page_size for this section, which allows changing the page orientation between portrait and landscape. If unset, the value inherits from DocumentStyle's flip_page_orientation. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      }),
    ),
    marginBottom: Type.Optional(DimensionSchema),
    marginFooter: Type.Optional(DimensionSchema),
    marginHeader: Type.Optional(DimensionSchema),
    marginLeft: Type.Optional(DimensionSchema),
    marginRight: Type.Optional(DimensionSchema),
    marginTop: Type.Optional(DimensionSchema),
    pageNumberStart: Type.Optional(
      Type.Integer({
        description:
          "The page number from which to start counting the number of pages for this section. If unset, page numbering continues from the previous section. If the value is unset in the first SectionBreak, refer to DocumentStyle's page_number_start. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      }),
    ),
    sectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_TYPE_UNSPECIFIED'),
          Type.Literal('CONTINUOUS'),
          Type.Literal('NEXT_PAGE'),
        ],
        { description: 'Output only. The type of section.' },
      ),
    ),
    useFirstPageHeaderFooter: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether to use the first page header / footer IDs for the first page of the section. If unset, it inherits from DocumentStyle's use_first_page_header_footer for the first section. If the value is unset for subsequent sectors, it should be interpreted as false. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      }),
    ),
  },
  { ref: 'SectionStyle', description: 'The styling that applies to a section.' },
)

export type SectionStyle = Static<typeof SectionStyleSchema>

export const UpdateSectionStyleRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `section_style` is implied and must not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the left margin, set `fields` to `"margin_left"`.',
      }),
    ),
    range: Type.Optional(RangeSchema),
    sectionStyle: Type.Optional(SectionStyleSchema),
  },
  { ref: 'UpdateSectionStyleRequest', description: 'Updates the SectionStyle.' },
)

export type UpdateSectionStyleRequest = Static<typeof UpdateSectionStyleRequestSchema>

export const TableCellBorderSchema = Type.Object(
  {
    color: Type.Optional(OptionalColorSchema),
    dashStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('DASH_STYLE_UNSPECIFIED'),
          Type.Literal('SOLID'),
          Type.Literal('DOT'),
          Type.Literal('DASH'),
        ],
        { description: 'The dash style of the border.' },
      ),
    ),
    width: Type.Optional(DimensionSchema),
  },
  {
    ref: 'TableCellBorder',
    description:
      'A border around a table cell. Table cell borders cannot be transparent. To hide a table cell border, make its width 0.',
  },
)

export type TableCellBorder = Static<typeof TableCellBorderSchema>

export const TableCellStyleSchema = Type.Object(
  {
    backgroundColor: Type.Optional(OptionalColorSchema),
    borderBottom: Type.Optional(TableCellBorderSchema),
    borderLeft: Type.Optional(TableCellBorderSchema),
    borderRight: Type.Optional(TableCellBorderSchema),
    borderTop: Type.Optional(TableCellBorderSchema),
    columnSpan: Type.Optional(
      Type.Integer({ description: 'The column span of the cell. This property is read-only.' }),
    ),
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
            'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Docs editor.',
        },
      ),
    ),
    paddingBottom: Type.Optional(DimensionSchema),
    paddingLeft: Type.Optional(DimensionSchema),
    paddingRight: Type.Optional(DimensionSchema),
    paddingTop: Type.Optional(DimensionSchema),
    rowSpan: Type.Optional(
      Type.Integer({ description: 'The row span of the cell. This property is read-only.' }),
    ),
  },
  {
    ref: 'TableCellStyle',
    description:
      "The style of a TableCell. Inherited table cell styles are represented as unset fields in this message. A table cell style can inherit from the table's style.",
  },
)

export type TableCellStyle = Static<typeof TableCellStyleSchema>

export const UpdateTableCellStyleRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableCellStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background color, set `fields` to `"backgroundColor"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    tableCellStyle: Type.Optional(TableCellStyleSchema),
    tableRange: Type.Optional(TableRangeSchema),
    tableStartLocation: Type.Optional(LocationSchema),
  },
  {
    ref: 'UpdateTableCellStyleRequest',
    description: 'Updates the style of a range of table cells.',
  },
)

export type UpdateTableCellStyleRequest = Static<typeof UpdateTableCellStyleRequestSchema>

export const TableColumnPropertiesSchema = Type.Object(
  {
    width: Type.Optional(DimensionSchema),
    widthType: Type.Optional(
      Type.Union(
        [
          Type.Literal('WIDTH_TYPE_UNSPECIFIED'),
          Type.Literal('EVENLY_DISTRIBUTED'),
          Type.Literal('FIXED_WIDTH'),
        ],
        { description: 'The width type of the column.' },
      ),
    ),
  },
  { ref: 'TableColumnProperties', description: 'The properties of a column in a table.' },
)

export type TableColumnProperties = Static<typeof TableColumnPropertiesSchema>

export const UpdateTableColumnPropertiesRequestSchema = Type.Object(
  {
    columnIndices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The list of zero-based column indices whose property should be updated. If no indices are specified, all columns will be updated.',
      }),
    ),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"width"`.',
      }),
    ),
    tableColumnProperties: Type.Optional(TableColumnPropertiesSchema),
    tableStartLocation: Type.Optional(LocationSchema),
  },
  {
    ref: 'UpdateTableColumnPropertiesRequest',
    description: 'Updates the TableColumnProperties of columns in a table.',
  },
)

export type UpdateTableColumnPropertiesRequest = Static<
  typeof UpdateTableColumnPropertiesRequestSchema
>

export const TableRowStyleSchema = Type.Object(
  {
    minRowHeight: Type.Optional(DimensionSchema),
    preventOverflow: Type.Optional(
      Type.Boolean({
        description: 'Whether the row cannot overflow across page or column boundaries.',
      }),
    ),
    tableHeader: Type.Optional(Type.Boolean({ description: 'Whether the row is a table header.' })),
  },
  { ref: 'TableRowStyle', description: 'Styles that apply to a table row.' },
)

export type TableRowStyle = Static<typeof TableRowStyleSchema>

export const UpdateTableRowStyleRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `tableRowStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`.',
      }),
    ),
    rowIndices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The list of zero-based row indices whose style should be updated. If no indices are specified, all rows will be updated.',
      }),
    ),
    tableRowStyle: Type.Optional(TableRowStyleSchema),
    tableStartLocation: Type.Optional(LocationSchema),
  },
  {
    ref: 'UpdateTableRowStyleRequest',
    description: 'Updates the TableRowStyle of rows in a table.',
  },
)

export type UpdateTableRowStyleRequest = Static<typeof UpdateTableRowStyleRequestSchema>

export const UpdateTextStyleRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `text_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
      }),
    ),
    range: Type.Optional(RangeSchema),
    textStyle: Type.Optional(TextStyleSchema),
  },
  { ref: 'UpdateTextStyleRequest', description: 'Update the styling of text.' },
)

export type UpdateTextStyleRequest = Static<typeof UpdateTextStyleRequestSchema>

export const RequestSchema = Type.Object(
  {
    createFooter: Type.Optional(CreateFooterRequestSchema),
    createFootnote: Type.Optional(CreateFootnoteRequestSchema),
    createHeader: Type.Optional(CreateHeaderRequestSchema),
    createNamedRange: Type.Optional(CreateNamedRangeRequestSchema),
    createParagraphBullets: Type.Optional(CreateParagraphBulletsRequestSchema),
    deleteContentRange: Type.Optional(DeleteContentRangeRequestSchema),
    deleteFooter: Type.Optional(DeleteFooterRequestSchema),
    deleteHeader: Type.Optional(DeleteHeaderRequestSchema),
    deleteNamedRange: Type.Optional(DeleteNamedRangeRequestSchema),
    deleteParagraphBullets: Type.Optional(DeleteParagraphBulletsRequestSchema),
    deletePositionedObject: Type.Optional(DeletePositionedObjectRequestSchema),
    deleteTableColumn: Type.Optional(DeleteTableColumnRequestSchema),
    deleteTableRow: Type.Optional(DeleteTableRowRequestSchema),
    insertInlineImage: Type.Optional(InsertInlineImageRequestSchema),
    insertPageBreak: Type.Optional(InsertPageBreakRequestSchema),
    insertSectionBreak: Type.Optional(InsertSectionBreakRequestSchema),
    insertTable: Type.Optional(InsertTableRequestSchema),
    insertTableColumn: Type.Optional(InsertTableColumnRequestSchema),
    insertTableRow: Type.Optional(InsertTableRowRequestSchema),
    insertText: Type.Optional(InsertTextRequestSchema),
    mergeTableCells: Type.Optional(MergeTableCellsRequestSchema),
    pinTableHeaderRows: Type.Optional(PinTableHeaderRowsRequestSchema),
    replaceAllText: Type.Optional(ReplaceAllTextRequestSchema),
    replaceImage: Type.Optional(ReplaceImageRequestSchema),
    replaceNamedRangeContent: Type.Optional(ReplaceNamedRangeContentRequestSchema),
    unmergeTableCells: Type.Optional(UnmergeTableCellsRequestSchema),
    updateDocumentStyle: Type.Optional(UpdateDocumentStyleRequestSchema),
    updateParagraphStyle: Type.Optional(UpdateParagraphStyleRequestSchema),
    updateSectionStyle: Type.Optional(UpdateSectionStyleRequestSchema),
    updateTableCellStyle: Type.Optional(UpdateTableCellStyleRequestSchema),
    updateTableColumnProperties: Type.Optional(UpdateTableColumnPropertiesRequestSchema),
    updateTableRowStyle: Type.Optional(UpdateTableRowStyleRequestSchema),
    updateTextStyle: Type.Optional(UpdateTextStyleRequestSchema),
  },
  { ref: 'Request', description: 'A single update to apply to a document.' },
)

export type Request = Static<typeof RequestSchema>

export const WriteControlSchema = Type.Object(
  {
    requiredRevisionId: Type.Optional(
      Type.String({
        description:
          'The optional revision ID of the document the write request is applied to. If this is not the latest revision of the document, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.',
      }),
    ),
    targetRevisionId: Type.Optional(
      Type.String({
        description:
          "The optional target revision ID of the document the write request is applied to. If collaborator changes have occurred after the document was read using the API, the changes produced by this write request are applied against the collaborator changes. This results in a new revision of the document that incorporates both the collaborator changes and the changes in the request, with the Docs server resolving conflicting changes. When using target revision ID, the API client can be thought of as another collaborator of the document. The target revision ID can only be used to write to recent versions of a document. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 bad request error. The request should be tried again after retrieving the latest version of the document. Usually a revision ID remains valid for use as a target revision for several minutes after it's read, but for frequently edited documents this window might be shorter.",
      }),
    ),
  },
  { ref: 'WriteControl', description: 'Provides control over how write requests are executed.' },
)

export type WriteControl = Static<typeof WriteControlSchema>

export const BatchUpdateDocumentRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(RequestSchema, { description: 'A list of updates to apply to the document.' }),
    ),
    writeControl: Type.Optional(WriteControlSchema),
  },
  { ref: 'BatchUpdateDocumentRequest', description: 'Request message for BatchUpdateDocument.' },
)

export type BatchUpdateDocumentRequest = Static<typeof BatchUpdateDocumentRequestSchema>

export const CreateFooterResponseSchema = Type.Object(
  { footerId: Type.Optional(Type.String({ description: 'The ID of the created footer.' })) },
  { ref: 'CreateFooterResponse', description: 'The result of creating a footer.' },
)

export type CreateFooterResponse = Static<typeof CreateFooterResponseSchema>

export const CreateFootnoteResponseSchema = Type.Object(
  { footnoteId: Type.Optional(Type.String({ description: 'The ID of the created footnote.' })) },
  { ref: 'CreateFootnoteResponse', description: 'The result of creating a footnote.' },
)

export type CreateFootnoteResponse = Static<typeof CreateFootnoteResponseSchema>

export const CreateHeaderResponseSchema = Type.Object(
  { headerId: Type.Optional(Type.String({ description: 'The ID of the created header.' })) },
  { ref: 'CreateHeaderResponse', description: 'The result of creating a header.' },
)

export type CreateHeaderResponse = Static<typeof CreateHeaderResponseSchema>

export const CreateNamedRangeResponseSchema = Type.Object(
  {
    namedRangeId: Type.Optional(Type.String({ description: 'The ID of the created named range.' })),
  },
  { ref: 'CreateNamedRangeResponse', description: 'The result of creating a named range.' },
)

export type CreateNamedRangeResponse = Static<typeof CreateNamedRangeResponseSchema>

export const InsertInlineImageResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The ID of the created InlineObject.' })) },
  { ref: 'InsertInlineImageResponse', description: 'The result of inserting an inline image.' },
)

export type InsertInlineImageResponse = Static<typeof InsertInlineImageResponseSchema>

export const InsertInlineSheetsChartResponseSchema = Type.Object(
  { objectId: Type.Optional(Type.String({ description: 'The object ID of the inserted chart.' })) },
  {
    ref: 'InsertInlineSheetsChartResponse',
    description: 'The result of inserting an embedded Google Sheets chart.',
  },
)

export type InsertInlineSheetsChartResponse = Static<typeof InsertInlineSheetsChartResponseSchema>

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
    createFooter: Type.Optional(CreateFooterResponseSchema),
    createFootnote: Type.Optional(CreateFootnoteResponseSchema),
    createHeader: Type.Optional(CreateHeaderResponseSchema),
    createNamedRange: Type.Optional(CreateNamedRangeResponseSchema),
    insertInlineImage: Type.Optional(InsertInlineImageResponseSchema),
    insertInlineSheetsChart: Type.Optional(InsertInlineSheetsChartResponseSchema),
    replaceAllText: Type.Optional(ReplaceAllTextResponseSchema),
  },
  { ref: 'Response', description: 'A single response from an update.' },
)

export type Response = Static<typeof ResponseSchema>

export const BatchUpdateDocumentResponseSchema = Type.Object(
  {
    documentId: Type.Optional(
      Type.String({ description: 'The ID of the document to which the updates were applied to.' }),
    ),
    replies: Type.Optional(
      Type.Array(ResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
      }),
    ),
    writeControl: Type.Optional(WriteControlSchema),
  },
  {
    ref: 'BatchUpdateDocumentResponse',
    description: 'Response message from a BatchUpdateDocument request.',
  },
)

export type BatchUpdateDocumentResponse = Static<typeof BatchUpdateDocumentResponseSchema>

export const BulletSchema = Type.Object(
  {
    listId: Type.Optional(
      Type.String({ description: 'The ID of the list this paragraph belongs to.' }),
    ),
    nestingLevel: Type.Optional(
      Type.Integer({ description: 'The nesting level of this paragraph in the list.' }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  { ref: 'Bullet', description: 'Describes the bullet of a paragraph.' },
)

export type Bullet = Static<typeof BulletSchema>

export const ColumnBreakSchema = Type.Object(
  {
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The suggested insertion IDs. A ColumnBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description:
          'The suggested text style changes to this ColumnBreak, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'ColumnBreak',
    description:
      'A ParagraphElement representing a column break. A column break makes the subsequent text start at the top of the next column.',
  },
)

export type ColumnBreak = Static<typeof ColumnBreakSchema>

export const EquationSchema = Type.Object(
  {
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The suggested insertion IDs. An Equation may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
  },
  { ref: 'Equation', description: 'A ParagraphElement representing an equation.' },
)

export type Equation = Static<typeof EquationSchema>

export const FootnoteReferenceSchema = Type.Object(
  {
    footnoteId: Type.Optional(
      Type.String({
        description: 'The ID of the footnote that contains the content of this footnote reference.',
      }),
    ),
    footnoteNumber: Type.Optional(
      Type.String({ description: 'The rendered number of this footnote.' }),
    ),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The suggested insertion IDs. A FootnoteReference may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description:
          'The suggested text style changes to this FootnoteReference, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'FootnoteReference',
    description:
      'A ParagraphElement representing a footnote reference. A footnote reference is the inline content rendered with a number and is used to identify the footnote.',
  },
)

export type FootnoteReference = Static<typeof FootnoteReferenceSchema>

export const HorizontalRuleSchema = Type.Object(
  {
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested insertion IDs. A HorizontalRule may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description:
          'The suggested text style changes to this HorizontalRule, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  { ref: 'HorizontalRule', description: 'A ParagraphElement representing a horizontal line.' },
)

export type HorizontalRule = Static<typeof HorizontalRuleSchema>

export const InlineObjectElementSchema = Type.Object(
  {
    inlineObjectId: Type.Optional(
      Type.String({ description: 'The ID of the InlineObject this element contains.' }),
    ),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The suggested insertion IDs. An InlineObjectElement may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description:
          'The suggested text style changes to this InlineObject, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  { ref: 'InlineObjectElement', description: 'A ParagraphElement that contains an InlineObject.' },
)

export type InlineObjectElement = Static<typeof InlineObjectElementSchema>

export const PageBreakSchema = Type.Object(
  {
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The suggested insertion IDs. A PageBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this PageBreak, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'PageBreak',
    description:
      'A ParagraphElement representing a page break. A page break makes the subsequent text start at the top of the next page.',
  },
)

export type PageBreak = Static<typeof PageBreakSchema>

export const PersonPropertiesSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'Output only. The email address linked to this Person. This field is always present.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The name of the person if it's displayed in the link text instead of the person's email address.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'PersonProperties', description: 'Properties specific to a linked Person.' },
)

export type PersonProperties = Static<typeof PersonPropertiesSchema>

export const PersonSchema = Type.Object(
  {
    personId: Type.Optional(
      Type.String({ description: 'Output only. The unique ID of this link.', readOnly: true }),
    ),
    personProperties: Type.Optional(PersonPropertiesSchema),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "IDs for suggestions that remove this person link from the document. A Person might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "IDs for suggestions that insert this person link into the document. A Person might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this Person, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'Person',
    description:
      "A person or email address mentioned in a document. These mentions behave as a single, immutable element containing the person's name or email address.",
  },
)

export type Person = Static<typeof PersonSchema>

export const RichLinkPropertiesSchema = Type.Object(
  {
    mimeType: Type.Optional(
      Type.String({
        description:
          "Output only. The [MIME type](https://developers.google.com/drive/api/v3/mime-types) of the RichLink, if there's one (for example, when it's a file in Drive).",
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Output only. The title of the RichLink as displayed in the link. This title matches the title of the linked resource at the time of the insertion or last update of the link. This field is always present.',
        readOnly: true,
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description: 'Output only. The URI to the RichLink. This is always present.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'RichLinkProperties', description: 'Properties specific to a RichLink.' },
)

export type RichLinkProperties = Static<typeof RichLinkPropertiesSchema>

export const RichLinkSchema = Type.Object(
  {
    richLinkId: Type.Optional(
      Type.String({ description: 'Output only. The ID of this link.', readOnly: true }),
    ),
    richLinkProperties: Type.Optional(RichLinkPropertiesSchema),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "IDs for suggestions that remove this link from the document. A RichLink might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "IDs for suggestions that insert this link into the document. A RichLink might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this RichLink, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'RichLink',
    description:
      'A link to a Google resource (such as a file in Drive, a YouTube video, or a Calendar event).',
  },
)

export type RichLink = Static<typeof RichLinkSchema>

export const TextRunSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'The text of this run. Any non-text elements in the run are replaced with the Unicode character U+E907.',
      }),
    ),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The suggested insertion IDs. A TextRun may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
    suggestedTextStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedTextStyleSchema, {
        description: 'The suggested text style changes to this run, keyed by suggestion ID.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'TextRun',
    description: 'A ParagraphElement that represents a run of text that all has the same styling.',
  },
)

export type TextRun = Static<typeof TextRunSchema>

export const ParagraphElementSchema = Type.Object(
  {
    autoText: Type.Optional(AutoTextSchema),
    columnBreak: Type.Optional(ColumnBreakSchema),
    endIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-base end index of this paragraph element, exclusive, in UTF-16 code units.',
      }),
    ),
    equation: Type.Optional(EquationSchema),
    footnoteReference: Type.Optional(FootnoteReferenceSchema),
    horizontalRule: Type.Optional(HorizontalRuleSchema),
    inlineObjectElement: Type.Optional(InlineObjectElementSchema),
    pageBreak: Type.Optional(PageBreakSchema),
    person: Type.Optional(PersonSchema),
    richLink: Type.Optional(RichLinkSchema),
    startIndex: Type.Optional(
      Type.Integer({
        description: 'The zero-based start index of this paragraph element, in UTF-16 code units.',
      }),
    ),
    textRun: Type.Optional(TextRunSchema),
  },
  {
    ref: 'ParagraphElement',
    description: 'A ParagraphElement describes content within a Paragraph.',
  },
)

export type ParagraphElement = Static<typeof ParagraphElementSchema>

export const BulletSuggestionStateSchema = Type.Object(
  {
    listIdSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to the list_id.' }),
    ),
    nestingLevelSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to the nesting_level.',
      }),
    ),
    textStyleSuggestionState: Type.Optional(TextStyleSuggestionStateSchema),
  },
  {
    ref: 'BulletSuggestionState',
    description:
      "A mask that indicates which of the fields on the base Bullet have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type BulletSuggestionState = Static<typeof BulletSuggestionStateSchema>

export const SuggestedBulletSchema = Type.Object(
  {
    bullet: Type.Optional(BulletSchema),
    bulletSuggestionState: Type.Optional(BulletSuggestionStateSchema),
  },
  { ref: 'SuggestedBullet', description: 'A suggested change to a Bullet.' },
)

export type SuggestedBullet = Static<typeof SuggestedBulletSchema>

export const ShadingSuggestionStateSchema = Type.Object(
  {
    backgroundColorSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to the Shading.' }),
    ),
  },
  {
    ref: 'ShadingSuggestionState',
    description:
      "A mask that indicates which of the fields on the base Shading have been changed in this suggested change. For any field set to true, there's a new suggested value.",
  },
)

export type ShadingSuggestionState = Static<typeof ShadingSuggestionStateSchema>

export const ParagraphStyleSuggestionStateSchema = Type.Object(
  {
    alignmentSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to alignment.' }),
    ),
    avoidWidowAndOrphanSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to avoid_widow_and_orphan.',
      }),
    ),
    borderBetweenSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_between.' }),
    ),
    borderBottomSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_bottom.' }),
    ),
    borderLeftSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_left.' }),
    ),
    borderRightSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_right.' }),
    ),
    borderTopSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_top.' }),
    ),
    directionSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to direction.' }),
    ),
    headingIdSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to heading_id.' }),
    ),
    indentEndSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to indent_end.' }),
    ),
    indentFirstLineSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to indent_first_line.',
      }),
    ),
    indentStartSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to indent_start.' }),
    ),
    keepLinesTogetherSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to keep_lines_together.',
      }),
    ),
    keepWithNextSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to keep_with_next.' }),
    ),
    lineSpacingSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to line_spacing.' }),
    ),
    namedStyleTypeSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to named_style_type.',
      }),
    ),
    pageBreakBeforeSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to page_break_before.',
      }),
    ),
    shadingSuggestionState: Type.Optional(ShadingSuggestionStateSchema),
    spaceAboveSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to space_above.' }),
    ),
    spaceBelowSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to space_below.' }),
    ),
    spacingModeSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to spacing_mode.' }),
    ),
  },
  {
    ref: 'ParagraphStyleSuggestionState',
    description:
      "A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type ParagraphStyleSuggestionState = Static<typeof ParagraphStyleSuggestionStateSchema>

export const SuggestedParagraphStyleSchema = Type.Object(
  {
    paragraphStyle: Type.Optional(ParagraphStyleSchema),
    paragraphStyleSuggestionState: Type.Optional(ParagraphStyleSuggestionStateSchema),
  },
  { ref: 'SuggestedParagraphStyle', description: 'A suggested change to a ParagraphStyle.' },
)

export type SuggestedParagraphStyle = Static<typeof SuggestedParagraphStyleSchema>

export const ObjectReferencesSchema = Type.Object(
  { objectIds: Type.Optional(Type.Array(Type.String(), { description: 'The object IDs.' })) },
  { ref: 'ObjectReferences', description: 'A collection of object IDs.' },
)

export type ObjectReferences = Static<typeof ObjectReferencesSchema>

export const ParagraphSchema = Type.Object(
  {
    bullet: Type.Optional(BulletSchema),
    elements: Type.Optional(
      Type.Array(ParagraphElementSchema, {
        description: 'The content of the paragraph, broken down into its component parts.',
      }),
    ),
    paragraphStyle: Type.Optional(ParagraphStyleSchema),
    positionedObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the positioned objects tethered to this paragraph.',
      }),
    ),
    suggestedBulletChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedBulletSchema, {
        description: "The suggested changes to this paragraph's bullet.",
      }),
    ),
    suggestedParagraphStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedParagraphStyleSchema, {
        description:
          'The suggested paragraph style changes to this paragraph, keyed by suggestion ID.',
      }),
    ),
    suggestedPositionedObjectIds: Type.Optional(
      Type.Record(Type.String(), ObjectReferencesSchema, {
        description:
          'The IDs of the positioned objects suggested to be attached to this paragraph, keyed by suggestion ID.',
      }),
    ),
  },
  {
    ref: 'Paragraph',
    description:
      "A StructuralElement representing a paragraph. A paragraph is a range of content that's terminated with a newline character.",
  },
)

export type Paragraph = Static<typeof ParagraphSchema>

export const SectionBreakSchema = Type.Object(
  {
    sectionStyle: Type.Optional(SectionStyleSchema),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The suggested insertion IDs. A SectionBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
      }),
    ),
  },
  {
    ref: 'SectionBreak',
    description:
      'A StructuralElement representing a section break. A section is a range of content that has the same SectionStyle. A section break represents the start of a new section, and the section style applies to the section after the section break. The document body always begins with a section break.',
  },
)

export type SectionBreak = Static<typeof SectionBreakSchema>

export const TableRowStyleSuggestionStateSchema = Type.Object(
  {
    minRowHeightSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to min_row_height.' }),
    ),
  },
  {
    ref: 'TableRowStyleSuggestionState',
    description:
      "A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type TableRowStyleSuggestionState = Static<typeof TableRowStyleSuggestionStateSchema>

export const SuggestedTableRowStyleSchema = Type.Object(
  {
    tableRowStyle: Type.Optional(TableRowStyleSchema),
    tableRowStyleSuggestionState: Type.Optional(TableRowStyleSuggestionStateSchema),
  },
  { ref: 'SuggestedTableRowStyle', description: 'A suggested change to a TableRowStyle.' },
)

export type SuggestedTableRowStyle = Static<typeof SuggestedTableRowStyleSchema>

export const TableCellStyleSuggestionStateSchema = Type.Object(
  {
    backgroundColorSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to background_color.',
      }),
    ),
    borderBottomSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_bottom.' }),
    ),
    borderLeftSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_left.' }),
    ),
    borderRightSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_right.' }),
    ),
    borderTopSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to border_top.' }),
    ),
    columnSpanSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to column_span.' }),
    ),
    contentAlignmentSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to content_alignment.',
      }),
    ),
    paddingBottomSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to padding_bottom.' }),
    ),
    paddingLeftSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to padding_left.' }),
    ),
    paddingRightSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to padding_right.' }),
    ),
    paddingTopSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to padding_top.' }),
    ),
    rowSpanSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to row_span.' }),
    ),
  },
  {
    ref: 'TableCellStyleSuggestionState',
    description:
      "A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type TableCellStyleSuggestionState = Static<typeof TableCellStyleSuggestionStateSchema>

export const SuggestedTableCellStyleSchema = Type.Object(
  {
    tableCellStyle: Type.Optional(TableCellStyleSchema),
    tableCellStyleSuggestionState: Type.Optional(TableCellStyleSuggestionStateSchema),
  },
  { ref: 'SuggestedTableCellStyle', description: 'A suggested change to a TableCellStyle.' },
)

export type SuggestedTableCellStyle = Static<typeof SuggestedTableCellStyleSchema>

export const TableStyleSchema = Type.Object(
  {
    tableColumnProperties: Type.Optional(
      Type.Array(TableColumnPropertiesSchema, {
        description:
          "The properties of each column. Note that in Docs, tables contain rows and rows contain cells, similar to HTML. So the properties for a row can be found on the row's table_row_style.",
      }),
    ),
  },
  { ref: 'TableStyle', description: 'Styles that apply to a table.' },
)

export type TableStyle = Static<typeof TableStyleSchema>

export const StructuralElementSchema = Type.Cyclic(
  {
    TableOfContentsSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the table of contents.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
          }),
        ),
      },
      { description: 'A StructuralElement representing a table of contents.' },
    ),
    TableCellSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the cell.',
          }),
        ),
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this cell, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableCellStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableCellStyleSchema, {
            description: 'The suggested changes to the table cell style, keyed by suggestion ID.',
          }),
        ),
        tableCellStyle: Type.Optional(TableCellStyleSchema),
      },
      { description: 'The contents and style of a cell in a Table.' },
    ),
    TableRowSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this row, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this row, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableRowStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableRowStyleSchema, {
            description: 'The suggested style changes to this row, keyed by suggestion ID.',
          }),
        ),
        tableCells: Type.Optional(
          Type.Array(Type.Ref('TableCellSchema'), {
            description:
              "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
          }),
        ),
        tableRowStyle: Type.Optional(TableRowStyleSchema),
      },
      { description: 'The contents and style of a row in a Table.' },
    ),
    TableSchema: Type.Object(
      {
        columns: Type.Optional(
          Type.Integer({
            description:
              "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
          }),
        ),
        rows: Type.Optional(Type.Integer({ description: 'Number of rows in the table.' })),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        tableRows: Type.Optional(
          Type.Array(Type.Ref('TableRowSchema'), {
            description: 'The contents and style of each row.',
          }),
        ),
        tableStyle: Type.Optional(TableStyleSchema),
      },
      { description: 'A StructuralElement representing a table.' },
    ),
    StructuralElementSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
          }),
        ),
        paragraph: Type.Optional(ParagraphSchema),
        sectionBreak: Type.Optional(SectionBreakSchema),
        startIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based start index of this structural element, in UTF-16 code units.',
          }),
        ),
        table: Type.Optional(
          Type.Ref('TableSchema', { description: 'A table type of structural element.' }),
        ),
        tableOfContents: Type.Optional(
          Type.Ref('TableOfContentsSchema', {
            description: 'A table of contents type of structural element.',
          }),
        ),
      },
      {
        description:
          'A StructuralElement describes content that provides structure to the document.',
      },
    ),
  },
  'StructuralElementSchema',
  { ref: 'StructuralElement' },
)

export type StructuralElement = Static<typeof StructuralElementSchema>

export const TableSchema = Type.Cyclic(
  {
    TableOfContentsSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the table of contents.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
          }),
        ),
      },
      { description: 'A StructuralElement representing a table of contents.' },
    ),
    TableCellSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the cell.',
          }),
        ),
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this cell, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableCellStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableCellStyleSchema, {
            description: 'The suggested changes to the table cell style, keyed by suggestion ID.',
          }),
        ),
        tableCellStyle: Type.Optional(TableCellStyleSchema),
      },
      { description: 'The contents and style of a cell in a Table.' },
    ),
    TableRowSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this row, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this row, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableRowStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableRowStyleSchema, {
            description: 'The suggested style changes to this row, keyed by suggestion ID.',
          }),
        ),
        tableCells: Type.Optional(
          Type.Array(Type.Ref('TableCellSchema'), {
            description:
              "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
          }),
        ),
        tableRowStyle: Type.Optional(TableRowStyleSchema),
      },
      { description: 'The contents and style of a row in a Table.' },
    ),
    StructuralElementSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
          }),
        ),
        paragraph: Type.Optional(ParagraphSchema),
        sectionBreak: Type.Optional(SectionBreakSchema),
        startIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based start index of this structural element, in UTF-16 code units.',
          }),
        ),
        table: Type.Optional(
          Type.Ref('TableSchema', { description: 'A table type of structural element.' }),
        ),
        tableOfContents: Type.Optional(
          Type.Ref('TableOfContentsSchema', {
            description: 'A table of contents type of structural element.',
          }),
        ),
      },
      {
        description:
          'A StructuralElement describes content that provides structure to the document.',
      },
    ),
    TableSchema: Type.Object(
      {
        columns: Type.Optional(
          Type.Integer({
            description:
              "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
          }),
        ),
        rows: Type.Optional(Type.Integer({ description: 'Number of rows in the table.' })),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        tableRows: Type.Optional(
          Type.Array(Type.Ref('TableRowSchema'), {
            description: 'The contents and style of each row.',
          }),
        ),
        tableStyle: Type.Optional(TableStyleSchema),
      },
      { description: 'A StructuralElement representing a table.' },
    ),
  },
  'TableSchema',
  { ref: 'Table' },
)

export type Table = Static<typeof TableSchema>

export const TableRowSchema = Type.Cyclic(
  {
    TableOfContentsSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the table of contents.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
          }),
        ),
      },
      { description: 'A StructuralElement representing a table of contents.' },
    ),
    TableCellSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the cell.',
          }),
        ),
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this cell, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableCellStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableCellStyleSchema, {
            description: 'The suggested changes to the table cell style, keyed by suggestion ID.',
          }),
        ),
        tableCellStyle: Type.Optional(TableCellStyleSchema),
      },
      { description: 'The contents and style of a cell in a Table.' },
    ),
    TableSchema: Type.Object(
      {
        columns: Type.Optional(
          Type.Integer({
            description:
              "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
          }),
        ),
        rows: Type.Optional(Type.Integer({ description: 'Number of rows in the table.' })),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        tableRows: Type.Optional(
          Type.Array(Type.Ref('TableRowSchema'), {
            description: 'The contents and style of each row.',
          }),
        ),
        tableStyle: Type.Optional(TableStyleSchema),
      },
      { description: 'A StructuralElement representing a table.' },
    ),
    StructuralElementSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
          }),
        ),
        paragraph: Type.Optional(ParagraphSchema),
        sectionBreak: Type.Optional(SectionBreakSchema),
        startIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based start index of this structural element, in UTF-16 code units.',
          }),
        ),
        table: Type.Optional(
          Type.Ref('TableSchema', { description: 'A table type of structural element.' }),
        ),
        tableOfContents: Type.Optional(
          Type.Ref('TableOfContentsSchema', {
            description: 'A table of contents type of structural element.',
          }),
        ),
      },
      {
        description:
          'A StructuralElement describes content that provides structure to the document.',
      },
    ),
    TableRowSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this row, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this row, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableRowStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableRowStyleSchema, {
            description: 'The suggested style changes to this row, keyed by suggestion ID.',
          }),
        ),
        tableCells: Type.Optional(
          Type.Array(Type.Ref('TableCellSchema'), {
            description:
              "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
          }),
        ),
        tableRowStyle: Type.Optional(TableRowStyleSchema),
      },
      { description: 'The contents and style of a row in a Table.' },
    ),
  },
  'TableRowSchema',
  { ref: 'TableRow' },
)

export type TableRow = Static<typeof TableRowSchema>

export const TableCellSchema = Type.Cyclic(
  {
    TableOfContentsSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the table of contents.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
          }),
        ),
      },
      { description: 'A StructuralElement representing a table of contents.' },
    ),
    TableRowSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this row, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this row, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableRowStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableRowStyleSchema, {
            description: 'The suggested style changes to this row, keyed by suggestion ID.',
          }),
        ),
        tableCells: Type.Optional(
          Type.Array(Type.Ref('TableCellSchema'), {
            description:
              "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
          }),
        ),
        tableRowStyle: Type.Optional(TableRowStyleSchema),
      },
      { description: 'The contents and style of a row in a Table.' },
    ),
    TableSchema: Type.Object(
      {
        columns: Type.Optional(
          Type.Integer({
            description:
              "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
          }),
        ),
        rows: Type.Optional(Type.Integer({ description: 'Number of rows in the table.' })),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        tableRows: Type.Optional(
          Type.Array(Type.Ref('TableRowSchema'), {
            description: 'The contents and style of each row.',
          }),
        ),
        tableStyle: Type.Optional(TableStyleSchema),
      },
      { description: 'A StructuralElement representing a table.' },
    ),
    StructuralElementSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
          }),
        ),
        paragraph: Type.Optional(ParagraphSchema),
        sectionBreak: Type.Optional(SectionBreakSchema),
        startIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based start index of this structural element, in UTF-16 code units.',
          }),
        ),
        table: Type.Optional(
          Type.Ref('TableSchema', { description: 'A table type of structural element.' }),
        ),
        tableOfContents: Type.Optional(
          Type.Ref('TableOfContentsSchema', {
            description: 'A table of contents type of structural element.',
          }),
        ),
      },
      {
        description:
          'A StructuralElement describes content that provides structure to the document.',
      },
    ),
    TableCellSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the cell.',
          }),
        ),
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this cell, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableCellStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableCellStyleSchema, {
            description: 'The suggested changes to the table cell style, keyed by suggestion ID.',
          }),
        ),
        tableCellStyle: Type.Optional(TableCellStyleSchema),
      },
      { description: 'The contents and style of a cell in a Table.' },
    ),
  },
  'TableCellSchema',
  { ref: 'TableCell' },
)

export type TableCell = Static<typeof TableCellSchema>

export const TableOfContentsSchema = Type.Cyclic(
  {
    TableCellSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the cell.',
          }),
        ),
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this cell, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableCellStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableCellStyleSchema, {
            description: 'The suggested changes to the table cell style, keyed by suggestion ID.',
          }),
        ),
        tableCellStyle: Type.Optional(TableCellStyleSchema),
      },
      { description: 'The contents and style of a cell in a Table.' },
    ),
    TableRowSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based end index of this row, exclusive, in UTF-16 code units.',
          }),
        ),
        startIndex: Type.Optional(
          Type.Integer({
            description: 'The zero-based start index of this row, in UTF-16 code units.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        suggestedTableRowStyleChanges: Type.Optional(
          Type.Record(Type.String(), SuggestedTableRowStyleSchema, {
            description: 'The suggested style changes to this row, keyed by suggestion ID.',
          }),
        ),
        tableCells: Type.Optional(
          Type.Array(Type.Ref('TableCellSchema'), {
            description:
              "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
          }),
        ),
        tableRowStyle: Type.Optional(TableRowStyleSchema),
      },
      { description: 'The contents and style of a row in a Table.' },
    ),
    TableSchema: Type.Object(
      {
        columns: Type.Optional(
          Type.Integer({
            description:
              "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
          }),
        ),
        rows: Type.Optional(Type.Integer({ description: 'Number of rows in the table.' })),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          }),
        ),
        tableRows: Type.Optional(
          Type.Array(Type.Ref('TableRowSchema'), {
            description: 'The contents and style of each row.',
          }),
        ),
        tableStyle: Type.Optional(TableStyleSchema),
      },
      { description: 'A StructuralElement representing a table.' },
    ),
    StructuralElementSchema: Type.Object(
      {
        endIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
          }),
        ),
        paragraph: Type.Optional(ParagraphSchema),
        sectionBreak: Type.Optional(SectionBreakSchema),
        startIndex: Type.Optional(
          Type.Integer({
            description:
              'The zero-based start index of this structural element, in UTF-16 code units.',
          }),
        ),
        table: Type.Optional(
          Type.Ref('TableSchema', { description: 'A table type of structural element.' }),
        ),
        tableOfContents: Type.Optional(
          Type.Ref('TableOfContentsSchema', {
            description: 'A table of contents type of structural element.',
          }),
        ),
      },
      {
        description:
          'A StructuralElement describes content that provides structure to the document.',
      },
    ),
    TableOfContentsSchema: Type.Object(
      {
        content: Type.Optional(
          Type.Array(Type.Ref('StructuralElementSchema'), {
            description: 'The content of the table of contents.',
          }),
        ),
        suggestedDeletionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          }),
        ),
        suggestedInsertionIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
          }),
        ),
      },
      { description: 'A StructuralElement representing a table of contents.' },
    ),
  },
  'TableOfContentsSchema',
  { ref: 'TableOfContents' },
)

export type TableOfContents = Static<typeof TableOfContentsSchema>

export const BodySchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(StructuralElementSchema, {
        description: "The contents of the body. The indexes for the body's content begin at zero.",
      }),
    ),
  },
  {
    ref: 'Body',
    description:
      'The document body. The body typically contains the full document contents except for headers, footers, and footnotes.',
  },
)

export type Body = Static<typeof BodySchema>

export const CropPropertiesSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({
        description:
          'The clockwise rotation angle of the crop rectangle around its center, in radians. Rotation is applied after the offsets.',
      }),
    ),
    offsetBottom: Type.Optional(
      Type.Number({
        description:
          "The offset specifies how far inwards the bottom edge of the crop rectangle is from the bottom edge of the original content as a fraction of the original content's height.",
      }),
    ),
    offsetLeft: Type.Optional(
      Type.Number({
        description:
          "The offset specifies how far inwards the left edge of the crop rectangle is from the left edge of the original content as a fraction of the original content's width.",
      }),
    ),
    offsetRight: Type.Optional(
      Type.Number({
        description:
          "The offset specifies how far inwards the right edge of the crop rectangle is from the right edge of the original content as a fraction of the original content's width.",
      }),
    ),
    offsetTop: Type.Optional(
      Type.Number({
        description:
          "The offset specifies how far inwards the top edge of the crop rectangle is from the top edge of the original content as a fraction of the original content's height.",
      }),
    ),
  },
  {
    ref: 'CropProperties',
    description:
      "The crop properties of an image. The crop rectangle is represented using fractional offsets from the original content's 4 edges. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the image's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the image's original bounding rectangle. - If all offsets and rotation angle are 0, the image is not cropped.",
  },
)

export type CropProperties = Static<typeof CropPropertiesSchema>

export const CropPropertiesSuggestionStateSchema = Type.Object(
  {
    angleSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to angle.' }),
    ),
    offsetBottomSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to offset_bottom.' }),
    ),
    offsetLeftSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to offset_left.' }),
    ),
    offsetRightSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to offset_right.' }),
    ),
    offsetTopSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to offset_top.' }),
    ),
  },
  {
    ref: 'CropPropertiesSuggestionState',
    description:
      "A mask that indicates which of the fields on the base CropProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type CropPropertiesSuggestionState = Static<typeof CropPropertiesSuggestionStateSchema>

export const FooterSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(StructuralElementSchema, {
        description:
          "The contents of the footer. The indexes for a footer's content begin at zero.",
      }),
    ),
    footerId: Type.Optional(Type.String({ description: 'The ID of the footer.' })),
  },
  { ref: 'Footer', description: 'A document footer.' },
)

export type Footer = Static<typeof FooterSchema>

export const FootnoteSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(StructuralElementSchema, {
        description:
          "The contents of the footnote. The indexes for a footnote's content begin at zero.",
      }),
    ),
    footnoteId: Type.Optional(Type.String({ description: 'The ID of the footnote.' })),
  },
  { ref: 'Footnote', description: 'A document footnote.' },
)

export type Footnote = Static<typeof FootnoteSchema>

export const HeaderSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(StructuralElementSchema, {
        description:
          "The contents of the header. The indexes for a header's content begin at zero.",
      }),
    ),
    headerId: Type.Optional(Type.String({ description: 'The ID of the header.' })),
  },
  { ref: 'Header', description: 'A document header.' },
)

export type Header = Static<typeof HeaderSchema>

export const EmbeddedDrawingPropertiesSchema = Type.Object(
  {},
  {
    ref: 'EmbeddedDrawingProperties',
    description:
      "The properties of an embedded drawing and used to differentiate the object type. An embedded drawing is one that's created and edited within a document. Note that extensive details are not supported.",
  },
)

export type EmbeddedDrawingProperties = Static<typeof EmbeddedDrawingPropertiesSchema>

export const EmbeddedObjectBorderSchema = Type.Object(
  {
    color: Type.Optional(OptionalColorSchema),
    dashStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('DASH_STYLE_UNSPECIFIED'),
          Type.Literal('SOLID'),
          Type.Literal('DOT'),
          Type.Literal('DASH'),
        ],
        { description: 'The dash style of the border.' },
      ),
    ),
    propertyState: Type.Optional(
      Type.Union([Type.Literal('RENDERED'), Type.Literal('NOT_RENDERED')], {
        description: 'The property state of the border property.',
      }),
    ),
    width: Type.Optional(DimensionSchema),
  },
  { ref: 'EmbeddedObjectBorder', description: 'A border around an EmbeddedObject.' },
)

export type EmbeddedObjectBorder = Static<typeof EmbeddedObjectBorderSchema>

export const ImagePropertiesSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Number({ description: 'The clockwise rotation angle of the image, in radians.' }),
    ),
    brightness: Type.Optional(
      Type.Number({
        description:
          'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
      }),
    ),
    contentUri: Type.Optional(
      Type.String({
        description:
          "A URI to the image with a default lifetime of 30 minutes. This URI is tagged with the account of the requester. Anyone with the URI effectively accesses the image as the original requester. Access to the image may be lost if the document's sharing settings change.",
      }),
    ),
    contrast: Type.Optional(
      Type.Number({
        description:
          'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
      }),
    ),
    cropProperties: Type.Optional(CropPropertiesSchema),
    sourceUri: Type.Optional(
      Type.String({
        description:
          'The source URI is the URI used to insert the image. The source URI can be empty.',
      }),
    ),
    transparency: Type.Optional(
      Type.Number({
        description:
          'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means transparent.',
      }),
    ),
  },
  { ref: 'ImageProperties', description: 'The properties of an image.' },
)

export type ImageProperties = Static<typeof ImagePropertiesSchema>

export const SheetsChartReferenceSchema = Type.Object(
  {
    chartId: Type.Optional(
      Type.Integer({
        description:
          "The ID of the specific chart in the Google Sheets spreadsheet that's embedded.",
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({
        description: 'The ID of the Google Sheets spreadsheet that contains the source chart.',
      }),
    ),
  },
  {
    ref: 'SheetsChartReference',
    description: 'A reference to a linked chart embedded from Google Sheets.',
  },
)

export type SheetsChartReference = Static<typeof SheetsChartReferenceSchema>

export const LinkedContentReferenceSchema = Type.Object(
  { sheetsChartReference: Type.Optional(SheetsChartReferenceSchema) },
  {
    ref: 'LinkedContentReference',
    description: 'A reference to the external linked source content.',
  },
)

export type LinkedContentReference = Static<typeof LinkedContentReferenceSchema>

export const EmbeddedObjectSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The description of the embedded object. The `title` and `description` are both combined to display alt text.',
      }),
    ),
    embeddedDrawingProperties: Type.Optional(EmbeddedDrawingPropertiesSchema),
    embeddedObjectBorder: Type.Optional(EmbeddedObjectBorderSchema),
    imageProperties: Type.Optional(ImagePropertiesSchema),
    linkedContentReference: Type.Optional(LinkedContentReferenceSchema),
    marginBottom: Type.Optional(DimensionSchema),
    marginLeft: Type.Optional(DimensionSchema),
    marginRight: Type.Optional(DimensionSchema),
    marginTop: Type.Optional(DimensionSchema),
    size: Type.Optional(SizeSchema),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the embedded object. The `title` and `description` are both combined to display alt text.',
      }),
    ),
  },
  { ref: 'EmbeddedObject', description: 'An embedded object in the document.' },
)

export type EmbeddedObject = Static<typeof EmbeddedObjectSchema>

export const InlineObjectPropertiesSchema = Type.Object(
  { embeddedObject: Type.Optional(EmbeddedObjectSchema) },
  { ref: 'InlineObjectProperties', description: 'Properties of an InlineObject.' },
)

export type InlineObjectProperties = Static<typeof InlineObjectPropertiesSchema>

export const EmbeddedDrawingPropertiesSuggestionStateSchema = Type.Object(
  {},
  {
    ref: 'EmbeddedDrawingPropertiesSuggestionState',
    description:
      "A mask that indicates which of the fields on the base EmbeddedDrawingProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type EmbeddedDrawingPropertiesSuggestionState = Static<
  typeof EmbeddedDrawingPropertiesSuggestionStateSchema
>

export const EmbeddedObjectBorderSuggestionStateSchema = Type.Object(
  {
    colorSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to color.' }),
    ),
    dashStyleSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to dash_style.' }),
    ),
    propertyStateSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to property_state.' }),
    ),
    widthSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to width.' }),
    ),
  },
  {
    ref: 'EmbeddedObjectBorderSuggestionState',
    description:
      "A mask that indicates which of the fields on the base EmbeddedObjectBorder have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type EmbeddedObjectBorderSuggestionState = Static<
  typeof EmbeddedObjectBorderSuggestionStateSchema
>

export const ImagePropertiesSuggestionStateSchema = Type.Object(
  {
    angleSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to angle.' }),
    ),
    brightnessSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to brightness.' }),
    ),
    contentUriSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to content_uri.' }),
    ),
    contrastSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to contrast.' }),
    ),
    cropPropertiesSuggestionState: Type.Optional(CropPropertiesSuggestionStateSchema),
    sourceUriSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to source_uri.' }),
    ),
    transparencySuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to transparency.' }),
    ),
  },
  {
    ref: 'ImagePropertiesSuggestionState',
    description:
      "A mask that indicates which of the fields on the base ImageProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type ImagePropertiesSuggestionState = Static<typeof ImagePropertiesSuggestionStateSchema>

export const SheetsChartReferenceSuggestionStateSchema = Type.Object(
  {
    chartIdSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to chart_id.' }),
    ),
    spreadsheetIdSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to spreadsheet_id.' }),
    ),
  },
  {
    ref: 'SheetsChartReferenceSuggestionState',
    description:
      "A mask that indicates which of the fields on the base SheetsChartReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type SheetsChartReferenceSuggestionState = Static<
  typeof SheetsChartReferenceSuggestionStateSchema
>

export const LinkedContentReferenceSuggestionStateSchema = Type.Object(
  { sheetsChartReferenceSuggestionState: Type.Optional(SheetsChartReferenceSuggestionStateSchema) },
  {
    ref: 'LinkedContentReferenceSuggestionState',
    description:
      "A mask that indicates which of the fields on the base LinkedContentReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type LinkedContentReferenceSuggestionState = Static<
  typeof LinkedContentReferenceSuggestionStateSchema
>

export const SizeSuggestionStateSchema = Type.Object(
  {
    heightSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to height.' }),
    ),
    widthSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to width.' }),
    ),
  },
  {
    ref: 'SizeSuggestionState',
    description:
      'A mask that indicates which of the fields on the base Size have been changed in this suggestion. For any field set to true, the Size has a new suggested value.',
  },
)

export type SizeSuggestionState = Static<typeof SizeSuggestionStateSchema>

export const EmbeddedObjectSuggestionStateSchema = Type.Object(
  {
    descriptionSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to description.' }),
    ),
    embeddedDrawingPropertiesSuggestionState: Type.Optional(
      EmbeddedDrawingPropertiesSuggestionStateSchema,
    ),
    embeddedObjectBorderSuggestionState: Type.Optional(EmbeddedObjectBorderSuggestionStateSchema),
    imagePropertiesSuggestionState: Type.Optional(ImagePropertiesSuggestionStateSchema),
    linkedContentReferenceSuggestionState: Type.Optional(
      LinkedContentReferenceSuggestionStateSchema,
    ),
    marginBottomSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_bottom.' }),
    ),
    marginLeftSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_left.' }),
    ),
    marginRightSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_right.' }),
    ),
    marginTopSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_top.' }),
    ),
    sizeSuggestionState: Type.Optional(SizeSuggestionStateSchema),
    titleSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to title.' }),
    ),
  },
  {
    ref: 'EmbeddedObjectSuggestionState',
    description:
      "A mask that indicates which of the fields on the base EmbeddedObject have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type EmbeddedObjectSuggestionState = Static<typeof EmbeddedObjectSuggestionStateSchema>

export const InlineObjectPropertiesSuggestionStateSchema = Type.Object(
  { embeddedObjectSuggestionState: Type.Optional(EmbeddedObjectSuggestionStateSchema) },
  {
    ref: 'InlineObjectPropertiesSuggestionState',
    description:
      "A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type InlineObjectPropertiesSuggestionState = Static<
  typeof InlineObjectPropertiesSuggestionStateSchema
>

export const SuggestedInlineObjectPropertiesSchema = Type.Object(
  {
    inlineObjectProperties: Type.Optional(InlineObjectPropertiesSchema),
    inlineObjectPropertiesSuggestionState: Type.Optional(
      InlineObjectPropertiesSuggestionStateSchema,
    ),
  },
  {
    ref: 'SuggestedInlineObjectProperties',
    description: 'A suggested change to InlineObjectProperties.',
  },
)

export type SuggestedInlineObjectProperties = Static<typeof SuggestedInlineObjectPropertiesSchema>

export const InlineObjectSchema = Type.Object(
  {
    inlineObjectProperties: Type.Optional(InlineObjectPropertiesSchema),
    objectId: Type.Optional(
      Type.String({
        description: 'The ID of this inline object. Can be used to update an object’s properties.',
      }),
    ),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInlineObjectPropertiesChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedInlineObjectPropertiesSchema, {
        description:
          'The suggested changes to the inline object properties, keyed by suggestion ID.',
      }),
    ),
    suggestedInsertionId: Type.Optional(
      Type.String({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      }),
    ),
  },
  {
    ref: 'InlineObject',
    description:
      'An object that appears inline with text. An InlineObject contains an EmbeddedObject such as an image.',
  },
)

export type InlineObject = Static<typeof InlineObjectSchema>

export const NestingLevelSchema = Type.Object(
  {
    bulletAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('BULLET_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('START'),
          Type.Literal('CENTER'),
          Type.Literal('END'),
        ],
        {
          description:
            'The alignment of the bullet within the space allotted for rendering the bullet.',
        },
      ),
    ),
    glyphFormat: Type.Optional(
      Type.String({
        description:
          "The format string used by bullets at this level of nesting. The glyph format contains one or more placeholders, and these placeholders are replaced with the appropriate values depending on the glyph_type or glyph_symbol. The placeholders follow the pattern `%[nesting_level]`. Furthermore, placeholders can have prefixes and suffixes. Thus, the glyph format follows the pattern `%[nesting_level]`. Note that the prefix and suffix are optional and can be arbitrary strings. For example, the glyph format `%0.` indicates that the rendered glyph will replace the placeholder with the corresponding glyph for nesting level 0 followed by a period as the suffix. So a list with a glyph type of UPPER_ALPHA and glyph format `%0.` at nesting level 0 will result in a list with rendered glyphs `A.` `B.` `C.` The glyph format can contain placeholders for the current nesting level as well as placeholders for parent nesting levels. For example, a list can have a glyph format of `%0.` at nesting level 0 and a glyph format of `%0.%1.` at nesting level 1. Assuming both nesting levels have DECIMAL glyph types, this would result in a list with rendered glyphs `1.` `2.` ` 2.1.` ` 2.2.` `3.` For nesting levels that are ordered, the string that replaces a placeholder in the glyph format for a particular paragraph depends on the paragraph's order within the list.",
      }),
    ),
    glyphSymbol: Type.Optional(
      Type.String({
        description:
          'A custom glyph symbol used by bullets when paragraphs at this level of nesting are unordered. The glyph symbol replaces placeholders within the glyph_format. For example, if the glyph_symbol is the solid circle corresponding to Unicode U+25cf code point and the glyph_format is `%0`, the rendered glyph would be the solid circle.',
      }),
    ),
    glyphType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GLYPH_TYPE_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('DECIMAL'),
          Type.Literal('ZERO_DECIMAL'),
          Type.Literal('UPPER_ALPHA'),
          Type.Literal('ALPHA'),
          Type.Literal('UPPER_ROMAN'),
          Type.Literal('ROMAN'),
        ],
        {
          description:
            "The type of glyph used by bullets when paragraphs at this level of nesting are ordered. The glyph type determines the type of glyph used to replace placeholders within the glyph_format when paragraphs at this level of nesting are ordered. For example, if the nesting level is 0, the glyph_format is `%0.` and the glyph type is DECIMAL, then the rendered glyph would replace the placeholder `%0` in the glyph format with a number corresponding to list item's order within the list.",
        },
      ),
    ),
    indentFirstLine: Type.Optional(DimensionSchema),
    indentStart: Type.Optional(DimensionSchema),
    startNumber: Type.Optional(
      Type.Integer({
        description:
          'The number of the first list item at this nesting level. A value of 0 is treated as a value of 1 for lettered lists and Roman numeral lists. For values of both 0 and 1, lettered and Roman numeral lists will begin at `a` and `i` respectively. This value is ignored for nesting levels with unordered glyphs.',
      }),
    ),
    textStyle: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'NestingLevel',
    description:
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  },
)

export type NestingLevel = Static<typeof NestingLevelSchema>

export const ListPropertiesSchema = Type.Object(
  {
    nestingLevels: Type.Optional(
      Type.Array(NestingLevelSchema, {
        description:
          'Describes the properties of the bullets at the associated level. A list has at most 9 levels of nesting with nesting level 0 corresponding to the top-most level and nesting level 8 corresponding to the most nested level. The nesting levels are returned in ascending order with the least nested returned first.',
      }),
    ),
  },
  {
    ref: 'ListProperties',
    description:
      'The properties of a list that describe the look and feel of bullets belonging to paragraphs associated with a list.',
  },
)

export type ListProperties = Static<typeof ListPropertiesSchema>

export const NestingLevelSuggestionStateSchema = Type.Object(
  {
    bulletAlignmentSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to bullet_alignment.',
      }),
    ),
    glyphFormatSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to glyph_format.' }),
    ),
    glyphSymbolSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to glyph_symbol.' }),
    ),
    glyphTypeSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to glyph_type.' }),
    ),
    indentFirstLineSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to indent_first_line.',
      }),
    ),
    indentStartSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to indent_start.' }),
    ),
    startNumberSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to start_number.' }),
    ),
    textStyleSuggestionState: Type.Optional(TextStyleSuggestionStateSchema),
  },
  {
    ref: 'NestingLevelSuggestionState',
    description:
      "A mask that indicates which of the fields on the base NestingLevel have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type NestingLevelSuggestionState = Static<typeof NestingLevelSuggestionStateSchema>

export const ListPropertiesSuggestionStateSchema = Type.Object(
  {
    nestingLevelsSuggestionStates: Type.Optional(
      Type.Array(NestingLevelSuggestionStateSchema, {
        description:
          'A mask that indicates which of the fields on the corresponding NestingLevel in nesting_levels have been changed in this suggestion. The nesting level suggestion states are returned in ascending order of the nesting level with the least nested returned first.',
      }),
    ),
  },
  {
    ref: 'ListPropertiesSuggestionState',
    description:
      "A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type ListPropertiesSuggestionState = Static<typeof ListPropertiesSuggestionStateSchema>

export const SuggestedListPropertiesSchema = Type.Object(
  {
    listProperties: Type.Optional(ListPropertiesSchema),
    listPropertiesSuggestionState: Type.Optional(ListPropertiesSuggestionStateSchema),
  },
  { ref: 'SuggestedListProperties', description: 'A suggested change to ListProperties.' },
)

export type SuggestedListProperties = Static<typeof SuggestedListPropertiesSchema>

export const ListSchema = Type.Object(
  {
    listProperties: Type.Optional(ListPropertiesSchema),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this list.',
      }),
    ),
    suggestedInsertionId: Type.Optional(
      Type.String({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      }),
    ),
    suggestedListPropertiesChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedListPropertiesSchema, {
        description: 'The suggested changes to the list properties, keyed by suggestion ID.',
      }),
    ),
  },
  {
    ref: 'List',
    description:
      "A List represents the list attributes for a group of paragraphs that all belong to the same list. A paragraph that's part of a list has a reference to the list's ID in its bullet.",
  },
)

export type List = Static<typeof ListSchema>

export const NamedRangeSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the named range.' })),
    namedRangeId: Type.Optional(Type.String({ description: 'The ID of the named range.' })),
    ranges: Type.Optional(
      Type.Array(RangeSchema, { description: 'The ranges that belong to this named range.' }),
    ),
  },
  {
    ref: 'NamedRange',
    description:
      'A collection of Ranges with the same named range ID. Named ranges allow developers to associate parts of a document with an arbitrary user-defined label so their contents can be programmatically read or edited later. A document can contain multiple named ranges with the same name, but every named range has a unique ID. A named range is created with a single Range, and content inserted inside a named range generally expands that range. However, certain document changes can cause the range to be split into multiple ranges. Named ranges are not private. All applications and collaborators that have access to the document can see its named ranges.',
  },
)

export type NamedRange = Static<typeof NamedRangeSchema>

export const NamedRangesSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name that all the named ranges share.' })),
    namedRanges: Type.Optional(
      Type.Array(NamedRangeSchema, { description: 'The NamedRanges that share the same name.' }),
    ),
  },
  {
    ref: 'NamedRanges',
    description: 'A collection of all the NamedRanges in the document that share a given name.',
  },
)

export type NamedRanges = Static<typeof NamedRangesSchema>

export const NamedStyleSchema = Type.Object(
  {
    namedStyleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NAMED_STYLE_TYPE_UNSPECIFIED'),
          Type.Literal('NORMAL_TEXT'),
          Type.Literal('TITLE'),
          Type.Literal('SUBTITLE'),
          Type.Literal('HEADING_1'),
          Type.Literal('HEADING_2'),
          Type.Literal('HEADING_3'),
          Type.Literal('HEADING_4'),
          Type.Literal('HEADING_5'),
          Type.Literal('HEADING_6'),
        ],
        { description: 'The type of this named style.' },
      ),
    ),
    paragraphStyle: Type.Optional(ParagraphStyleSchema),
    textStyle: Type.Optional(TextStyleSchema),
  },
  {
    ref: 'NamedStyle',
    description:
      'A named style. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from this named style when they have the same named style type.',
  },
)

export type NamedStyle = Static<typeof NamedStyleSchema>

export const NamedStylesSchema = Type.Object(
  {
    styles: Type.Optional(
      Type.Array(NamedStyleSchema, {
        description:
          "The named styles. There's an entry for each of the possible named style types.",
      }),
    ),
  },
  {
    ref: 'NamedStyles',
    description:
      'The named styles. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from these named styles.',
  },
)

export type NamedStyles = Static<typeof NamedStylesSchema>

export const PositionedObjectPositioningSchema = Type.Object(
  {
    layout: Type.Optional(
      Type.Union(
        [
          Type.Literal('POSITIONED_OBJECT_LAYOUT_UNSPECIFIED'),
          Type.Literal('WRAP_TEXT'),
          Type.Literal('BREAK_LEFT'),
          Type.Literal('BREAK_RIGHT'),
          Type.Literal('BREAK_LEFT_RIGHT'),
          Type.Literal('IN_FRONT_OF_TEXT'),
          Type.Literal('BEHIND_TEXT'),
        ],
        { description: 'The layout of this positioned object.' },
      ),
    ),
    leftOffset: Type.Optional(DimensionSchema),
    topOffset: Type.Optional(DimensionSchema),
  },
  {
    ref: 'PositionedObjectPositioning',
    description:
      "The positioning of a PositionedObject. The positioned object is positioned relative to the beginning of the Paragraph it's tethered to.",
  },
)

export type PositionedObjectPositioning = Static<typeof PositionedObjectPositioningSchema>

export const PositionedObjectPropertiesSchema = Type.Object(
  {
    embeddedObject: Type.Optional(EmbeddedObjectSchema),
    positioning: Type.Optional(PositionedObjectPositioningSchema),
  },
  { ref: 'PositionedObjectProperties', description: 'Properties of a PositionedObject.' },
)

export type PositionedObjectProperties = Static<typeof PositionedObjectPropertiesSchema>

export const PositionedObjectPositioningSuggestionStateSchema = Type.Object(
  {
    layoutSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to layout.' }),
    ),
    leftOffsetSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to left_offset.' }),
    ),
    topOffsetSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to top_offset.' }),
    ),
  },
  {
    ref: 'PositionedObjectPositioningSuggestionState',
    description:
      "A mask that indicates which of the fields on the base PositionedObjectPositioning have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type PositionedObjectPositioningSuggestionState = Static<
  typeof PositionedObjectPositioningSuggestionStateSchema
>

export const PositionedObjectPropertiesSuggestionStateSchema = Type.Object(
  {
    embeddedObjectSuggestionState: Type.Optional(EmbeddedObjectSuggestionStateSchema),
    positioningSuggestionState: Type.Optional(PositionedObjectPositioningSuggestionStateSchema),
  },
  {
    ref: 'PositionedObjectPropertiesSuggestionState',
    description:
      "A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type PositionedObjectPropertiesSuggestionState = Static<
  typeof PositionedObjectPropertiesSuggestionStateSchema
>

export const SuggestedPositionedObjectPropertiesSchema = Type.Object(
  {
    positionedObjectProperties: Type.Optional(PositionedObjectPropertiesSchema),
    positionedObjectPropertiesSuggestionState: Type.Optional(
      PositionedObjectPropertiesSuggestionStateSchema,
    ),
  },
  {
    ref: 'SuggestedPositionedObjectProperties',
    description: 'A suggested change to PositionedObjectProperties.',
  },
)

export type SuggestedPositionedObjectProperties = Static<
  typeof SuggestedPositionedObjectPropertiesSchema
>

export const PositionedObjectSchema = Type.Object(
  {
    objectId: Type.Optional(Type.String({ description: 'The ID of this positioned object.' })),
    positionedObjectProperties: Type.Optional(PositionedObjectPropertiesSchema),
    suggestedDeletionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
      }),
    ),
    suggestedInsertionId: Type.Optional(
      Type.String({
        description:
          'The suggested insertion ID. If empty, then this is not a suggested insertion.',
      }),
    ),
    suggestedPositionedObjectPropertiesChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedPositionedObjectPropertiesSchema, {
        description:
          'The suggested changes to the positioned object properties, keyed by suggestion ID.',
      }),
    ),
  },
  {
    ref: 'PositionedObject',
    description:
      "An object that's tethered to a Paragraph and positioned relative to the beginning of the paragraph. A PositionedObject contains an EmbeddedObject such as an image.",
  },
)

export type PositionedObject = Static<typeof PositionedObjectSchema>

export const DocumentStyleSuggestionStateSchema = Type.Object(
  {
    backgroundSuggestionState: Type.Optional(BackgroundSuggestionStateSchema),
    defaultFooterIdSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to default_footer_id.',
      }),
    ),
    defaultHeaderIdSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to default_header_id.',
      }),
    ),
    evenPageFooterIdSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to even_page_footer_id.',
      }),
    ),
    evenPageHeaderIdSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to even_page_header_id.',
      }),
    ),
    firstPageFooterIdSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to first_page_footer_id.',
      }),
    ),
    firstPageHeaderIdSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to first_page_header_id.',
      }),
    ),
    flipPageOrientationSuggested: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates if there was a suggested change to flip_page_orientation.',
      }),
    ),
    marginBottomSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_bottom.' }),
    ),
    marginFooterSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_footer.' }),
    ),
    marginHeaderSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_header.' }),
    ),
    marginLeftSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_left.' }),
    ),
    marginRightSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_right.' }),
    ),
    marginTopSuggested: Type.Optional(
      Type.Boolean({ description: 'Indicates if there was a suggested change to margin_top.' }),
    ),
    pageNumberStartSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to page_number_start.',
      }),
    ),
    pageSizeSuggestionState: Type.Optional(SizeSuggestionStateSchema),
    useCustomHeaderFooterMarginsSuggested: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there was a suggested change to use_custom_header_footer_margins.',
      }),
    ),
    useEvenPageHeaderFooterSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to use_even_page_header_footer.',
      }),
    ),
    useFirstPageHeaderFooterSuggested: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there was a suggested change to use_first_page_header_footer.',
      }),
    ),
  },
  {
    ref: 'DocumentStyleSuggestionState',
    description:
      "A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  },
)

export type DocumentStyleSuggestionState = Static<typeof DocumentStyleSuggestionStateSchema>

export const SuggestedDocumentStyleSchema = Type.Object(
  {
    documentStyle: Type.Optional(DocumentStyleSchema),
    documentStyleSuggestionState: Type.Optional(DocumentStyleSuggestionStateSchema),
  },
  { ref: 'SuggestedDocumentStyle', description: 'A suggested change to the DocumentStyle.' },
)

export type SuggestedDocumentStyle = Static<typeof SuggestedDocumentStyleSchema>

export const NamedStyleSuggestionStateSchema = Type.Object(
  {
    namedStyleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NAMED_STYLE_TYPE_UNSPECIFIED'),
          Type.Literal('NORMAL_TEXT'),
          Type.Literal('TITLE'),
          Type.Literal('SUBTITLE'),
          Type.Literal('HEADING_1'),
          Type.Literal('HEADING_2'),
          Type.Literal('HEADING_3'),
          Type.Literal('HEADING_4'),
          Type.Literal('HEADING_5'),
          Type.Literal('HEADING_6'),
        ],
        {
          description:
            'The named style type that this suggestion state corresponds to. This field is provided as a convenience for matching the NamedStyleSuggestionState with its corresponding NamedStyle.',
        },
      ),
    ),
    paragraphStyleSuggestionState: Type.Optional(ParagraphStyleSuggestionStateSchema),
    textStyleSuggestionState: Type.Optional(TextStyleSuggestionStateSchema),
  },
  { ref: 'NamedStyleSuggestionState', description: 'A suggestion state of a NamedStyle message.' },
)

export type NamedStyleSuggestionState = Static<typeof NamedStyleSuggestionStateSchema>

export const NamedStylesSuggestionStateSchema = Type.Object(
  {
    stylesSuggestionStates: Type.Optional(
      Type.Array(NamedStyleSuggestionStateSchema, {
        description:
          'A mask that indicates which of the fields on the corresponding NamedStyle in styles have been changed in this suggestion. The order of these named style suggestion states matches the order of the corresponding named style within the named styles suggestion.',
      }),
    ),
  },
  {
    ref: 'NamedStylesSuggestionState',
    description: 'The suggestion state of a NamedStyles message.',
  },
)

export type NamedStylesSuggestionState = Static<typeof NamedStylesSuggestionStateSchema>

export const SuggestedNamedStylesSchema = Type.Object(
  {
    namedStyles: Type.Optional(NamedStylesSchema),
    namedStylesSuggestionState: Type.Optional(NamedStylesSuggestionStateSchema),
  },
  { ref: 'SuggestedNamedStyles', description: 'A suggested change to the NamedStyles.' },
)

export type SuggestedNamedStyles = Static<typeof SuggestedNamedStylesSchema>

export const DocumentSchema = Type.Object(
  {
    body: Type.Optional(BodySchema),
    documentId: Type.Optional(Type.String({ description: 'Output only. The ID of the document.' })),
    documentStyle: Type.Optional(DocumentStyleSchema),
    footers: Type.Optional(
      Type.Record(Type.String(), FooterSchema, {
        description: 'Output only. The footers in the document, keyed by footer ID.',
      }),
    ),
    footnotes: Type.Optional(
      Type.Record(Type.String(), FootnoteSchema, {
        description: 'Output only. The footnotes in the document, keyed by footnote ID.',
      }),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), HeaderSchema, {
        description: 'Output only. The headers in the document, keyed by header ID.',
      }),
    ),
    inlineObjects: Type.Optional(
      Type.Record(Type.String(), InlineObjectSchema, {
        description: 'Output only. The inline objects in the document, keyed by object ID.',
      }),
    ),
    lists: Type.Optional(
      Type.Record(Type.String(), ListSchema, {
        description: 'Output only. The lists in the document, keyed by list ID.',
      }),
    ),
    namedRanges: Type.Optional(
      Type.Record(Type.String(), NamedRangesSchema, {
        description: 'Output only. The named ranges in the document, keyed by name.',
      }),
    ),
    namedStyles: Type.Optional(NamedStylesSchema),
    positionedObjects: Type.Optional(
      Type.Record(Type.String(), PositionedObjectSchema, {
        description: 'Output only. The positioned objects in the document, keyed by object ID.',
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
      }),
    ),
    suggestedDocumentStyleChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedDocumentStyleSchema, {
        description:
          'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
      }),
    ),
    suggestedNamedStylesChanges: Type.Optional(
      Type.Record(Type.String(), SuggestedNamedStylesSchema, {
        description:
          'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
      }),
    ),
    suggestionsViewMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEFAULT_FOR_CURRENT_ACCESS'),
          Type.Literal('SUGGESTIONS_INLINE'),
          Type.Literal('PREVIEW_SUGGESTIONS_ACCEPTED'),
          Type.Literal('PREVIEW_WITHOUT_SUGGESTIONS'),
        ],
        {
          description:
            'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
        },
      ),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the document.' })),
  },
  { ref: 'Document', description: 'A Google Docs document.' },
)

export type Document = Static<typeof DocumentSchema>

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
