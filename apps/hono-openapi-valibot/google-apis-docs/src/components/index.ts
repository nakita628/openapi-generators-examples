import { resolver } from 'hono-openapi'
import * as v from 'valibot'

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

export const ColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ rgbColor: v.pipe(RgbColorSchema, v.description('The RGB color value.')) }),
    ),
    v.description('A solid color.'),
  ),
  v.metadata({ ref: 'Color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const OptionalColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          ColorSchema,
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
          v.picklist(['UNIT_UNSPECIFIED', 'PT']),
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
        bookmarkId: v.pipe(v.string(), v.description('The ID of a bookmark in this document.')),
        headingId: v.pipe(v.string(), v.description('The ID of a heading in this document.')),
        url: v.pipe(v.string(), v.description('An external URL.')),
      }),
    ),
    v.description('A reference to another portion of a document or an external URL resource.'),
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
            'The font family of the text. The font family can be any font from the Font menu in Docs or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
          ),
        ),
        weight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The weight of the font. This field can have any value that\'s a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. The default value is `400` ("normal"). The font weight makes up just one component of the rendered font weight. A combination of the `weight` and the text style\'s resolved `bold` value determine the rendered weight, after accounting for inheritance: * If the text is bold and the weight is less than `400`, the rendered weight is 400. * If the text is bold and the weight is greater than or equal to `400` but is less than `700`, the rendered weight is `700`. * If the weight is greater than or equal to `700`, the rendered weight is equal to the weight. * If the text is not bold, the rendered weight is equal to the weight.',
          ),
        ),
      }),
    ),
    v.description('Represents a font family and weight of text.'),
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
            'The background color of the text. If set, the color is either an RGB color or transparent, depending on the `color` field.',
          ),
        ),
        baselineOffset: v.pipe(
          v.picklist(['BASELINE_OFFSET_UNSPECIFIED', 'NONE', 'SUPERSCRIPT', 'SUBSCRIPT']),
          v.description(
            "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. Changes in this field don't affect the `font_size`.",
          ),
        ),
        bold: v.pipe(v.boolean(), v.description('Whether or not the text is rendered as bold.')),
        fontSize: v.pipe(DimensionSchema, v.description("The size of the text's font.")),
        foregroundColor: v.pipe(
          OptionalColorSchema,
          v.description(
            'The foreground color of the text. If set, the color is either an RGB color or transparent, depending on the `color` field.',
          ),
        ),
        italic: v.pipe(v.boolean(), v.description('Whether or not the text is italicized.')),
        link: v.pipe(
          LinkSchema,
          v.description(
            'The hyperlink destination of the text. If unset, there\'s no link. Links are not inherited from parent text. Changing the link in an update request causes some other changes to the text style of the range: * When setting a link, the text foreground color will be updated to the default link color and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults. * Setting a link on a text range that overlaps with an existing link will also update the existing link to point to the new URL. * Links are not settable on newline characters. As a result, setting a link on a text range that crosses a paragraph boundary, such as `"ABC\\n123"`, will separate the newline character(s) into their own text runs. The link will be applied separately to the runs before and after the newline. * Removing a link will update the text style of the range to match the style of the preceding text (or the default text styles if the preceding text is another link) unless different styles are being set in the same request.',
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
            'The font family and rendered weight of the text. If an update request specifies values for both `weighted_font_family` and `bold`, the `weighted_font_family` is applied first, then `bold`. If `weighted_font_family#weight` is not set, it defaults to `400`. If `weighted_font_family` is set, then `weighted_font_family#font_family` must also be set with a non-empty value. Otherwise, a 400 bad request error is returned.',
          ),
        ),
      }),
    ),
    v.description(
      "Represents the styling that can be applied to text. Inherited text styles are represented as unset fields in this message. A text style's parent depends on where the text style is defined: * The TextStyle of text in a Paragraph inherits from the paragraph's corresponding named style type. * The TextStyle on a named style inherits from the normal text named style. * The TextStyle of the normal text named style inherits from the default text style in the Docs editor. * The TextStyle on a Paragraph element that's contained in a table may inherit its text style from the table style. If the text style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
    ),
  ),
  v.metadata({ ref: 'TextStyle' }),
)

export type TextStyle = v.InferOutput<typeof TextStyleSchema>

export const TextStyleSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColorSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to background_color.'),
        ),
        baselineOffsetSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to baseline_offset.'),
        ),
        boldSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to bold.'),
        ),
        fontSizeSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to font_size.'),
        ),
        foregroundColorSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to foreground_color.'),
        ),
        italicSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to italic.'),
        ),
        linkSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to link.'),
        ),
        smallCapsSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to small_caps.'),
        ),
        strikethroughSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to strikethrough.'),
        ),
        underlineSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to underline.'),
        ),
        weightedFontFamilySuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to weighted_font_family.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'TextStyleSuggestionState' }),
)

export type TextStyleSuggestionState = v.InferOutput<typeof TextStyleSuggestionStateSchema>

export const SuggestedTextStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        textStyle: v.pipe(
          TextStyleSchema,
          v.description(
            'A TextStyle that only includes the changes made in this suggestion. This can be used along with the text_style_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        textStyleSuggestionState: v.pipe(
          TextStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to a TextStyle.'),
  ),
  v.metadata({ ref: 'SuggestedTextStyle' }),
)

export type SuggestedTextStyle = v.InferOutput<typeof SuggestedTextStyleSchema>

export const AutoTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. An AutoText may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description(
            'The suggested text style changes to this AutoText, keyed by suggestion ID.',
          ),
        ),
        textStyle: v.pipe(TextStyleSchema, v.description('The text style of this AutoText.')),
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'PAGE_NUMBER', 'PAGE_COUNT']),
          v.description('The type of this auto text.'),
        ),
      }),
    ),
    v.description(
      "A ParagraphElement representing a spot in the text that's dynamically replaced with content that can change over time, like a page number.",
    ),
  ),
  v.metadata({ ref: 'AutoText' }),
)

export type AutoText = v.InferOutput<typeof AutoTextSchema>

export const BackgroundSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ color: v.pipe(OptionalColorSchema, v.description('The background color.')) }),
    ),
    v.description('Represents the background of a document.'),
  ),
  v.metadata({ ref: 'Background' }),
)

export type Background = v.InferOutput<typeof BackgroundSchema>

export const BackgroundSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColorSuggested: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the current background color has been modified in this suggestion.',
          ),
        ),
      }),
    ),
    v.description(
      'A mask that indicates which of the fields on the base Background have been changed in this suggestion. For any field set to true, the Backgound has a new suggested value.',
    ),
  ),
  v.metadata({ ref: 'BackgroundSuggestionState' }),
)

export type BackgroundSuggestionState = v.InferOutput<typeof BackgroundSuggestionStateSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based index, in UTF-16 code units. The index is relative to the beginning of the segment specified by segment_id.',
          ),
        ),
        segmentId: v.pipe(
          v.string(),
          v.description(
            "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
          ),
        ),
      }),
    ),
    v.description('A particular location in the document.'),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const CreateFooterRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sectionBreakLocation: v.pipe(
          LocationSchema,
          v.description(
            'The location of the SectionBreak immediately preceding the section whose SectionStyle this footer should belong to. If this is unset or refers to the first section break in the document, the footer applies to the document style.',
          ),
        ),
        type: v.pipe(
          v.picklist(['HEADER_FOOTER_TYPE_UNSPECIFIED', 'DEFAULT']),
          v.description('The type of footer to create.'),
        ),
      }),
    ),
    v.description(
      'Creates a Footer. The new footer is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a footer of the specified type already exists, a 400 bad request error is returned.',
    ),
  ),
  v.metadata({ ref: 'CreateFooterRequest' }),
)

export type CreateFooterRequest = v.InferOutput<typeof CreateFooterRequestSchema>

export const EndOfSegmentLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segmentId: v.pipe(
          v.string(),
          v.description(
            "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
          ),
        ),
      }),
    ),
    v.description(
      'Location at the end of a body, header, footer or footnote. The location is immediately before the last newline in the document segment.',
    ),
  ),
  v.metadata({ ref: 'EndOfSegmentLocation' }),
)

export type EndOfSegmentLocation = v.InferOutput<typeof EndOfSegmentLocationSchema>

export const CreateFootnoteRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endOfSegmentLocation: v.pipe(
          EndOfSegmentLocationSchema,
          v.description(
            'Inserts the footnote reference at the end of the document body. Footnote references cannot be inserted inside a header, footer or footnote. Since footnote references can only be inserted in the body, the segment ID field must be empty.',
          ),
        ),
        location: v.pipe(
          LocationSchema,
          v.description(
            "Inserts the footnote reference at a specific index in the document. The footnote reference must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Footnote references cannot be inserted inside an equation, header, footer or footnote. Since footnote references can only be inserted in the body, the segment ID field must be empty.",
          ),
        ),
      }),
    ),
    v.description(
      'Creates a Footnote segment and inserts a new FootnoteReference to it at the given location. The new Footnote segment will contain a space followed by a newline character.',
    ),
  ),
  v.metadata({ ref: 'CreateFootnoteRequest' }),
)

export type CreateFootnoteRequest = v.InferOutput<typeof CreateFootnoteRequestSchema>

export const CreateHeaderRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sectionBreakLocation: v.pipe(
          LocationSchema,
          v.description(
            "The location of the SectionBreak which begins the section this header should belong to. If `section_break_location' is unset or if it refers to the first section break in the document body, the header applies to the DocumentStyle",
          ),
        ),
        type: v.pipe(
          v.picklist(['HEADER_FOOTER_TYPE_UNSPECIFIED', 'DEFAULT']),
          v.description('The type of header to create.'),
        ),
      }),
    ),
    v.description(
      'Creates a Header. The new header is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a header of the specified type already exists, a 400 bad request error is returned.',
    ),
  ),
  v.metadata({ ref: 'CreateHeaderRequest' }),
)

export type CreateHeaderRequest = v.InferOutput<typeof CreateHeaderRequestSchema>

export const RangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based end index of this range, exclusive, in UTF-16 code units. In all current uses, an end index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
          ),
        ),
        segmentId: v.pipe(
          v.string(),
          v.description(
            "The ID of the header, footer, or footnote that this range is contained in. An empty segment ID signifies the document's body.",
          ),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based start index of this range, in UTF-16 code units. In all current uses, a start index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
          ),
        ),
      }),
    ),
    v.description('Specifies a contiguous range of text.'),
  ),
  v.metadata({ ref: 'Range' }),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const CreateNamedRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the NamedRange. Names do not need to be unique. Names must be at least 1 character and no more than 256 characters, measured in UTF-16 code units.',
          ),
        ),
        range: v.pipe(RangeSchema, v.description('The range to apply the name to.')),
      }),
    ),
    v.description('Creates a NamedRange referencing the given range.'),
  ),
  v.metadata({ ref: 'CreateNamedRangeRequest' }),
)

export type CreateNamedRangeRequest = v.InferOutput<typeof CreateNamedRangeRequestSchema>

export const CreateParagraphBulletsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bulletPreset: v.pipe(
          v.picklist([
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
          ]),
          v.description('The kinds of bullet glyphs to be used.'),
        ),
        range: v.pipe(RangeSchema, v.description('The range to apply the bullet preset to.')),
      }),
    ),
    v.description(
      'Creates bullets for all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
    ),
  ),
  v.metadata({ ref: 'CreateParagraphBulletsRequest' }),
)

export type CreateParagraphBulletsRequest = v.InferOutput<
  typeof CreateParagraphBulletsRequestSchema
>

export const DeleteContentRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(
          RangeSchema,
          v.description(
            'The range of content to delete. Deleting text that crosses a paragraph boundary may result in changes to paragraph styles, lists, positioned objects and bookmarks as the two paragraphs are merged. Attempting to delete certain ranges can result in an invalid document structure in which case a 400 bad request error is returned. Some examples of invalid delete requests include: * Deleting one code unit of a surrogate pair. * Deleting the last newline character of a Body, Header, Footer, Footnote, TableCell or TableOfContents. * Deleting the start or end of a Table, TableOfContents or Equation without deleting the entire element. * Deleting the newline character before a Table, TableOfContents or SectionBreak without deleting the element. * Deleting individual rows or cells of a table. Deleting the content within a table cell is allowed.',
          ),
        ),
      }),
    ),
    v.description('Deletes content from the document.'),
  ),
  v.metadata({ ref: 'DeleteContentRangeRequest' }),
)

export type DeleteContentRangeRequest = v.InferOutput<typeof DeleteContentRangeRequestSchema>

export const DeleteFooterRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        footerId: v.pipe(
          v.string(),
          v.description(
            'The id of the footer to delete. If this footer is defined on DocumentStyle, the reference to this footer is removed, resulting in no footer of that type for the first section of the document. If this footer is defined on a SectionStyle, the reference to this footer is removed and the footer of that type is now continued from the previous section.',
          ),
        ),
      }),
    ),
    v.description('Deletes a Footer from the document.'),
  ),
  v.metadata({ ref: 'DeleteFooterRequest' }),
)

export type DeleteFooterRequest = v.InferOutput<typeof DeleteFooterRequestSchema>

export const DeleteHeaderRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        headerId: v.pipe(
          v.string(),
          v.description(
            'The id of the header to delete. If this header is defined on DocumentStyle, the reference to this header is removed, resulting in no header of that type for the first section of the document. If this header is defined on a SectionStyle, the reference to this header is removed and the header of that type is now continued from the previous section.',
          ),
        ),
      }),
    ),
    v.description('Deletes a Header from the document.'),
  ),
  v.metadata({ ref: 'DeleteHeaderRequest' }),
)

export type DeleteHeaderRequest = v.InferOutput<typeof DeleteHeaderRequestSchema>

export const DeleteNamedRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the range(s) to delete. All named ranges with the given name will be deleted.',
          ),
        ),
        namedRangeId: v.pipe(v.string(), v.description('The ID of the named range to delete.')),
      }),
    ),
    v.description('Deletes a NamedRange.'),
  ),
  v.metadata({ ref: 'DeleteNamedRangeRequest' }),
)

export type DeleteNamedRangeRequest = v.InferOutput<typeof DeleteNamedRangeRequestSchema>

export const DeleteParagraphBulletsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ range: v.pipe(RangeSchema, v.description('The range to delete bullets from.')) }),
    ),
    v.description(
      'Deletes bullets from all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
    ),
  ),
  v.metadata({ ref: 'DeleteParagraphBulletsRequest' }),
)

export type DeleteParagraphBulletsRequest = v.InferOutput<
  typeof DeleteParagraphBulletsRequestSchema
>

export const DeletePositionedObjectRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The ID of the positioned object to delete.')),
      }),
    ),
    v.description('Deletes a PositionedObject from the document.'),
  ),
  v.metadata({ ref: 'DeletePositionedObjectRequest' }),
)

export type DeletePositionedObjectRequest = v.InferOutput<
  typeof DeletePositionedObjectRequestSchema
>

export const TableCellLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based column index. For example, the second column in the table has a column index of 1.',
          ),
        ),
        rowIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based row index. For example, the second row in the table has a row index of 1.',
          ),
        ),
        tableStartLocation: v.pipe(
          LocationSchema,
          v.description('The location where the table starts in the document.'),
        ),
      }),
    ),
    v.description('Location of a single cell within a table.'),
  ),
  v.metadata({ ref: 'TableCellLocation' }),
)

export type TableCellLocation = v.InferOutput<typeof TableCellLocationSchema>

export const DeleteTableColumnRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableCellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The reference table cell location from which the column will be deleted. The column this cell spans will be deleted. If this is a merged cell that spans multiple columns, all columns that the cell spans will be deleted. If no columns remain in the table after this deletion, the whole table is deleted.',
          ),
        ),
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
        tableCellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The reference table cell location from which the row will be deleted. The row this cell spans will be deleted. If this is a merged cell that spans multiple rows, all rows that the cell spans will be deleted. If no rows remain in the table after this deletion, the whole table is deleted.',
          ),
        ),
      }),
    ),
    v.description('Deletes a row from a table.'),
  ),
  v.metadata({ ref: 'DeleteTableRowRequest' }),
)

export type DeleteTableRowRequest = v.InferOutput<typeof DeleteTableRowRequestSchema>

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

export const InsertInlineImageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endOfSegmentLocation: v.pipe(
          EndOfSegmentLocationSchema,
          v.description(
            'Inserts the text at the end of a header, footer or the document body. Inline images cannot be inserted inside a footnote.',
          ),
        ),
        location: v.pipe(
          LocationSchema,
          v.description(
            "Inserts the image at a specific index in the document. The image must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Inline images cannot be inserted inside a footnote or equation.",
          ),
        ),
        objectSize: v.pipe(
          SizeSchema,
          v.description(
            'The size that the image should appear as in the document. This property is optional and the final size of the image in the document is determined by the following rules: * If neither width nor height is specified, then a default size of the image is calculated based on its resolution. * If one dimension is specified then the other dimension is calculated to preserve the aspect ratio of the image. * If both width and height are specified, the image is scaled to fit within the provided dimensions while maintaining its aspect ratio.',
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'The image URI. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URI must be publicly accessible and at most 2 kB in length. The URI itself is saved with the image, and exposed via the ImageProperties.content_uri field.',
          ),
        ),
      }),
    ),
    v.description('Inserts an InlineObject containing an image at the given location.'),
  ),
  v.metadata({ ref: 'InsertInlineImageRequest' }),
)

export type InsertInlineImageRequest = v.InferOutput<typeof InsertInlineImageRequestSchema>

export const InsertPageBreakRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endOfSegmentLocation: v.pipe(
          EndOfSegmentLocationSchema,
          v.description(
            'Inserts the page break at the end of the document body. Page breaks cannot be inserted inside a footnote, header or footer. Since page breaks can only be inserted inside the body, the segment ID field must be empty.',
          ),
        ),
        location: v.pipe(
          LocationSchema,
          v.description(
            "Inserts the page break at a specific index in the document. The page break must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Page breaks cannot be inserted inside a table, equation, footnote, header or footer. Since page breaks can only be inserted inside the body, the segment ID field must be empty.",
          ),
        ),
      }),
    ),
    v.description('Inserts a page break followed by a newline at the specified location.'),
  ),
  v.metadata({ ref: 'InsertPageBreakRequest' }),
)

export type InsertPageBreakRequest = v.InferOutput<typeof InsertPageBreakRequestSchema>

export const InsertSectionBreakRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endOfSegmentLocation: v.pipe(
          EndOfSegmentLocationSchema,
          v.description(
            'Inserts a newline and a section break at the end of the document body. Section breaks cannot be inserted inside a footnote, header or footer. Because section breaks can only be inserted inside the body, the segment ID field must be empty.',
          ),
        ),
        location: v.pipe(
          LocationSchema,
          v.description(
            "Inserts a newline and a section break at a specific index in the document. The section break must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Section breaks cannot be inserted inside a table, equation, footnote, header, or footer. Since section breaks can only be inserted inside the body, the segment ID field must be empty.",
          ),
        ),
        sectionType: v.pipe(
          v.picklist(['SECTION_TYPE_UNSPECIFIED', 'CONTINUOUS', 'NEXT_PAGE']),
          v.description('The type of section to insert.'),
        ),
      }),
    ),
    v.description(
      'Inserts a section break at the given location. A newline character will be inserted before the section break.',
    ),
  ),
  v.metadata({ ref: 'InsertSectionBreakRequest' }),
)

export type InsertSectionBreakRequest = v.InferOutput<typeof InsertSectionBreakRequestSchema>

export const InsertTableRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columns: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of columns in the table.'),
        ),
        endOfSegmentLocation: v.pipe(
          EndOfSegmentLocationSchema,
          v.description(
            'Inserts the table at the end of the given header, footer or document body. A newline character will be inserted before the inserted table. Tables cannot be inserted inside a footnote.',
          ),
        ),
        location: v.pipe(
          LocationSchema,
          v.description(
            "Inserts the table at a specific model index. A newline character will be inserted before the inserted table, therefore the table start index will be at the specified location index + 1. The table must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between an existing table and its preceding paragraph). Tables cannot be inserted inside a footnote or equation.",
          ),
        ),
        rows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of rows in the table.'),
        ),
      }),
    ),
    v.description(
      'Inserts a table at the specified location. A newline character will be inserted before the inserted table.',
    ),
  ),
  v.metadata({ ref: 'InsertTableRequest' }),
)

export type InsertTableRequest = v.InferOutput<typeof InsertTableRequestSchema>

export const InsertTableColumnRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        insertRight: v.pipe(
          v.boolean(),
          v.description(
            'Whether to insert new column to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
          ),
        ),
        tableCellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The reference table cell location from which columns will be inserted. A new column will be inserted to the left (or right) of the column where the reference cell is. If the reference cell is a merged cell, a new column will be inserted to the left (or right) of the merged cell.',
          ),
        ),
      }),
    ),
    v.description('Inserts an empty column into a table.'),
  ),
  v.metadata({ ref: 'InsertTableColumnRequest' }),
)

export type InsertTableColumnRequest = v.InferOutput<typeof InsertTableColumnRequestSchema>

export const InsertTableRowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        insertBelow: v.pipe(
          v.boolean(),
          v.description(
            'Whether to insert new row below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
          ),
        ),
        tableCellLocation: v.pipe(
          TableCellLocationSchema,
          v.description(
            'The reference table cell location from which rows will be inserted. A new row will be inserted above (or below) the row where the reference cell is. If the reference cell is a merged cell, a new row will be inserted above (or below) the merged cell.',
          ),
        ),
      }),
    ),
    v.description('Inserts an empty row into a table.'),
  ),
  v.metadata({ ref: 'InsertTableRowRequest' }),
)

export type InsertTableRowRequest = v.InferOutput<typeof InsertTableRowRequestSchema>

export const InsertTextRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endOfSegmentLocation: v.pipe(
          EndOfSegmentLocationSchema,
          v.description(
            'Inserts the text at the end of a header, footer, footnote or the document body.',
          ),
        ),
        location: v.pipe(
          LocationSchema,
          v.description(
            "Inserts the text at a specific index in the document. Text must be inserted inside the bounds of an existing Paragraph. For instance, text cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). The text must be inserted in the preceding paragraph.",
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The text to be inserted. Inserting a newline character will implicitly create a new Paragraph at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text style for the inserted text will match the text immediately before the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
          ),
        ),
      }),
    ),
    v.description('Inserts text at the specified location.'),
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
        rowSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The row span of the table range.'),
        ),
        tableCellLocation: v.pipe(
          TableCellLocationSchema,
          v.description('The cell location where the table range starts.'),
        ),
      }),
    ),
    v.description(
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with table cell location = (table_start_location, row = 0, column = 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
    ),
  ),
  v.metadata({ ref: 'TableRange' }),
)

export type TableRange = v.InferOutput<typeof TableRangeSchema>

export const MergeTableCellsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableRange: v.pipe(
          TableRangeSchema,
          v.description(
            'The table range specifying which cells of the table to merge. Any text in the cells being merged will be concatenated and stored in the "head" cell of the range. This is the upper-left cell of the range when the content direction is left to right, and the upper-right cell of the range otherwise. If the range is non-rectangular (which can occur in some cases where the range covers cells that are already merged or where the table is non-rectangular), a 400 bad request error is returned.',
          ),
        ),
      }),
    ),
    v.description('Merges cells in a Table.'),
  ),
  v.metadata({ ref: 'MergeTableCellsRequest' }),
)

export type MergeTableCellsRequest = v.InferOutput<typeof MergeTableCellsRequestSchema>

export const PinTableHeaderRowsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pinnedHeaderRowsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of table rows to pin, where 0 implies that all rows are unpinned.',
          ),
        ),
        tableStartLocation: v.pipe(
          LocationSchema,
          v.description('The location where the table starts in the document.'),
        ),
      }),
    ),
    v.description('Updates the number of pinned table header rows in a table.'),
  ),
  v.metadata({ ref: 'PinTableHeaderRowsRequest' }),
)

export type PinTableHeaderRowsRequest = v.InferOutput<typeof PinTableHeaderRowsRequestSchema>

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
        text: v.pipe(v.string(), v.description('The text to search for in the document.')),
      }),
    ),
    v.description('A criteria that matches a specific string of text in the document.'),
  ),
  v.metadata({ ref: 'SubstringMatchCriteria' }),
)

export type SubstringMatchCriteria = v.InferOutput<typeof SubstringMatchCriteriaSchema>

export const ReplaceAllTextRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containsText: v.pipe(
          SubstringMatchCriteriaSchema,
          v.description('Finds text in the document matching this substring.'),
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
          v.picklist(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_CROP']),
          v.description('The replacement method.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            "The URI of the new image. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URI can't surpass 2 KB in length. The URI is saved with the image, and exposed through the ImageProperties.source_uri field.",
          ),
        ),
      }),
    ),
    v.description(
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image in order to mirror the behavior of the Docs editor.',
    ),
  ),
  v.metadata({ ref: 'ReplaceImageRequest' }),
)

export type ReplaceImageRequest = v.InferOutput<typeof ReplaceImageRequestSchema>

export const ReplaceNamedRangeContentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namedRangeId: v.pipe(
          v.string(),
          v.description(
            'The ID of the named range whose content will be replaced. If there is no named range with the given ID a 400 bad request error is returned.',
          ),
        ),
        namedRangeName: v.pipe(
          v.string(),
          v.description(
            'The name of the NamedRanges whose content will be replaced. If there are multiple named ranges with the given name, then the content of each one will be replaced. If there are no named ranges with the given name, then the request will be a no-op.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'Replaces the content of the specified named range(s) with the given text.',
          ),
        ),
      }),
    ),
    v.description(
      'Replaces the contents of the specified NamedRange or NamedRanges with the given replacement content. Note that an individual NamedRange may consist of multiple discontinuous ranges. In this case, only the content in the first range will be replaced. The other ranges and their content will be deleted. In cases where replacing or deleting any ranges would result in an invalid document structure, a 400 bad request error is returned.',
    ),
  ),
  v.metadata({ ref: 'ReplaceNamedRangeContentRequest' }),
)

export type ReplaceNamedRangeContentRequest = v.InferOutput<
  typeof ReplaceNamedRangeContentRequestSchema
>

export const UnmergeTableCellsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableRange: v.pipe(
          TableRangeSchema,
          v.description(
            'The table range specifying which cells of the table to unmerge. All merged cells in this range will be unmerged, and cells that are already unmerged will not be affected. If the range has no merged cells, the request will do nothing. If there is text in any of the merged cells, the text will remain in the "head" cell of the resulting block of unmerged cells. The "head" cell is the upper-left cell when the content direction is from left to right, and the upper-right otherwise.',
          ),
        ),
      }),
    ),
    v.description('Unmerges cells in a Table.'),
  ),
  v.metadata({ ref: 'UnmergeTableCellsRequest' }),
)

export type UnmergeTableCellsRequest = v.InferOutput<typeof UnmergeTableCellsRequestSchema>

export const DocumentStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        background: v.pipe(
          BackgroundSchema,
          v.description(
            'The background of the document. Documents cannot have a transparent background color.',
          ),
        ),
        defaultFooterId: v.pipe(
          v.string(),
          v.description(
            "The ID of the default footer. If not set, there's no default footer. This property is read-only.",
          ),
        ),
        defaultHeaderId: v.pipe(
          v.string(),
          v.description(
            "The ID of the default header. If not set, there's no default header. This property is read-only.",
          ),
        ),
        evenPageFooterId: v.pipe(
          v.string(),
          v.description(
            "The ID of the footer used only for even pages. The value of use_even_page_header_footer determines whether to use the default_footer_id or this value for the footer on even pages. If not set, there's no even page footer. This property is read-only.",
          ),
        ),
        evenPageHeaderId: v.pipe(
          v.string(),
          v.description(
            "The ID of the header used only for even pages. The value of use_even_page_header_footer determines whether to use the default_header_id or this value for the header on even pages. If not set, there's no even page header. This property is read-only.",
          ),
        ),
        firstPageFooterId: v.pipe(
          v.string(),
          v.description(
            "The ID of the footer used only for the first page. If not set then a unique footer for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_footer_id or this value for the footer on the first page. If not set, there's no first page footer. This property is read-only.",
          ),
        ),
        firstPageHeaderId: v.pipe(
          v.string(),
          v.description(
            "The ID of the header used only for the first page. If not set then a unique header for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_header_id or this value for the header on the first page. If not set, there's no first page header. This property is read-only.",
          ),
        ),
        flipPageOrientation: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether to flip the dimensions of the page_size, which allows changing the page orientation between portrait and landscape.',
          ),
        ),
        marginBottom: v.pipe(
          DimensionSchema,
          v.description(
            'The bottom page margin. Updating the bottom page margin on the document style clears the bottom page margin on all section styles.',
          ),
        ),
        marginFooter: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of space between the bottom of the page and the contents of the footer.',
          ),
        ),
        marginHeader: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of space between the top of the page and the contents of the header.',
          ),
        ),
        marginLeft: v.pipe(
          DimensionSchema,
          v.description(
            'The left page margin. Updating the left page margin on the document style clears the left page margin on all section styles. It may also cause columns to resize in all sections.',
          ),
        ),
        marginRight: v.pipe(
          DimensionSchema,
          v.description(
            'The right page margin. Updating the right page margin on the document style clears the right page margin on all section styles. It may also cause columns to resize in all sections.',
          ),
        ),
        marginTop: v.pipe(
          DimensionSchema,
          v.description(
            'The top page margin. Updating the top page margin on the document style clears the top page margin on all section styles.',
          ),
        ),
        pageNumberStart: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The page number from which to start counting the number of pages.'),
        ),
        pageSize: v.pipe(SizeSchema, v.description('The size of a page in the document.')),
        useCustomHeaderFooterMargins: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether DocumentStyle margin_header, SectionStyle margin_header and DocumentStyle margin_footer, SectionStyle margin_footer are respected. When false, the default values in the Docs editor for header and footer margin are used. This property is read-only.',
          ),
        ),
        useEvenPageHeaderFooter: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to use the even page header / footer IDs for the even pages.',
          ),
        ),
        useFirstPageHeaderFooter: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to use the first page header / footer IDs for the first page.',
          ),
        ),
      }),
    ),
    v.description('The style of the document.'),
  ),
  v.metadata({ ref: 'DocumentStyle' }),
)

export type DocumentStyle = v.InferOutput<typeof DocumentStyleSchema>

export const UpdateDocumentStyleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        documentStyle: v.pipe(
          DocumentStyleSchema,
          v.description(
            'The styles to set on the document. Certain document style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of DocumentStyle for more information.',
          ),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `document_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the background, set `fields` to `"background"`.',
          ),
        ),
      }),
    ),
    v.description('Updates the DocumentStyle.'),
  ),
  v.metadata({ ref: 'UpdateDocumentStyleRequest' }),
)

export type UpdateDocumentStyleRequest = v.InferOutput<typeof UpdateDocumentStyleRequestSchema>

export const ParagraphBorderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(OptionalColorSchema, v.description('The color of the border.')),
        dashStyle: v.pipe(
          v.picklist(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH']),
          v.description('The dash style of the border.'),
        ),
        padding: v.pipe(DimensionSchema, v.description('The padding of the border.')),
        width: v.pipe(DimensionSchema, v.description('The width of the border.')),
      }),
    ),
    v.description('A border around a paragraph.'),
  ),
  v.metadata({ ref: 'ParagraphBorder' }),
)

export type ParagraphBorder = v.InferOutput<typeof ParagraphBorderSchema>

export const ShadingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(
          OptionalColorSchema,
          v.description('The background color of this paragraph shading.'),
        ),
      }),
    ),
    v.description('The shading of a paragraph.'),
  ),
  v.metadata({ ref: 'Shading' }),
)

export type Shading = v.InferOutput<typeof ShadingSchema>

export const TabStopSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alignment: v.pipe(
          v.picklist(['TAB_STOP_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
          v.description('The alignment of this tab stop. If unset, the value defaults to START.'),
        ),
        offset: v.pipe(
          DimensionSchema,
          v.description('The offset between this tab stop and the start margin.'),
        ),
      }),
    ),
    v.description('A tab stop within a paragraph.'),
  ),
  v.metadata({ ref: 'TabStop' }),
)

export type TabStop = v.InferOutput<typeof TabStopSchema>

export const ParagraphStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alignment: v.pipe(
          v.picklist(['ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END', 'JUSTIFIED']),
          v.description('The text alignment for this paragraph.'),
        ),
        avoidWidowAndOrphan: v.pipe(
          v.boolean(),
          v.description(
            'Whether to avoid widows and orphans for the paragraph. If unset, the value is inherited from the parent.',
          ),
        ),
        borderBetween: v.pipe(
          ParagraphBorderSchema,
          v.description(
            'The border between this paragraph and the next and previous paragraphs. If unset, the value is inherited from the parent. The between border is rendered when the adjacent paragraph has the same border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
          ),
        ),
        borderBottom: v.pipe(
          ParagraphBorderSchema,
          v.description(
            'The border at the bottom of this paragraph. If unset, the value is inherited from the parent. The bottom border is rendered when the paragraph below has different border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
          ),
        ),
        borderLeft: v.pipe(
          ParagraphBorderSchema,
          v.description(
            'The border to the left of this paragraph. If unset, the value is inherited from the parent. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
          ),
        ),
        borderRight: v.pipe(
          ParagraphBorderSchema,
          v.description(
            'The border to the right of this paragraph. If unset, the value is inherited from the parent. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
          ),
        ),
        borderTop: v.pipe(
          ParagraphBorderSchema,
          v.description(
            'The border at the top of this paragraph. If unset, the value is inherited from the parent. The top border is rendered when the paragraph above has different border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
          ),
        ),
        direction: v.pipe(
          v.picklist(['CONTENT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT']),
          v.description(
            'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since paragraph direction is not inherited.',
          ),
        ),
        headingId: v.pipe(
          v.string(),
          v.description(
            'The heading ID of the paragraph. If empty, then this paragraph is not a heading. This property is read-only.',
          ),
        ),
        indentEnd: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of indentation for the paragraph on the side that corresponds to the end of the text, based on the current paragraph direction. If unset, the value is inherited from the parent.',
          ),
        ),
        indentFirstLine: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of indentation for the first line of the paragraph. If unset, the value is inherited from the parent.',
          ),
        ),
        indentStart: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of indentation for the paragraph on the side that corresponds to the start of the text, based on the current paragraph direction. If unset, the value is inherited from the parent.',
          ),
        ),
        keepLinesTogether: v.pipe(
          v.boolean(),
          v.description(
            'Whether all lines of the paragraph should be laid out on the same page or column if possible. If unset, the value is inherited from the parent.',
          ),
        ),
        keepWithNext: v.pipe(
          v.boolean(),
          v.description(
            'Whether at least a part of this paragraph should be laid out on the same page or column as the next paragraph if possible. If unset, the value is inherited from the parent.',
          ),
        ),
        lineSpacing: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The amount of space between lines, as a percentage of normal, where normal is represented as 100.0. If unset, the value is inherited from the parent.',
          ),
        ),
        namedStyleType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The named style type of the paragraph. Since updating the named style type affects other properties within ParagraphStyle, the named style type is applied before the other properties are updated.',
          ),
        ),
        pageBreakBefore: v.pipe(
          v.boolean(),
          v.description(
            'Whether the current paragraph should always start at the beginning of a page. If unset, the value is inherited from the parent. Attempting to update page_break_before for paragraphs in unsupported regions, including Table, Header, Footer and Footnote, can result in an invalid document state that returns a 400 bad request error.',
          ),
        ),
        shading: v.pipe(
          ShadingSchema,
          v.description(
            'The shading of the paragraph. If unset, the value is inherited from the parent.',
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
        tabStops: v.pipe(
          v.array(TabStopSchema),
          v.description(
            'A list of the tab stops for this paragraph. The list of tab stops is not inherited. This property is read-only.',
          ),
        ),
      }),
    ),
    v.description(
      "Styles that apply to a whole paragraph. Inherited paragraph styles are represented as unset fields in this message. A paragraph style's parent depends on where the paragraph style is defined: * The ParagraphStyle on a Paragraph inherits from the paragraph's corresponding named style type. * The ParagraphStyle on a named style inherits from the normal text named style. * The ParagraphStyle of the normal text named style inherits from the default paragraph style in the Docs editor. * The ParagraphStyle on a Paragraph element that's contained in a table may inherit its paragraph style from the table style. If the paragraph style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
    ),
  ),
  v.metadata({ ref: 'ParagraphStyle' }),
)

export type ParagraphStyle = v.InferOutput<typeof ParagraphStyleSchema>

export const UpdateParagraphStyleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `paragraph_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph style\'s alignment property, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        paragraphStyle: v.pipe(
          ParagraphStyleSchema,
          v.description(
            'The styles to set on the paragraphs. Certain paragraph style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of ParagraphStyle for more information.',
          ),
        ),
        range: v.pipe(RangeSchema, v.description('The range overlapping the paragraphs to style.')),
      }),
    ),
    v.description('Update the styling of all paragraphs that overlap with the given range.'),
  ),
  v.metadata({ ref: 'UpdateParagraphStyleRequest' }),
)

export type UpdateParagraphStyleRequest = v.InferOutput<typeof UpdateParagraphStyleRequestSchema>

export const SectionColumnPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paddingEnd: v.pipe(DimensionSchema, v.description('The padding at the end of the column.')),
        width: v.pipe(DimensionSchema, v.description('Output only. The width of the column.')),
      }),
    ),
    v.description("Properties that apply to a section's column."),
  ),
  v.metadata({ ref: 'SectionColumnProperties' }),
)

export type SectionColumnProperties = v.InferOutput<typeof SectionColumnPropertiesSchema>

export const SectionStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnProperties: v.pipe(
          v.array(SectionColumnPropertiesSchema),
          v.description(
            "The section's columns properties. If empty, the section contains one column with the default properties in the Docs editor. A section can be updated to have no more than 3 columns. When updating this property, setting a concrete value is required. Unsetting this property will result in a 400 bad request error.",
          ),
        ),
        columnSeparatorStyle: v.pipe(
          v.picklist(['COLUMN_SEPARATOR_STYLE_UNSPECIFIED', 'NONE', 'BETWEEN_EACH_COLUMN']),
          v.description(
            "The style of column separators. This style can be set even when there's one column in the section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
          ),
        ),
        contentDirection: v.pipe(
          v.picklist(['CONTENT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT']),
          v.description(
            'The content direction of this section. If unset, the value defaults to LEFT_TO_RIGHT. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
          ),
        ),
        defaultFooterId: v.pipe(
          v.string(),
          v.description(
            "The ID of the default footer. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_footer_id. This property is read-only.",
          ),
        ),
        defaultHeaderId: v.pipe(
          v.string(),
          v.description(
            "The ID of the default header. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_header_id. This property is read-only.",
          ),
        ),
        evenPageFooterId: v.pipe(
          v.string(),
          v.description(
            "The ID of the footer used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the footers on even pages in the section. If it is false, the footers on even pages use the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_footer_id. This property is read-only.",
          ),
        ),
        evenPageHeaderId: v.pipe(
          v.string(),
          v.description(
            "The ID of the header used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the headers on even pages in the section. If it is false, the headers on even pages use the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_header_id. This property is read-only.",
          ),
        ),
        firstPageFooterId: v.pipe(
          v.string(),
          v.description(
            "The ID of the footer used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the footer on the first page of the section. If it's false, the footer on the first page of the section uses the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_footer_id. This property is read-only.",
          ),
        ),
        firstPageHeaderId: v.pipe(
          v.string(),
          v.description(
            "The ID of the header used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the header on the first page of the section. If it's false, the header on the first page of the section uses the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_header_id. This property is read-only.",
          ),
        ),
        flipPageOrientation: v.pipe(
          v.boolean(),
          v.description(
            "Optional. Indicates whether to flip the dimensions of DocumentStyle's page_size for this section, which allows changing the page orientation between portrait and landscape. If unset, the value inherits from DocumentStyle's flip_page_orientation. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
          ),
        ),
        marginBottom: v.pipe(
          DimensionSchema,
          v.description(
            'The bottom page margin of the section. If unset, the value defaults to margin_bottom from DocumentStyle. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
          ),
        ),
        marginFooter: v.pipe(
          DimensionSchema,
          v.description(
            'The footer margin of the section. If unset, the value defaults to margin_footer from DocumentStyle. If updated, use_custom_header_footer_margins is set to true on DocumentStyle. The value of use_custom_header_footer_margins on DocumentStyle indicates if a footer margin is being respected for this section When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
          ),
        ),
        marginHeader: v.pipe(
          DimensionSchema,
          v.description(
            'The header margin of the section. If unset, the value defaults to margin_header from DocumentStyle. If updated, use_custom_header_footer_margins is set to true on DocumentStyle. The value of use_custom_header_footer_margins on DocumentStyle indicates if a header margin is being respected for this section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
          ),
        ),
        marginLeft: v.pipe(
          DimensionSchema,
          v.description(
            "The left page margin of the section. If unset, the value defaults to margin_left from DocumentStyle. Updating the left margin causes columns in this section to resize. Since the margin affects column width, it's applied before column properties. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
          ),
        ),
        marginRight: v.pipe(
          DimensionSchema,
          v.description(
            "The right page margin of the section. If unset, the value defaults to margin_right from DocumentStyle. Updating the right margin causes columns in this section to resize. Since the margin affects column width, it's applied before column properties. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
          ),
        ),
        marginTop: v.pipe(
          DimensionSchema,
          v.description(
            'The top page margin of the section. If unset, the value defaults to margin_top from DocumentStyle. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
          ),
        ),
        pageNumberStart: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The page number from which to start counting the number of pages for this section. If unset, page numbering continues from the previous section. If the value is unset in the first SectionBreak, refer to DocumentStyle's page_number_start. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
          ),
        ),
        sectionType: v.pipe(
          v.picklist(['SECTION_TYPE_UNSPECIFIED', 'CONTINUOUS', 'NEXT_PAGE']),
          v.description('Output only. The type of section.'),
        ),
        useFirstPageHeaderFooter: v.pipe(
          v.boolean(),
          v.description(
            "Indicates whether to use the first page header / footer IDs for the first page of the section. If unset, it inherits from DocumentStyle's use_first_page_header_footer for the first section. If the value is unset for subsequent sectors, it should be interpreted as false. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
          ),
        ),
      }),
    ),
    v.description('The styling that applies to a section.'),
  ),
  v.metadata({ ref: 'SectionStyle' }),
)

export type SectionStyle = v.InferOutput<typeof SectionStyleSchema>

export const UpdateSectionStyleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `section_style` is implied and must not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the left margin, set `fields` to `"margin_left"`.',
          ),
        ),
        range: v.pipe(
          RangeSchema,
          v.description(
            'The range overlapping the sections to style. Because section breaks can only be inserted inside the body, the segment ID field must be empty.',
          ),
        ),
        sectionStyle: v.pipe(
          SectionStyleSchema,
          v.description(
            'The styles to be set on the section. Certain section style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of SectionStyle for more information.',
          ),
        ),
      }),
    ),
    v.description('Updates the SectionStyle.'),
  ),
  v.metadata({ ref: 'UpdateSectionStyleRequest' }),
)

export type UpdateSectionStyleRequest = v.InferOutput<typeof UpdateSectionStyleRequestSchema>

export const TableCellBorderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          OptionalColorSchema,
          v.description('The color of the border. This color cannot be transparent.'),
        ),
        dashStyle: v.pipe(
          v.picklist(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH']),
          v.description('The dash style of the border.'),
        ),
        width: v.pipe(DimensionSchema, v.description('The width of the border.')),
      }),
    ),
    v.description(
      'A border around a table cell. Table cell borders cannot be transparent. To hide a table cell border, make its width 0.',
    ),
  ),
  v.metadata({ ref: 'TableCellBorder' }),
)

export type TableCellBorder = v.InferOutput<typeof TableCellBorderSchema>

export const TableCellStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(
          OptionalColorSchema,
          v.description('The background color of the cell.'),
        ),
        borderBottom: v.pipe(
          TableCellBorderSchema,
          v.description('The bottom border of the cell.'),
        ),
        borderLeft: v.pipe(TableCellBorderSchema, v.description('The left border of the cell.')),
        borderRight: v.pipe(TableCellBorderSchema, v.description('The right border of the cell.')),
        borderTop: v.pipe(TableCellBorderSchema, v.description('The top border of the cell.')),
        columnSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The column span of the cell. This property is read-only.'),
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
            'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Docs editor.',
          ),
        ),
        paddingBottom: v.pipe(DimensionSchema, v.description('The bottom padding of the cell.')),
        paddingLeft: v.pipe(DimensionSchema, v.description('The left padding of the cell.')),
        paddingRight: v.pipe(DimensionSchema, v.description('The right padding of the cell.')),
        paddingTop: v.pipe(DimensionSchema, v.description('The top padding of the cell.')),
        rowSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The row span of the cell. This property is read-only.'),
        ),
      }),
    ),
    v.description(
      "The style of a TableCell. Inherited table cell styles are represented as unset fields in this message. A table cell style can inherit from the table's style.",
    ),
  ),
  v.metadata({ ref: 'TableCellStyle' }),
)

export type TableCellStyle = v.InferOutput<typeof TableCellStyleSchema>

export const UpdateTableCellStyleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `tableCellStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background color, set `fields` to `"backgroundColor"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        tableCellStyle: v.pipe(
          TableCellStyleSchema,
          v.description(
            'The style to set on the table cells. When updating borders, if a cell shares a border with an adjacent cell, the corresponding border property of the adjacent cell is updated as well. Borders that are merged and invisible are not updated. Since updating a border shared by adjacent cells in the same request can cause conflicting border updates, border updates are applied in the following order: - `border_right` - `border_left` - `border_bottom` - `border_top`',
          ),
        ),
        tableRange: v.pipe(
          TableRangeSchema,
          v.description(
            'The table range representing the subset of the table to which the updates are applied.',
          ),
        ),
        tableStartLocation: v.pipe(
          LocationSchema,
          v.description(
            'The location where the table starts in the document. When specified, the updates are applied to all the cells in the table.',
          ),
        ),
      }),
    ),
    v.description('Updates the style of a range of table cells.'),
  ),
  v.metadata({ ref: 'UpdateTableCellStyleRequest' }),
)

export type UpdateTableCellStyleRequest = v.InferOutput<typeof UpdateTableCellStyleRequestSchema>

export const TableColumnPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        width: v.pipe(
          DimensionSchema,
          v.description(
            "The width of the column. Set when the column's `width_type` is FIXED_WIDTH.",
          ),
        ),
        widthType: v.pipe(
          v.picklist(['WIDTH_TYPE_UNSPECIFIED', 'EVENLY_DISTRIBUTED', 'FIXED_WIDTH']),
          v.description('The width type of the column.'),
        ),
      }),
    ),
    v.description('The properties of a column in a table.'),
  ),
  v.metadata({ ref: 'TableColumnProperties' }),
)

export type TableColumnProperties = v.InferOutput<typeof TableColumnPropertiesSchema>

export const UpdateTableColumnPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnIndices: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The list of zero-based column indices whose property should be updated. If no indices are specified, all columns will be updated.',
          ),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"width"`.',
          ),
        ),
        tableColumnProperties: v.pipe(
          TableColumnPropertiesSchema,
          v.description(
            'The table column properties to update. If the value of `table_column_properties#width` is less than 5 points (5/72 inch), a 400 bad request error is returned.',
          ),
        ),
        tableStartLocation: v.pipe(
          LocationSchema,
          v.description('The location where the table starts in the document.'),
        ),
      }),
    ),
    v.description('Updates the TableColumnProperties of columns in a table.'),
  ),
  v.metadata({ ref: 'UpdateTableColumnPropertiesRequest' }),
)

export type UpdateTableColumnPropertiesRequest = v.InferOutput<
  typeof UpdateTableColumnPropertiesRequestSchema
>

export const TableRowStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        minRowHeight: v.pipe(
          DimensionSchema,
          v.description(
            "The minimum height of the row. The row will be rendered in the Docs editor at a height equal to or greater than this value in order to show all the content in the row's cells.",
          ),
        ),
        preventOverflow: v.pipe(
          v.boolean(),
          v.description('Whether the row cannot overflow across page or column boundaries.'),
        ),
        tableHeader: v.pipe(v.boolean(), v.description('Whether the row is a table header.')),
      }),
    ),
    v.description('Styles that apply to a table row.'),
  ),
  v.metadata({ ref: 'TableRowStyle' }),
)

export type TableRowStyle = v.InferOutput<typeof TableRowStyleSchema>

export const UpdateTableRowStyleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `tableRowStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`.',
          ),
        ),
        rowIndices: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The list of zero-based row indices whose style should be updated. If no indices are specified, all rows will be updated.',
          ),
        ),
        tableRowStyle: v.pipe(
          TableRowStyleSchema,
          v.description('The styles to be set on the rows.'),
        ),
        tableStartLocation: v.pipe(
          LocationSchema,
          v.description('The location where the table starts in the document.'),
        ),
      }),
    ),
    v.description('Updates the TableRowStyle of rows in a table.'),
  ),
  v.metadata({ ref: 'UpdateTableRowStyleRequest' }),
)

export type UpdateTableRowStyleRequest = v.InferOutput<typeof UpdateTableRowStyleRequestSchema>

export const UpdateTextStyleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `text_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
          ),
        ),
        range: v.pipe(
          RangeSchema,
          v.description(
            "The range of text to style. The range may be extended to include adjacent newlines. If the range fully contains a paragraph belonging to a list, the paragraph's bullet is also updated with the matching text style. Ranges cannot be inserted inside a relative UpdateTextStyleRequest.",
          ),
        ),
        textStyle: v.pipe(
          TextStyleSchema,
          v.description(
            'The styles to set on the text. If the value for a particular style matches that of the parent, that style will be set to inherit. Certain text style changes may cause other changes in order to to mirror the behavior of the Docs editor. See the documentation of TextStyle for more information.',
          ),
        ),
      }),
    ),
    v.description('Update the styling of text.'),
  ),
  v.metadata({ ref: 'UpdateTextStyleRequest' }),
)

export type UpdateTextStyleRequest = v.InferOutput<typeof UpdateTextStyleRequestSchema>

export const RequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createFooter: v.pipe(CreateFooterRequestSchema, v.description('Creates a footer.')),
        createFootnote: v.pipe(CreateFootnoteRequestSchema, v.description('Creates a footnote.')),
        createHeader: v.pipe(CreateHeaderRequestSchema, v.description('Creates a header.')),
        createNamedRange: v.pipe(
          CreateNamedRangeRequestSchema,
          v.description('Creates a named range.'),
        ),
        createParagraphBullets: v.pipe(
          CreateParagraphBulletsRequestSchema,
          v.description('Creates bullets for paragraphs.'),
        ),
        deleteContentRange: v.pipe(
          DeleteContentRangeRequestSchema,
          v.description('Deletes content from the document.'),
        ),
        deleteFooter: v.pipe(
          DeleteFooterRequestSchema,
          v.description('Deletes a footer from the document.'),
        ),
        deleteHeader: v.pipe(
          DeleteHeaderRequestSchema,
          v.description('Deletes a header from the document.'),
        ),
        deleteNamedRange: v.pipe(
          DeleteNamedRangeRequestSchema,
          v.description('Deletes a named range.'),
        ),
        deleteParagraphBullets: v.pipe(
          DeleteParagraphBulletsRequestSchema,
          v.description('Deletes bullets from paragraphs.'),
        ),
        deletePositionedObject: v.pipe(
          DeletePositionedObjectRequestSchema,
          v.description('Deletes a positioned object from the document.'),
        ),
        deleteTableColumn: v.pipe(
          DeleteTableColumnRequestSchema,
          v.description('Deletes a column from a table.'),
        ),
        deleteTableRow: v.pipe(
          DeleteTableRowRequestSchema,
          v.description('Deletes a row from a table.'),
        ),
        insertInlineImage: v.pipe(
          InsertInlineImageRequestSchema,
          v.description('Inserts an inline image at the specified location.'),
        ),
        insertPageBreak: v.pipe(
          InsertPageBreakRequestSchema,
          v.description('Inserts a page break at the specified location.'),
        ),
        insertSectionBreak: v.pipe(
          InsertSectionBreakRequestSchema,
          v.description('Inserts a section break at the specified location.'),
        ),
        insertTable: v.pipe(
          InsertTableRequestSchema,
          v.description('Inserts a table at the specified location.'),
        ),
        insertTableColumn: v.pipe(
          InsertTableColumnRequestSchema,
          v.description('Inserts an empty column into a table.'),
        ),
        insertTableRow: v.pipe(
          InsertTableRowRequestSchema,
          v.description('Inserts an empty row into a table.'),
        ),
        insertText: v.pipe(
          InsertTextRequestSchema,
          v.description('Inserts text at the specified location.'),
        ),
        mergeTableCells: v.pipe(
          MergeTableCellsRequestSchema,
          v.description('Merges cells in a table.'),
        ),
        pinTableHeaderRows: v.pipe(
          PinTableHeaderRowsRequestSchema,
          v.description('Updates the number of pinned header rows in a table.'),
        ),
        replaceAllText: v.pipe(
          ReplaceAllTextRequestSchema,
          v.description('Replaces all instances of the specified text.'),
        ),
        replaceImage: v.pipe(
          ReplaceImageRequestSchema,
          v.description('Replaces an image in the document.'),
        ),
        replaceNamedRangeContent: v.pipe(
          ReplaceNamedRangeContentRequestSchema,
          v.description('Replaces the content in a named range.'),
        ),
        unmergeTableCells: v.pipe(
          UnmergeTableCellsRequestSchema,
          v.description('Unmerges cells in a table.'),
        ),
        updateDocumentStyle: v.pipe(
          UpdateDocumentStyleRequestSchema,
          v.description('Updates the style of the document.'),
        ),
        updateParagraphStyle: v.pipe(
          UpdateParagraphStyleRequestSchema,
          v.description('Updates the paragraph style at the specified range.'),
        ),
        updateSectionStyle: v.pipe(
          UpdateSectionStyleRequestSchema,
          v.description('Updates the section style of the specified range.'),
        ),
        updateTableCellStyle: v.pipe(
          UpdateTableCellStyleRequestSchema,
          v.description('Updates the style of table cells.'),
        ),
        updateTableColumnProperties: v.pipe(
          UpdateTableColumnPropertiesRequestSchema,
          v.description('Updates the properties of columns in a table.'),
        ),
        updateTableRowStyle: v.pipe(
          UpdateTableRowStyleRequestSchema,
          v.description('Updates the row style in a table.'),
        ),
        updateTextStyle: v.pipe(
          UpdateTextStyleRequestSchema,
          v.description('Updates the text style at the specified range.'),
        ),
      }),
    ),
    v.description('A single update to apply to a document.'),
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
            'The optional revision ID of the document the write request is applied to. If this is not the latest revision of the document, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.',
          ),
        ),
        targetRevisionId: v.pipe(
          v.string(),
          v.description(
            "The optional target revision ID of the document the write request is applied to. If collaborator changes have occurred after the document was read using the API, the changes produced by this write request are applied against the collaborator changes. This results in a new revision of the document that incorporates both the collaborator changes and the changes in the request, with the Docs server resolving conflicting changes. When using target revision ID, the API client can be thought of as another collaborator of the document. The target revision ID can only be used to write to recent versions of a document. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 bad request error. The request should be tried again after retrieving the latest version of the document. Usually a revision ID remains valid for use as a target revision for several minutes after it's read, but for frequently edited documents this window might be shorter.",
          ),
        ),
      }),
    ),
    v.description('Provides control over how write requests are executed.'),
  ),
  v.metadata({ ref: 'WriteControl' }),
)

export type WriteControl = v.InferOutput<typeof WriteControlSchema>

export const BatchUpdateDocumentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requests: v.pipe(
          v.array(RequestSchema),
          v.description('A list of updates to apply to the document.'),
        ),
        writeControl: v.pipe(
          WriteControlSchema,
          v.description('Provides control over how write requests are executed.'),
        ),
      }),
    ),
    v.description('Request message for BatchUpdateDocument.'),
  ),
  v.metadata({ ref: 'BatchUpdateDocumentRequest' }),
)

export type BatchUpdateDocumentRequest = v.InferOutput<typeof BatchUpdateDocumentRequestSchema>

export const CreateFooterResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ footerId: v.pipe(v.string(), v.description('The ID of the created footer.')) }),
    ),
    v.description('The result of creating a footer.'),
  ),
  v.metadata({ ref: 'CreateFooterResponse' }),
)

export type CreateFooterResponse = v.InferOutput<typeof CreateFooterResponseSchema>

export const CreateFootnoteResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        footnoteId: v.pipe(v.string(), v.description('The ID of the created footnote.')),
      }),
    ),
    v.description('The result of creating a footnote.'),
  ),
  v.metadata({ ref: 'CreateFootnoteResponse' }),
)

export type CreateFootnoteResponse = v.InferOutput<typeof CreateFootnoteResponseSchema>

export const CreateHeaderResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ headerId: v.pipe(v.string(), v.description('The ID of the created header.')) }),
    ),
    v.description('The result of creating a header.'),
  ),
  v.metadata({ ref: 'CreateHeaderResponse' }),
)

export type CreateHeaderResponse = v.InferOutput<typeof CreateHeaderResponseSchema>

export const CreateNamedRangeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namedRangeId: v.pipe(v.string(), v.description('The ID of the created named range.')),
      }),
    ),
    v.description('The result of creating a named range.'),
  ),
  v.metadata({ ref: 'CreateNamedRangeResponse' }),
)

export type CreateNamedRangeResponse = v.InferOutput<typeof CreateNamedRangeResponseSchema>

export const InsertInlineImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The ID of the created InlineObject.')),
      }),
    ),
    v.description('The result of inserting an inline image.'),
  ),
  v.metadata({ ref: 'InsertInlineImageResponse' }),
)

export type InsertInlineImageResponse = v.InferOutput<typeof InsertInlineImageResponseSchema>

export const InsertInlineSheetsChartResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The object ID of the inserted chart.')),
      }),
    ),
    v.description('The result of inserting an embedded Google Sheets chart.'),
  ),
  v.metadata({ ref: 'InsertInlineSheetsChartResponse' }),
)

export type InsertInlineSheetsChartResponse = v.InferOutput<
  typeof InsertInlineSheetsChartResponseSchema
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
        createFooter: v.pipe(
          CreateFooterResponseSchema,
          v.description('The result of creating a footer.'),
        ),
        createFootnote: v.pipe(
          CreateFootnoteResponseSchema,
          v.description('The result of creating a footnote.'),
        ),
        createHeader: v.pipe(
          CreateHeaderResponseSchema,
          v.description('The result of creating a header.'),
        ),
        createNamedRange: v.pipe(
          CreateNamedRangeResponseSchema,
          v.description('The result of creating a named range.'),
        ),
        insertInlineImage: v.pipe(
          InsertInlineImageResponseSchema,
          v.description('The result of inserting an inline image.'),
        ),
        insertInlineSheetsChart: v.pipe(
          InsertInlineSheetsChartResponseSchema,
          v.description('The result of inserting an inline Google Sheets chart.'),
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

export const BatchUpdateDocumentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        documentId: v.pipe(
          v.string(),
          v.description('The ID of the document to which the updates were applied to.'),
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
    v.description('Response message from a BatchUpdateDocument request.'),
  ),
  v.metadata({ ref: 'BatchUpdateDocumentResponse' }),
)

export type BatchUpdateDocumentResponse = v.InferOutput<typeof BatchUpdateDocumentResponseSchema>

export const BulletSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listId: v.pipe(v.string(), v.description('The ID of the list this paragraph belongs to.')),
        nestingLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The nesting level of this paragraph in the list.'),
        ),
        textStyle: v.pipe(
          TextStyleSchema,
          v.description('The paragraph-specific text style applied to this bullet.'),
        ),
      }),
    ),
    v.description('Describes the bullet of a paragraph.'),
  ),
  v.metadata({ ref: 'Bullet' }),
)

export type Bullet = v.InferOutput<typeof BulletSchema>

export const ColumnBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. A ColumnBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description(
            'The suggested text style changes to this ColumnBreak, keyed by suggestion ID.',
          ),
        ),
        textStyle: v.pipe(
          TextStyleSchema,
          v.description(
            'The text style of this ColumnBreak. Similar to text content, like text runs and footnote references, the text style of a column break can affect content layout as well as the styling of text inserted next to it.',
          ),
        ),
      }),
    ),
    v.description(
      'A ParagraphElement representing a column break. A column break makes the subsequent text start at the top of the next column.',
    ),
  ),
  v.metadata({ ref: 'ColumnBreak' }),
)

export type ColumnBreak = v.InferOutput<typeof ColumnBreakSchema>

export const EquationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. An Equation may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
      }),
    ),
    v.description('A ParagraphElement representing an equation.'),
  ),
  v.metadata({ ref: 'Equation' }),
)

export type Equation = v.InferOutput<typeof EquationSchema>

export const FootnoteReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        footnoteId: v.pipe(
          v.string(),
          v.description(
            'The ID of the footnote that contains the content of this footnote reference.',
          ),
        ),
        footnoteNumber: v.pipe(v.string(), v.description('The rendered number of this footnote.')),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. A FootnoteReference may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description(
            'The suggested text style changes to this FootnoteReference, keyed by suggestion ID.',
          ),
        ),
        textStyle: v.pipe(
          TextStyleSchema,
          v.description('The text style of this FootnoteReference.'),
        ),
      }),
    ),
    v.description(
      'A ParagraphElement representing a footnote reference. A footnote reference is the inline content rendered with a number and is used to identify the footnote.',
    ),
  ),
  v.metadata({ ref: 'FootnoteReference' }),
)

export type FootnoteReference = v.InferOutput<typeof FootnoteReferenceSchema>

export const HorizontalRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested insertion IDs. A HorizontalRule may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description(
            'The suggested text style changes to this HorizontalRule, keyed by suggestion ID.',
          ),
        ),
        textStyle: v.pipe(
          TextStyleSchema,
          v.description(
            'The text style of this HorizontalRule. Similar to text content, like text runs and footnote references, the text style of a horizontal rule can affect content layout as well as the styling of text inserted next to it.',
          ),
        ),
      }),
    ),
    v.description('A ParagraphElement representing a horizontal line.'),
  ),
  v.metadata({ ref: 'HorizontalRule' }),
)

export type HorizontalRule = v.InferOutput<typeof HorizontalRuleSchema>

export const InlineObjectElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inlineObjectId: v.pipe(
          v.string(),
          v.description('The ID of the InlineObject this element contains.'),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. An InlineObjectElement may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description(
            'The suggested text style changes to this InlineObject, keyed by suggestion ID.',
          ),
        ),
        textStyle: v.pipe(
          TextStyleSchema,
          v.description(
            'The text style of this InlineObjectElement. Similar to text content, like text runs and footnote references, the text style of an inline object element can affect content layout as well as the styling of text inserted next to it.',
          ),
        ),
      }),
    ),
    v.description('A ParagraphElement that contains an InlineObject.'),
  ),
  v.metadata({ ref: 'InlineObjectElement' }),
)

export type InlineObjectElement = v.InferOutput<typeof InlineObjectElementSchema>

export const PageBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. A PageBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description(
            'The suggested text style changes to this PageBreak, keyed by suggestion ID.',
          ),
        ),
        textStyle: v.pipe(
          TextStyleSchema,
          v.description(
            'The text style of this PageBreak. Similar to text content, like text runs and footnote references, the text style of a page break can affect content layout as well as the styling of text inserted next to it.',
          ),
        ),
      }),
    ),
    v.description(
      'A ParagraphElement representing a page break. A page break makes the subsequent text start at the top of the next page.',
    ),
  ),
  v.metadata({ ref: 'PageBreak' }),
)

export type PageBreak = v.InferOutput<typeof PageBreakSchema>

export const PersonPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description(
            'Output only. The email address linked to this Person. This field is always present.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Output only. The name of the person if it's displayed in the link text instead of the person's email address.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Properties specific to a linked Person.'),
  ),
  v.metadata({ ref: 'PersonProperties' }),
)

export type PersonProperties = v.InferOutput<typeof PersonPropertiesSchema>

export const PersonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        personId: v.pipe(
          v.string(),
          v.description('Output only. The unique ID of this link.'),
          v.metadata({ readOnly: true }),
        ),
        personProperties: v.pipe(
          PersonPropertiesSchema,
          v.description(
            'Output only. The properties of this Person. This field is always present.',
          ),
          v.metadata({ readOnly: true }),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "IDs for suggestions that remove this person link from the document. A Person might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "IDs for suggestions that insert this person link into the document. A Person might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description('The suggested text style changes to this Person, keyed by suggestion ID.'),
        ),
        textStyle: v.pipe(TextStyleSchema, v.description('The text style of this Person.')),
      }),
    ),
    v.description(
      "A person or email address mentioned in a document. These mentions behave as a single, immutable element containing the person's name or email address.",
    ),
  ),
  v.metadata({ ref: 'Person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const RichLinkPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mimeType: v.pipe(
          v.string(),
          v.description(
            "Output only. The [MIME type](https://developers.google.com/drive/api/v3/mime-types) of the RichLink, if there's one (for example, when it's a file in Drive).",
          ),
          v.metadata({ readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Output only. The title of the RichLink as displayed in the link. This title matches the title of the linked resource at the time of the insertion or last update of the link. This field is always present.',
          ),
          v.metadata({ readOnly: true }),
        ),
        uri: v.pipe(
          v.string(),
          v.description('Output only. The URI to the RichLink. This is always present.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Properties specific to a RichLink.'),
  ),
  v.metadata({ ref: 'RichLinkProperties' }),
)

export type RichLinkProperties = v.InferOutput<typeof RichLinkPropertiesSchema>

export const RichLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        richLinkId: v.pipe(
          v.string(),
          v.description('Output only. The ID of this link.'),
          v.metadata({ readOnly: true }),
        ),
        richLinkProperties: v.pipe(
          RichLinkPropertiesSchema,
          v.description(
            'Output only. The properties of this RichLink. This field is always present.',
          ),
          v.metadata({ readOnly: true }),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "IDs for suggestions that remove this link from the document. A RichLink might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "IDs for suggestions that insert this link into the document. A RichLink might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description(
            'The suggested text style changes to this RichLink, keyed by suggestion ID.',
          ),
        ),
        textStyle: v.pipe(TextStyleSchema, v.description('The text style of this RichLink.')),
      }),
    ),
    v.description(
      'A link to a Google resource (such as a file in Drive, a YouTube video, or a Calendar event).',
    ),
  ),
  v.metadata({ ref: 'RichLink' }),
)

export type RichLink = v.InferOutput<typeof RichLinkSchema>

export const TextRunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'The text of this run. Any non-text elements in the run are replaced with the Unicode character U+E907.',
          ),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. A TextRun may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        suggestedTextStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTextStyleSchema),
          v.description('The suggested text style changes to this run, keyed by suggestion ID.'),
        ),
        textStyle: v.pipe(TextStyleSchema, v.description('The text style of this run.')),
      }),
    ),
    v.description(
      'A ParagraphElement that represents a run of text that all has the same styling.',
    ),
  ),
  v.metadata({ ref: 'TextRun' }),
)

export type TextRun = v.InferOutput<typeof TextRunSchema>

export const ParagraphElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoText: v.pipe(AutoTextSchema, v.description('An auto text paragraph element.')),
        columnBreak: v.pipe(ColumnBreakSchema, v.description('A column break paragraph element.')),
        endIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-base end index of this paragraph element, exclusive, in UTF-16 code units.',
          ),
        ),
        equation: v.pipe(EquationSchema, v.description('An equation paragraph element.')),
        footnoteReference: v.pipe(
          FootnoteReferenceSchema,
          v.description('A footnote reference paragraph element.'),
        ),
        horizontalRule: v.pipe(
          HorizontalRuleSchema,
          v.description('A horizontal rule paragraph element.'),
        ),
        inlineObjectElement: v.pipe(
          InlineObjectElementSchema,
          v.description('An inline object paragraph element.'),
        ),
        pageBreak: v.pipe(PageBreakSchema, v.description('A page break paragraph element.')),
        person: v.pipe(
          PersonSchema,
          v.description('A paragraph element that links to a person or email address.'),
        ),
        richLink: v.pipe(
          RichLinkSchema,
          v.description(
            'A paragraph element that links to a Google resource (such as a file in Google Drive, a YouTube video, or a Calendar event.)',
          ),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based start index of this paragraph element, in UTF-16 code units.',
          ),
        ),
        textRun: v.pipe(TextRunSchema, v.description('A text run paragraph element.')),
      }),
    ),
    v.description('A ParagraphElement describes content within a Paragraph.'),
  ),
  v.metadata({ ref: 'ParagraphElement' }),
)

export type ParagraphElement = v.InferOutput<typeof ParagraphElementSchema>

export const BulletSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to the list_id.'),
        ),
        nestingLevelSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to the nesting_level.'),
        ),
        textStyleSuggestionState: v.pipe(
          TextStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in text style have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base Bullet have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'BulletSuggestionState' }),
)

export type BulletSuggestionState = v.InferOutput<typeof BulletSuggestionStateSchema>

export const SuggestedBulletSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bullet: v.pipe(
          BulletSchema,
          v.description(
            'A Bullet that only includes the changes made in this suggestion. This can be used along with the bullet_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        bulletSuggestionState: v.pipe(
          BulletSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base Bullet have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to a Bullet.'),
  ),
  v.metadata({ ref: 'SuggestedBullet' }),
)

export type SuggestedBullet = v.InferOutput<typeof SuggestedBulletSchema>

export const ShadingSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColorSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to the Shading.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base Shading have been changed in this suggested change. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'ShadingSuggestionState' }),
)

export type ShadingSuggestionState = v.InferOutput<typeof ShadingSuggestionStateSchema>

export const ParagraphStyleSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alignmentSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to alignment.'),
        ),
        avoidWidowAndOrphanSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to avoid_widow_and_orphan.'),
        ),
        borderBetweenSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_between.'),
        ),
        borderBottomSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_bottom.'),
        ),
        borderLeftSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_left.'),
        ),
        borderRightSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_right.'),
        ),
        borderTopSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_top.'),
        ),
        directionSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to direction.'),
        ),
        headingIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to heading_id.'),
        ),
        indentEndSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to indent_end.'),
        ),
        indentFirstLineSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to indent_first_line.'),
        ),
        indentStartSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to indent_start.'),
        ),
        keepLinesTogetherSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to keep_lines_together.'),
        ),
        keepWithNextSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to keep_with_next.'),
        ),
        lineSpacingSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to line_spacing.'),
        ),
        namedStyleTypeSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to named_style_type.'),
        ),
        pageBreakBeforeSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to page_break_before.'),
        ),
        shadingSuggestionState: v.pipe(
          ShadingSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in shading have been changed in this suggestion.',
          ),
        ),
        spaceAboveSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to space_above.'),
        ),
        spaceBelowSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to space_below.'),
        ),
        spacingModeSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to spacing_mode.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'ParagraphStyleSuggestionState' }),
)

export type ParagraphStyleSuggestionState = v.InferOutput<
  typeof ParagraphStyleSuggestionStateSchema
>

export const SuggestedParagraphStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paragraphStyle: v.pipe(
          ParagraphStyleSchema,
          v.description(
            'A ParagraphStyle that only includes the changes made in this suggestion. This can be used along with the paragraph_style_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        paragraphStyleSuggestionState: v.pipe(
          ParagraphStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to a ParagraphStyle.'),
  ),
  v.metadata({ ref: 'SuggestedParagraphStyle' }),
)

export type SuggestedParagraphStyle = v.InferOutput<typeof SuggestedParagraphStyleSchema>

export const ObjectReferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ objectIds: v.pipe(v.array(v.string()), v.description('The object IDs.')) }),
    ),
    v.description('A collection of object IDs.'),
  ),
  v.metadata({ ref: 'ObjectReferences' }),
)

export type ObjectReferences = v.InferOutput<typeof ObjectReferencesSchema>

export const ParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bullet: v.pipe(
          BulletSchema,
          v.description(
            'The bullet for this paragraph. If not present, the paragraph does not belong to a list.',
          ),
        ),
        elements: v.pipe(
          v.array(ParagraphElementSchema),
          v.description('The content of the paragraph, broken down into its component parts.'),
        ),
        paragraphStyle: v.pipe(ParagraphStyleSchema, v.description('The style of this paragraph.')),
        positionedObjectIds: v.pipe(
          v.array(v.string()),
          v.description('The IDs of the positioned objects tethered to this paragraph.'),
        ),
        suggestedBulletChanges: v.pipe(
          v.record(v.string(), SuggestedBulletSchema),
          v.description("The suggested changes to this paragraph's bullet."),
        ),
        suggestedParagraphStyleChanges: v.pipe(
          v.record(v.string(), SuggestedParagraphStyleSchema),
          v.description(
            'The suggested paragraph style changes to this paragraph, keyed by suggestion ID.',
          ),
        ),
        suggestedPositionedObjectIds: v.pipe(
          v.record(v.string(), ObjectReferencesSchema),
          v.description(
            'The IDs of the positioned objects suggested to be attached to this paragraph, keyed by suggestion ID.',
          ),
        ),
      }),
    ),
    v.description(
      "A StructuralElement representing a paragraph. A paragraph is a range of content that's terminated with a newline character.",
    ),
  ),
  v.metadata({ ref: 'Paragraph' }),
)

export type Paragraph = v.InferOutput<typeof ParagraphSchema>

export const SectionBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sectionStyle: v.pipe(
          SectionStyleSchema,
          v.description('The style of the section after this section break.'),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. A SectionBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
      }),
    ),
    v.description(
      'A StructuralElement representing a section break. A section is a range of content that has the same SectionStyle. A section break represents the start of a new section, and the section style applies to the section after the section break. The document body always begins with a section break.',
    ),
  ),
  v.metadata({ ref: 'SectionBreak' }),
)

export type SectionBreak = v.InferOutput<typeof SectionBreakSchema>

export const TableRowStyleSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        minRowHeightSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to min_row_height.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'TableRowStyleSuggestionState' }),
)

export type TableRowStyleSuggestionState = v.InferOutput<typeof TableRowStyleSuggestionStateSchema>

export const SuggestedTableRowStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableRowStyle: v.pipe(
          TableRowStyleSchema,
          v.description(
            'A TableRowStyle that only includes the changes made in this suggestion. This can be used along with the table_row_style_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        tableRowStyleSuggestionState: v.pipe(
          TableRowStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to a TableRowStyle.'),
  ),
  v.metadata({ ref: 'SuggestedTableRowStyle' }),
)

export type SuggestedTableRowStyle = v.InferOutput<typeof SuggestedTableRowStyleSchema>

export const TableCellStyleSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColorSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to background_color.'),
        ),
        borderBottomSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_bottom.'),
        ),
        borderLeftSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_left.'),
        ),
        borderRightSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_right.'),
        ),
        borderTopSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to border_top.'),
        ),
        columnSpanSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to column_span.'),
        ),
        contentAlignmentSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to content_alignment.'),
        ),
        paddingBottomSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to padding_bottom.'),
        ),
        paddingLeftSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to padding_left.'),
        ),
        paddingRightSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to padding_right.'),
        ),
        paddingTopSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to padding_top.'),
        ),
        rowSpanSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to row_span.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'TableCellStyleSuggestionState' }),
)

export type TableCellStyleSuggestionState = v.InferOutput<
  typeof TableCellStyleSuggestionStateSchema
>

export const SuggestedTableCellStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableCellStyle: v.pipe(
          TableCellStyleSchema,
          v.description(
            'A TableCellStyle that only includes the changes made in this suggestion. This can be used along with the table_cell_style_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        tableCellStyleSuggestionState: v.pipe(
          TableCellStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to a TableCellStyle.'),
  ),
  v.metadata({ ref: 'SuggestedTableCellStyle' }),
)

export type SuggestedTableCellStyle = v.InferOutput<typeof SuggestedTableCellStyleSchema>

export const TableStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableColumnProperties: v.pipe(
          v.array(TableColumnPropertiesSchema),
          v.description(
            "The properties of each column. Note that in Docs, tables contain rows and rows contain cells, similar to HTML. So the properties for a row can be found on the row's table_row_style.",
          ),
        ),
      }),
    ),
    v.description('Styles that apply to a table.'),
  ),
  v.metadata({ ref: 'TableStyle' }),
)

export type TableStyle = v.InferOutput<typeof TableStyleSchema>

type StructuralElementType = {
  endIndex?: number | undefined
  paragraph?: v.InferOutput<typeof ParagraphSchema> | undefined
  sectionBreak?: v.InferOutput<typeof SectionBreakSchema> | undefined
  startIndex?: number | undefined
  table?: v.InferOutput<typeof TableSchema> | undefined
  tableOfContents?: v.InferOutput<typeof TableOfContentsSchema> | undefined
}

export const StructuralElementSchema: v.GenericSchema<StructuralElementType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
          ),
        ),
        paragraph: v.pipe(
          ParagraphSchema,
          v.description('A paragraph type of structural element.'),
        ),
        sectionBreak: v.pipe(
          SectionBreakSchema,
          v.description('A section break type of structural element.'),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based start index of this structural element, in UTF-16 code units.',
          ),
        ),
        table: v.pipe(
          v.lazy(() => TableSchema),
          v.description('A table type of structural element.'),
        ),
        tableOfContents: v.pipe(
          v.lazy(() => TableOfContentsSchema),
          v.description('A table of contents type of structural element.'),
        ),
      }),
    ),
    v.description('A StructuralElement describes content that provides structure to the document.'),
  ),
  v.metadata({ ref: 'StructuralElement' }),
)

export type StructuralElement = v.InferOutput<typeof StructuralElementSchema>

type TableType = {
  columns?: number | undefined
  rows?: number | undefined
  suggestedDeletionIds?: string[] | undefined
  suggestedInsertionIds?: string[] | undefined
  tableRows?: v.InferOutput<typeof TableRowSchema>[] | undefined
  tableStyle?: v.InferOutput<typeof TableStyleSchema> | undefined
}

export const TableSchema: v.GenericSchema<TableType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columns: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
          ),
        ),
        rows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of rows in the table.'),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        tableRows: v.pipe(
          v.array(v.lazy(() => TableRowSchema)),
          v.description('The contents and style of each row.'),
        ),
        tableStyle: v.pipe(TableStyleSchema, v.description('The style of the table.')),
      }),
    ),
    v.description('A StructuralElement representing a table.'),
  ),
  v.metadata({ ref: 'Table' }),
)

export type Table = v.InferOutput<typeof TableSchema>

type TableRowType = {
  endIndex?: number | undefined
  startIndex?: number | undefined
  suggestedDeletionIds?: string[] | undefined
  suggestedInsertionIds?: string[] | undefined
  suggestedTableRowStyleChanges?:
    | { [key: string]: v.InferOutput<typeof SuggestedTableRowStyleSchema> }
    | undefined
  tableCells?: v.InferOutput<typeof TableCellSchema>[] | undefined
  tableRowStyle?: v.InferOutput<typeof TableRowStyleSchema> | undefined
}

export const TableRowSchema: v.GenericSchema<TableRowType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based end index of this row, exclusive, in UTF-16 code units.'),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based start index of this row, in UTF-16 code units.'),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        suggestedTableRowStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTableRowStyleSchema),
          v.description('The suggested style changes to this row, keyed by suggestion ID.'),
        ),
        tableCells: v.pipe(
          v.array(v.lazy(() => TableCellSchema)),
          v.description(
            "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
          ),
        ),
        tableRowStyle: v.pipe(TableRowStyleSchema, v.description('The style of the table row.')),
      }),
    ),
    v.description('The contents and style of a row in a Table.'),
  ),
  v.metadata({ ref: 'TableRow' }),
)

export type TableRow = v.InferOutput<typeof TableRowSchema>

type TableCellType = {
  content?: v.InferOutput<typeof StructuralElementSchema>[] | undefined
  endIndex?: number | undefined
  startIndex?: number | undefined
  suggestedDeletionIds?: string[] | undefined
  suggestedInsertionIds?: string[] | undefined
  suggestedTableCellStyleChanges?:
    | { [key: string]: v.InferOutput<typeof SuggestedTableCellStyleSchema> }
    | undefined
  tableCellStyle?: v.InferOutput<typeof TableCellStyleSchema> | undefined
}

export const TableCellSchema: v.GenericSchema<TableCellType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.array(v.lazy(() => StructuralElementSchema)),
          v.description('The content of the cell.'),
        ),
        endIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based end index of this cell, exclusive, in UTF-16 code units.'),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based start index of this cell, in UTF-16 code units.'),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
          ),
        ),
        suggestedTableCellStyleChanges: v.pipe(
          v.record(v.string(), SuggestedTableCellStyleSchema),
          v.description('The suggested changes to the table cell style, keyed by suggestion ID.'),
        ),
        tableCellStyle: v.pipe(TableCellStyleSchema, v.description('The style of the cell.')),
      }),
    ),
    v.description('The contents and style of a cell in a Table.'),
  ),
  v.metadata({ ref: 'TableCell' }),
)

export type TableCell = v.InferOutput<typeof TableCellSchema>

type TableOfContentsType = {
  content?: v.InferOutput<typeof StructuralElementSchema>[] | undefined
  suggestedDeletionIds?: string[] | undefined
  suggestedInsertionIds?: string[] | undefined
}

export const TableOfContentsSchema: v.GenericSchema<TableOfContentsType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.array(v.lazy(() => StructuralElementSchema)),
          v.description('The content of the table of contents.'),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
          ),
        ),
      }),
    ),
    v.description('A StructuralElement representing a table of contents.'),
  ),
  v.metadata({ ref: 'TableOfContents' }),
)

export type TableOfContents = v.InferOutput<typeof TableOfContentsSchema>

export const BodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.array(StructuralElementSchema),
          v.description(
            "The contents of the body. The indexes for the body's content begin at zero.",
          ),
        ),
      }),
    ),
    v.description(
      'The document body. The body typically contains the full document contents except for headers, footers, and footnotes.',
    ),
  ),
  v.metadata({ ref: 'Body' }),
)

export type Body = v.InferOutput<typeof BodySchema>

export const CropPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The clockwise rotation angle of the crop rectangle around its center, in radians. Rotation is applied after the offsets.',
          ),
        ),
        offsetBottom: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The offset specifies how far inwards the bottom edge of the crop rectangle is from the bottom edge of the original content as a fraction of the original content's height.",
          ),
        ),
        offsetLeft: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The offset specifies how far inwards the left edge of the crop rectangle is from the left edge of the original content as a fraction of the original content's width.",
          ),
        ),
        offsetRight: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The offset specifies how far inwards the right edge of the crop rectangle is from the right edge of the original content as a fraction of the original content's width.",
          ),
        ),
        offsetTop: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The offset specifies how far inwards the top edge of the crop rectangle is from the top edge of the original content as a fraction of the original content's height.",
          ),
        ),
      }),
    ),
    v.description(
      "The crop properties of an image. The crop rectangle is represented using fractional offsets from the original content's 4 edges. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the image's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the image's original bounding rectangle. - If all offsets and rotation angle are 0, the image is not cropped.",
    ),
  ),
  v.metadata({ ref: 'CropProperties' }),
)

export type CropProperties = v.InferOutput<typeof CropPropertiesSchema>

export const CropPropertiesSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angleSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to angle.'),
        ),
        offsetBottomSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to offset_bottom.'),
        ),
        offsetLeftSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to offset_left.'),
        ),
        offsetRightSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to offset_right.'),
        ),
        offsetTopSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to offset_top.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base CropProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'CropPropertiesSuggestionState' }),
)

export type CropPropertiesSuggestionState = v.InferOutput<
  typeof CropPropertiesSuggestionStateSchema
>

export const FooterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.array(StructuralElementSchema),
          v.description(
            "The contents of the footer. The indexes for a footer's content begin at zero.",
          ),
        ),
        footerId: v.pipe(v.string(), v.description('The ID of the footer.')),
      }),
    ),
    v.description('A document footer.'),
  ),
  v.metadata({ ref: 'Footer' }),
)

export type Footer = v.InferOutput<typeof FooterSchema>

export const FootnoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.array(StructuralElementSchema),
          v.description(
            "The contents of the footnote. The indexes for a footnote's content begin at zero.",
          ),
        ),
        footnoteId: v.pipe(v.string(), v.description('The ID of the footnote.')),
      }),
    ),
    v.description('A document footnote.'),
  ),
  v.metadata({ ref: 'Footnote' }),
)

export type Footnote = v.InferOutput<typeof FootnoteSchema>

export const HeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.array(StructuralElementSchema),
          v.description(
            "The contents of the header. The indexes for a header's content begin at zero.",
          ),
        ),
        headerId: v.pipe(v.string(), v.description('The ID of the header.')),
      }),
    ),
    v.description('A document header.'),
  ),
  v.metadata({ ref: 'Header' }),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const EmbeddedDrawingPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      "The properties of an embedded drawing and used to differentiate the object type. An embedded drawing is one that's created and edited within a document. Note that extensive details are not supported.",
    ),
  ),
  v.metadata({ ref: 'EmbeddedDrawingProperties' }),
)

export type EmbeddedDrawingProperties = v.InferOutput<typeof EmbeddedDrawingPropertiesSchema>

export const EmbeddedObjectBorderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(OptionalColorSchema, v.description('The color of the border.')),
        dashStyle: v.pipe(
          v.picklist(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH']),
          v.description('The dash style of the border.'),
        ),
        propertyState: v.pipe(
          v.picklist(['RENDERED', 'NOT_RENDERED']),
          v.description('The property state of the border property.'),
        ),
        width: v.pipe(DimensionSchema, v.description('The width of the border.')),
      }),
    ),
    v.description('A border around an EmbeddedObject.'),
  ),
  v.metadata({ ref: 'EmbeddedObjectBorder' }),
)

export type EmbeddedObjectBorder = v.InferOutput<typeof EmbeddedObjectBorderSchema>

export const ImagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angle: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The clockwise rotation angle of the image, in radians.'),
        ),
        brightness: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
          ),
        ),
        contentUri: v.pipe(
          v.string(),
          v.description(
            "A URI to the image with a default lifetime of 30 minutes. This URI is tagged with the account of the requester. Anyone with the URI effectively accesses the image as the original requester. Access to the image may be lost if the document's sharing settings change.",
          ),
        ),
        contrast: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
          ),
        ),
        cropProperties: v.pipe(
          CropPropertiesSchema,
          v.description('The crop properties of the image.'),
        ),
        sourceUri: v.pipe(
          v.string(),
          v.description(
            'The source URI is the URI used to insert the image. The source URI can be empty.',
          ),
        ),
        transparency: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means transparent.',
          ),
        ),
      }),
    ),
    v.description('The properties of an image.'),
  ),
  v.metadata({ ref: 'ImageProperties' }),
)

export type ImageProperties = v.InferOutput<typeof ImagePropertiesSchema>

export const SheetsChartReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chartId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The ID of the specific chart in the Google Sheets spreadsheet that's embedded.",
          ),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The ID of the Google Sheets spreadsheet that contains the source chart.'),
        ),
      }),
    ),
    v.description('A reference to a linked chart embedded from Google Sheets.'),
  ),
  v.metadata({ ref: 'SheetsChartReference' }),
)

export type SheetsChartReference = v.InferOutput<typeof SheetsChartReferenceSchema>

export const LinkedContentReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sheetsChartReference: v.pipe(
          SheetsChartReferenceSchema,
          v.description('A reference to the linked chart.'),
        ),
      }),
    ),
    v.description('A reference to the external linked source content.'),
  ),
  v.metadata({ ref: 'LinkedContentReference' }),
)

export type LinkedContentReference = v.InferOutput<typeof LinkedContentReferenceSchema>

export const EmbeddedObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'The description of the embedded object. The `title` and `description` are both combined to display alt text.',
          ),
        ),
        embeddedDrawingProperties: v.pipe(
          EmbeddedDrawingPropertiesSchema,
          v.description('The properties of an embedded drawing.'),
        ),
        embeddedObjectBorder: v.pipe(
          EmbeddedObjectBorderSchema,
          v.description('The border of the embedded object.'),
        ),
        imageProperties: v.pipe(
          ImagePropertiesSchema,
          v.description('The properties of an image.'),
        ),
        linkedContentReference: v.pipe(
          LinkedContentReferenceSchema,
          v.description(
            'A reference to the external linked source content. For example, it contains a reference to the source Google Sheets chart when the embedded object is a linked chart. If unset, then the embedded object is not linked.',
          ),
        ),
        marginBottom: v.pipe(
          DimensionSchema,
          v.description('The bottom margin of the embedded object.'),
        ),
        marginLeft: v.pipe(
          DimensionSchema,
          v.description('The left margin of the embedded object.'),
        ),
        marginRight: v.pipe(
          DimensionSchema,
          v.description('The right margin of the embedded object.'),
        ),
        marginTop: v.pipe(DimensionSchema, v.description('The top margin of the embedded object.')),
        size: v.pipe(SizeSchema, v.description('The visible size of the image after cropping.')),
        title: v.pipe(
          v.string(),
          v.description(
            'The title of the embedded object. The `title` and `description` are both combined to display alt text.',
          ),
        ),
      }),
    ),
    v.description('An embedded object in the document.'),
  ),
  v.metadata({ ref: 'EmbeddedObject' }),
)

export type EmbeddedObject = v.InferOutput<typeof EmbeddedObjectSchema>

export const InlineObjectPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        embeddedObject: v.pipe(
          EmbeddedObjectSchema,
          v.description('The embedded object of this inline object.'),
        ),
      }),
    ),
    v.description('Properties of an InlineObject.'),
  ),
  v.metadata({ ref: 'InlineObjectProperties' }),
)

export type InlineObjectProperties = v.InferOutput<typeof InlineObjectPropertiesSchema>

export const EmbeddedDrawingPropertiesSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      "A mask that indicates which of the fields on the base EmbeddedDrawingProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'EmbeddedDrawingPropertiesSuggestionState' }),
)

export type EmbeddedDrawingPropertiesSuggestionState = v.InferOutput<
  typeof EmbeddedDrawingPropertiesSuggestionStateSchema
>

export const EmbeddedObjectBorderSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colorSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to color.'),
        ),
        dashStyleSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to dash_style.'),
        ),
        propertyStateSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to property_state.'),
        ),
        widthSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to width.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base EmbeddedObjectBorder have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'EmbeddedObjectBorderSuggestionState' }),
)

export type EmbeddedObjectBorderSuggestionState = v.InferOutput<
  typeof EmbeddedObjectBorderSuggestionStateSchema
>

export const ImagePropertiesSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angleSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to angle.'),
        ),
        brightnessSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to brightness.'),
        ),
        contentUriSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to content_uri.'),
        ),
        contrastSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to contrast.'),
        ),
        cropPropertiesSuggestionState: v.pipe(
          CropPropertiesSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in crop_properties have been changed in this suggestion.',
          ),
        ),
        sourceUriSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to source_uri.'),
        ),
        transparencySuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to transparency.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base ImageProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'ImagePropertiesSuggestionState' }),
)

export type ImagePropertiesSuggestionState = v.InferOutput<
  typeof ImagePropertiesSuggestionStateSchema
>

export const SheetsChartReferenceSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chartIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to chart_id.'),
        ),
        spreadsheetIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to spreadsheet_id.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base SheetsChartReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'SheetsChartReferenceSuggestionState' }),
)

export type SheetsChartReferenceSuggestionState = v.InferOutput<
  typeof SheetsChartReferenceSuggestionStateSchema
>

export const LinkedContentReferenceSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sheetsChartReferenceSuggestionState: v.pipe(
          SheetsChartReferenceSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in sheets_chart_reference have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base LinkedContentReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'LinkedContentReferenceSuggestionState' }),
)

export type LinkedContentReferenceSuggestionState = v.InferOutput<
  typeof LinkedContentReferenceSuggestionStateSchema
>

export const SizeSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        heightSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to height.'),
        ),
        widthSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to width.'),
        ),
      }),
    ),
    v.description(
      'A mask that indicates which of the fields on the base Size have been changed in this suggestion. For any field set to true, the Size has a new suggested value.',
    ),
  ),
  v.metadata({ ref: 'SizeSuggestionState' }),
)

export type SizeSuggestionState = v.InferOutput<typeof SizeSuggestionStateSchema>

export const EmbeddedObjectSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        descriptionSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to description.'),
        ),
        embeddedDrawingPropertiesSuggestionState: v.pipe(
          EmbeddedDrawingPropertiesSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in embedded_drawing_properties have been changed in this suggestion.',
          ),
        ),
        embeddedObjectBorderSuggestionState: v.pipe(
          EmbeddedObjectBorderSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in embedded_object_border have been changed in this suggestion.',
          ),
        ),
        imagePropertiesSuggestionState: v.pipe(
          ImagePropertiesSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in image_properties have been changed in this suggestion.',
          ),
        ),
        linkedContentReferenceSuggestionState: v.pipe(
          LinkedContentReferenceSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in linked_content_reference have been changed in this suggestion.',
          ),
        ),
        marginBottomSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_bottom.'),
        ),
        marginLeftSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_left.'),
        ),
        marginRightSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_right.'),
        ),
        marginTopSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_top.'),
        ),
        sizeSuggestionState: v.pipe(
          SizeSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in size have been changed in this suggestion.',
          ),
        ),
        titleSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to title.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base EmbeddedObject have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'EmbeddedObjectSuggestionState' }),
)

export type EmbeddedObjectSuggestionState = v.InferOutput<
  typeof EmbeddedObjectSuggestionStateSchema
>

export const InlineObjectPropertiesSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        embeddedObjectSuggestionState: v.pipe(
          EmbeddedObjectSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in embedded_object have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'InlineObjectPropertiesSuggestionState' }),
)

export type InlineObjectPropertiesSuggestionState = v.InferOutput<
  typeof InlineObjectPropertiesSuggestionStateSchema
>

export const SuggestedInlineObjectPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inlineObjectProperties: v.pipe(
          InlineObjectPropertiesSchema,
          v.description(
            'An InlineObjectProperties that only includes the changes made in this suggestion. This can be used along with the inline_object_properties_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        inlineObjectPropertiesSuggestionState: v.pipe(
          InlineObjectPropertiesSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to InlineObjectProperties.'),
  ),
  v.metadata({ ref: 'SuggestedInlineObjectProperties' }),
)

export type SuggestedInlineObjectProperties = v.InferOutput<
  typeof SuggestedInlineObjectPropertiesSchema
>

export const InlineObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inlineObjectProperties: v.pipe(
          InlineObjectPropertiesSchema,
          v.description('The properties of this inline object.'),
        ),
        objectId: v.pipe(
          v.string(),
          v.description(
            'The ID of this inline object. Can be used to update an object’s properties.',
          ),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInlineObjectPropertiesChanges: v.pipe(
          v.record(v.string(), SuggestedInlineObjectPropertiesSchema),
          v.description(
            'The suggested changes to the inline object properties, keyed by suggestion ID.',
          ),
        ),
        suggestedInsertionId: v.pipe(
          v.string(),
          v.description(
            'The suggested insertion ID. If empty, then this is not a suggested insertion.',
          ),
        ),
      }),
    ),
    v.description(
      'An object that appears inline with text. An InlineObject contains an EmbeddedObject such as an image.',
    ),
  ),
  v.metadata({ ref: 'InlineObject' }),
)

export type InlineObject = v.InferOutput<typeof InlineObjectSchema>

export const NestingLevelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bulletAlignment: v.pipe(
          v.picklist(['BULLET_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
          v.description(
            'The alignment of the bullet within the space allotted for rendering the bullet.',
          ),
        ),
        glyphFormat: v.pipe(
          v.string(),
          v.description(
            "The format string used by bullets at this level of nesting. The glyph format contains one or more placeholders, and these placeholders are replaced with the appropriate values depending on the glyph_type or glyph_symbol. The placeholders follow the pattern `%[nesting_level]`. Furthermore, placeholders can have prefixes and suffixes. Thus, the glyph format follows the pattern `%[nesting_level]`. Note that the prefix and suffix are optional and can be arbitrary strings. For example, the glyph format `%0.` indicates that the rendered glyph will replace the placeholder with the corresponding glyph for nesting level 0 followed by a period as the suffix. So a list with a glyph type of UPPER_ALPHA and glyph format `%0.` at nesting level 0 will result in a list with rendered glyphs `A.` `B.` `C.` The glyph format can contain placeholders for the current nesting level as well as placeholders for parent nesting levels. For example, a list can have a glyph format of `%0.` at nesting level 0 and a glyph format of `%0.%1.` at nesting level 1. Assuming both nesting levels have DECIMAL glyph types, this would result in a list with rendered glyphs `1.` `2.` ` 2.1.` ` 2.2.` `3.` For nesting levels that are ordered, the string that replaces a placeholder in the glyph format for a particular paragraph depends on the paragraph's order within the list.",
          ),
        ),
        glyphSymbol: v.pipe(
          v.string(),
          v.description(
            'A custom glyph symbol used by bullets when paragraphs at this level of nesting are unordered. The glyph symbol replaces placeholders within the glyph_format. For example, if the glyph_symbol is the solid circle corresponding to Unicode U+25cf code point and the glyph_format is `%0`, the rendered glyph would be the solid circle.',
          ),
        ),
        glyphType: v.pipe(
          v.picklist([
            'GLYPH_TYPE_UNSPECIFIED',
            'NONE',
            'DECIMAL',
            'ZERO_DECIMAL',
            'UPPER_ALPHA',
            'ALPHA',
            'UPPER_ROMAN',
            'ROMAN',
          ]),
          v.description(
            "The type of glyph used by bullets when paragraphs at this level of nesting are ordered. The glyph type determines the type of glyph used to replace placeholders within the glyph_format when paragraphs at this level of nesting are ordered. For example, if the nesting level is 0, the glyph_format is `%0.` and the glyph type is DECIMAL, then the rendered glyph would replace the placeholder `%0` in the glyph format with a number corresponding to list item's order within the list.",
          ),
        ),
        indentFirstLine: v.pipe(
          DimensionSchema,
          v.description(
            'The amount of indentation for the first line of paragraphs at this level of nesting.',
          ),
        ),
        indentStart: v.pipe(
          DimensionSchema,
          v.description(
            "The amount of indentation for paragraphs at this level of nesting. Applied to the side that corresponds to the start of the text, based on the paragraph's content direction.",
          ),
        ),
        startNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of the first list item at this nesting level. A value of 0 is treated as a value of 1 for lettered lists and Roman numeral lists. For values of both 0 and 1, lettered and Roman numeral lists will begin at `a` and `i` respectively. This value is ignored for nesting levels with unordered glyphs.',
          ),
        ),
        textStyle: v.pipe(
          TextStyleSchema,
          v.description('The text style of bullets at this level of nesting.'),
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

export const ListPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nestingLevels: v.pipe(
          v.array(NestingLevelSchema),
          v.description(
            'Describes the properties of the bullets at the associated level. A list has at most 9 levels of nesting with nesting level 0 corresponding to the top-most level and nesting level 8 corresponding to the most nested level. The nesting levels are returned in ascending order with the least nested returned first.',
          ),
        ),
      }),
    ),
    v.description(
      'The properties of a list that describe the look and feel of bullets belonging to paragraphs associated with a list.',
    ),
  ),
  v.metadata({ ref: 'ListProperties' }),
)

export type ListProperties = v.InferOutput<typeof ListPropertiesSchema>

export const NestingLevelSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bulletAlignmentSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to bullet_alignment.'),
        ),
        glyphFormatSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to glyph_format.'),
        ),
        glyphSymbolSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to glyph_symbol.'),
        ),
        glyphTypeSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to glyph_type.'),
        ),
        indentFirstLineSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to indent_first_line.'),
        ),
        indentStartSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to indent_start.'),
        ),
        startNumberSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to start_number.'),
        ),
        textStyleSuggestionState: v.pipe(
          TextStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in text style have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base NestingLevel have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'NestingLevelSuggestionState' }),
)

export type NestingLevelSuggestionState = v.InferOutput<typeof NestingLevelSuggestionStateSchema>

export const ListPropertiesSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nestingLevelsSuggestionStates: v.pipe(
          v.array(NestingLevelSuggestionStateSchema),
          v.description(
            'A mask that indicates which of the fields on the corresponding NestingLevel in nesting_levels have been changed in this suggestion. The nesting level suggestion states are returned in ascending order of the nesting level with the least nested returned first.',
          ),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'ListPropertiesSuggestionState' }),
)

export type ListPropertiesSuggestionState = v.InferOutput<
  typeof ListPropertiesSuggestionStateSchema
>

export const SuggestedListPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listProperties: v.pipe(
          ListPropertiesSchema,
          v.description(
            'A ListProperties that only includes the changes made in this suggestion. This can be used along with the list_properties_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        listPropertiesSuggestionState: v.pipe(
          ListPropertiesSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to ListProperties.'),
  ),
  v.metadata({ ref: 'SuggestedListProperties' }),
)

export type SuggestedListProperties = v.InferOutput<typeof SuggestedListPropertiesSchema>

export const ListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listProperties: v.pipe(ListPropertiesSchema, v.description('The properties of the list.')),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this list.',
          ),
        ),
        suggestedInsertionId: v.pipe(
          v.string(),
          v.description(
            'The suggested insertion ID. If empty, then this is not a suggested insertion.',
          ),
        ),
        suggestedListPropertiesChanges: v.pipe(
          v.record(v.string(), SuggestedListPropertiesSchema),
          v.description('The suggested changes to the list properties, keyed by suggestion ID.'),
        ),
      }),
    ),
    v.description(
      "A List represents the list attributes for a group of paragraphs that all belong to the same list. A paragraph that's part of a list has a reference to the list's ID in its bullet.",
    ),
  ),
  v.metadata({ ref: 'List' }),
)

export type List = v.InferOutput<typeof ListSchema>

export const NamedRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the named range.')),
        namedRangeId: v.pipe(v.string(), v.description('The ID of the named range.')),
        ranges: v.pipe(
          v.array(RangeSchema),
          v.description('The ranges that belong to this named range.'),
        ),
      }),
    ),
    v.description(
      'A collection of Ranges with the same named range ID. Named ranges allow developers to associate parts of a document with an arbitrary user-defined label so their contents can be programmatically read or edited later. A document can contain multiple named ranges with the same name, but every named range has a unique ID. A named range is created with a single Range, and content inserted inside a named range generally expands that range. However, certain document changes can cause the range to be split into multiple ranges. Named ranges are not private. All applications and collaborators that have access to the document can see its named ranges.',
    ),
  ),
  v.metadata({ ref: 'NamedRange' }),
)

export type NamedRange = v.InferOutput<typeof NamedRangeSchema>

export const NamedRangesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name that all the named ranges share.')),
        namedRanges: v.pipe(
          v.array(NamedRangeSchema),
          v.description('The NamedRanges that share the same name.'),
        ),
      }),
    ),
    v.description('A collection of all the NamedRanges in the document that share a given name.'),
  ),
  v.metadata({ ref: 'NamedRanges' }),
)

export type NamedRanges = v.InferOutput<typeof NamedRangesSchema>

export const NamedStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namedStyleType: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of this named style.'),
        ),
        paragraphStyle: v.pipe(
          ParagraphStyleSchema,
          v.description('The paragraph style of this named style.'),
        ),
        textStyle: v.pipe(TextStyleSchema, v.description('The text style of this named style.')),
      }),
    ),
    v.description(
      'A named style. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from this named style when they have the same named style type.',
    ),
  ),
  v.metadata({ ref: 'NamedStyle' }),
)

export type NamedStyle = v.InferOutput<typeof NamedStyleSchema>

export const NamedStylesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        styles: v.pipe(
          v.array(NamedStyleSchema),
          v.description(
            "The named styles. There's an entry for each of the possible named style types.",
          ),
        ),
      }),
    ),
    v.description(
      'The named styles. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from these named styles.',
    ),
  ),
  v.metadata({ ref: 'NamedStyles' }),
)

export type NamedStyles = v.InferOutput<typeof NamedStylesSchema>

export const PositionedObjectPositioningSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        layout: v.pipe(
          v.picklist([
            'POSITIONED_OBJECT_LAYOUT_UNSPECIFIED',
            'WRAP_TEXT',
            'BREAK_LEFT',
            'BREAK_RIGHT',
            'BREAK_LEFT_RIGHT',
            'IN_FRONT_OF_TEXT',
            'BEHIND_TEXT',
          ]),
          v.description('The layout of this positioned object.'),
        ),
        leftOffset: v.pipe(
          DimensionSchema,
          v.description(
            "The offset of the left edge of the positioned object relative to the beginning of the Paragraph it's tethered to. The exact positioning of the object can depend on other content in the document and the document's styling.",
          ),
        ),
        topOffset: v.pipe(
          DimensionSchema,
          v.description(
            "The offset of the top edge of the positioned object relative to the beginning of the Paragraph it's tethered to. The exact positioning of the object can depend on other content in the document and the document's styling.",
          ),
        ),
      }),
    ),
    v.description(
      "The positioning of a PositionedObject. The positioned object is positioned relative to the beginning of the Paragraph it's tethered to.",
    ),
  ),
  v.metadata({ ref: 'PositionedObjectPositioning' }),
)

export type PositionedObjectPositioning = v.InferOutput<typeof PositionedObjectPositioningSchema>

export const PositionedObjectPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        embeddedObject: v.pipe(
          EmbeddedObjectSchema,
          v.description('The embedded object of this positioned object.'),
        ),
        positioning: v.pipe(
          PositionedObjectPositioningSchema,
          v.description(
            'The positioning of this positioned object relative to the newline of the Paragraph that references this positioned object.',
          ),
        ),
      }),
    ),
    v.description('Properties of a PositionedObject.'),
  ),
  v.metadata({ ref: 'PositionedObjectProperties' }),
)

export type PositionedObjectProperties = v.InferOutput<typeof PositionedObjectPropertiesSchema>

export const PositionedObjectPositioningSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        layoutSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to layout.'),
        ),
        leftOffsetSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to left_offset.'),
        ),
        topOffsetSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to top_offset.'),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base PositionedObjectPositioning have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'PositionedObjectPositioningSuggestionState' }),
)

export type PositionedObjectPositioningSuggestionState = v.InferOutput<
  typeof PositionedObjectPositioningSuggestionStateSchema
>

export const PositionedObjectPropertiesSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        embeddedObjectSuggestionState: v.pipe(
          EmbeddedObjectSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in embedded_object have been changed in this suggestion.',
          ),
        ),
        positioningSuggestionState: v.pipe(
          PositionedObjectPositioningSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in positioning have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'PositionedObjectPropertiesSuggestionState' }),
)

export type PositionedObjectPropertiesSuggestionState = v.InferOutput<
  typeof PositionedObjectPropertiesSuggestionStateSchema
>

export const SuggestedPositionedObjectPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        positionedObjectProperties: v.pipe(
          PositionedObjectPropertiesSchema,
          v.description(
            'A PositionedObjectProperties that only includes the changes made in this suggestion. This can be used along with the positioned_object_properties_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        positionedObjectPropertiesSuggestionState: v.pipe(
          PositionedObjectPropertiesSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to PositionedObjectProperties.'),
  ),
  v.metadata({ ref: 'SuggestedPositionedObjectProperties' }),
)

export type SuggestedPositionedObjectProperties = v.InferOutput<
  typeof SuggestedPositionedObjectPropertiesSchema
>

export const PositionedObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('The ID of this positioned object.')),
        positionedObjectProperties: v.pipe(
          PositionedObjectPropertiesSchema,
          v.description('The properties of this positioned object.'),
        ),
        suggestedDeletionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
          ),
        ),
        suggestedInsertionId: v.pipe(
          v.string(),
          v.description(
            'The suggested insertion ID. If empty, then this is not a suggested insertion.',
          ),
        ),
        suggestedPositionedObjectPropertiesChanges: v.pipe(
          v.record(v.string(), SuggestedPositionedObjectPropertiesSchema),
          v.description(
            'The suggested changes to the positioned object properties, keyed by suggestion ID.',
          ),
        ),
      }),
    ),
    v.description(
      "An object that's tethered to a Paragraph and positioned relative to the beginning of the paragraph. A PositionedObject contains an EmbeddedObject such as an image.",
    ),
  ),
  v.metadata({ ref: 'PositionedObject' }),
)

export type PositionedObject = v.InferOutput<typeof PositionedObjectSchema>

export const DocumentStyleSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundSuggestionState: v.pipe(
          BackgroundSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in background have been changed in this suggestion.',
          ),
        ),
        defaultFooterIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to default_footer_id.'),
        ),
        defaultHeaderIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to default_header_id.'),
        ),
        evenPageFooterIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to even_page_footer_id.'),
        ),
        evenPageHeaderIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to even_page_header_id.'),
        ),
        firstPageFooterIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to first_page_footer_id.'),
        ),
        firstPageHeaderIdSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to first_page_header_id.'),
        ),
        flipPageOrientationSuggested: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates if there was a suggested change to flip_page_orientation.',
          ),
        ),
        marginBottomSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_bottom.'),
        ),
        marginFooterSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_footer.'),
        ),
        marginHeaderSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_header.'),
        ),
        marginLeftSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_left.'),
        ),
        marginRightSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_right.'),
        ),
        marginTopSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to margin_top.'),
        ),
        pageNumberStartSuggested: v.pipe(
          v.boolean(),
          v.description('Indicates if there was a suggested change to page_number_start.'),
        ),
        pageSizeSuggestionState: v.pipe(
          SizeSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in size have been changed in this suggestion.',
          ),
        ),
        useCustomHeaderFooterMarginsSuggested: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if there was a suggested change to use_custom_header_footer_margins.',
          ),
        ),
        useEvenPageHeaderFooterSuggested: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if there was a suggested change to use_even_page_header_footer.',
          ),
        ),
        useFirstPageHeaderFooterSuggested: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if there was a suggested change to use_first_page_header_footer.',
          ),
        ),
      }),
    ),
    v.description(
      "A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
    ),
  ),
  v.metadata({ ref: 'DocumentStyleSuggestionState' }),
)

export type DocumentStyleSuggestionState = v.InferOutput<typeof DocumentStyleSuggestionStateSchema>

export const SuggestedDocumentStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        documentStyle: v.pipe(
          DocumentStyleSchema,
          v.description(
            'A DocumentStyle that only includes the changes made in this suggestion. This can be used along with the document_style_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        documentStyleSuggestionState: v.pipe(
          DocumentStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to the DocumentStyle.'),
  ),
  v.metadata({ ref: 'SuggestedDocumentStyle' }),
)

export type SuggestedDocumentStyle = v.InferOutput<typeof SuggestedDocumentStyleSchema>

export const NamedStyleSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namedStyleType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The named style type that this suggestion state corresponds to. This field is provided as a convenience for matching the NamedStyleSuggestionState with its corresponding NamedStyle.',
          ),
        ),
        paragraphStyleSuggestionState: v.pipe(
          ParagraphStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in paragraph style have been changed in this suggestion.',
          ),
        ),
        textStyleSuggestionState: v.pipe(
          TextStyleSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields in text style have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggestion state of a NamedStyle message.'),
  ),
  v.metadata({ ref: 'NamedStyleSuggestionState' }),
)

export type NamedStyleSuggestionState = v.InferOutput<typeof NamedStyleSuggestionStateSchema>

export const NamedStylesSuggestionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        stylesSuggestionStates: v.pipe(
          v.array(NamedStyleSuggestionStateSchema),
          v.description(
            'A mask that indicates which of the fields on the corresponding NamedStyle in styles have been changed in this suggestion. The order of these named style suggestion states matches the order of the corresponding named style within the named styles suggestion.',
          ),
        ),
      }),
    ),
    v.description('The suggestion state of a NamedStyles message.'),
  ),
  v.metadata({ ref: 'NamedStylesSuggestionState' }),
)

export type NamedStylesSuggestionState = v.InferOutput<typeof NamedStylesSuggestionStateSchema>

export const SuggestedNamedStylesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namedStyles: v.pipe(
          NamedStylesSchema,
          v.description(
            'A NamedStyles that only includes the changes made in this suggestion. This can be used along with the named_styles_suggestion_state to see which fields have changed and their new values.',
          ),
        ),
        namedStylesSuggestionState: v.pipe(
          NamedStylesSuggestionStateSchema,
          v.description(
            'A mask that indicates which of the fields on the base NamedStyles have been changed in this suggestion.',
          ),
        ),
      }),
    ),
    v.description('A suggested change to the NamedStyles.'),
  ),
  v.metadata({ ref: 'SuggestedNamedStyles' }),
)

export type SuggestedNamedStyles = v.InferOutput<typeof SuggestedNamedStylesSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        body: v.pipe(BodySchema, v.description('Output only. The main body of the document.')),
        documentId: v.pipe(v.string(), v.description('Output only. The ID of the document.')),
        documentStyle: v.pipe(
          DocumentStyleSchema,
          v.description('Output only. The style of the document.'),
        ),
        footers: v.pipe(
          v.record(v.string(), FooterSchema),
          v.description('Output only. The footers in the document, keyed by footer ID.'),
        ),
        footnotes: v.pipe(
          v.record(v.string(), FootnoteSchema),
          v.description('Output only. The footnotes in the document, keyed by footnote ID.'),
        ),
        headers: v.pipe(
          v.record(v.string(), HeaderSchema),
          v.description('Output only. The headers in the document, keyed by header ID.'),
        ),
        inlineObjects: v.pipe(
          v.record(v.string(), InlineObjectSchema),
          v.description('Output only. The inline objects in the document, keyed by object ID.'),
        ),
        lists: v.pipe(
          v.record(v.string(), ListSchema),
          v.description('Output only. The lists in the document, keyed by list ID.'),
        ),
        namedRanges: v.pipe(
          v.record(v.string(), NamedRangesSchema),
          v.description('Output only. The named ranges in the document, keyed by name.'),
        ),
        namedStyles: v.pipe(
          NamedStylesSchema,
          v.description('Output only. The named styles of the document.'),
        ),
        positionedObjects: v.pipe(
          v.record(v.string(), PositionedObjectSchema),
          v.description('Output only. The positioned objects in the document, keyed by object ID.'),
        ),
        revisionId: v.pipe(
          v.string(),
          v.description(
            'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
          ),
        ),
        suggestedDocumentStyleChanges: v.pipe(
          v.record(v.string(), SuggestedDocumentStyleSchema),
          v.description(
            'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
          ),
        ),
        suggestedNamedStylesChanges: v.pipe(
          v.record(v.string(), SuggestedNamedStylesSchema),
          v.description(
            'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
          ),
        ),
        suggestionsViewMode: v.pipe(
          v.picklist([
            'DEFAULT_FOR_CURRENT_ACCESS',
            'SUGGESTIONS_INLINE',
            'PREVIEW_SUGGESTIONS_ACCEPTED',
            'PREVIEW_WITHOUT_SUGGESTIONS',
          ]),
          v.description(
            'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
          ),
        ),
        title: v.pipe(v.string(), v.description('The title of the document.')),
      }),
    ),
    v.description('A Google Docs document.'),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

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
