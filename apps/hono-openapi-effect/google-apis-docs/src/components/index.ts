import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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

export const ColorSchema = Schema.Struct({
  rgbColor: Schema.optionalKey(RgbColorSchema.annotate({ description: 'The RGB color value.' })),
})
  .annotate({ description: 'A solid color.' })
  .annotate({ identifier: 'Color' })

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const OptionalColorSchema = Schema.Struct({
  color: Schema.optionalKey(
    ColorSchema.annotate({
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
    Schema.Literals(['UNIT_UNSPECIFIED', 'PT']).annotate({
      description: 'The units for magnitude.',
    }),
  ),
})
  .annotate({ description: 'A magnitude in a single direction in the specified units.' })
  .annotate({ identifier: 'Dimension' })

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const LinkSchema = Schema.Struct({
  bookmarkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of a bookmark in this document.' }),
  ),
  headingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of a heading in this document.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'An external URL.' })),
})
  .annotate({
    description: 'A reference to another portion of a document or an external URL resource.',
  })
  .annotate({ identifier: 'Link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const WeightedFontFamilySchema = Schema.Struct({
  fontFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The font family of the text. The font family can be any font from the Font menu in Docs or from [Google Fonts] (https://fonts.google.com/). If the font name is unrecognized, the text is rendered in `Arial`.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The weight of the font. This field can have any value that\'s a multiple of `100` between `100` and `900`, inclusive. This range corresponds to the numerical values described in the CSS 2.1 Specification, [section 15.6](https://www.w3.org/TR/CSS21/fonts.html#font-boldness), with non-numerical values disallowed. The default value is `400` ("normal"). The font weight makes up just one component of the rendered font weight. A combination of the `weight` and the text style\'s resolved `bold` value determine the rendered weight, after accounting for inheritance: * If the text is bold and the weight is less than `400`, the rendered weight is 400. * If the text is bold and the weight is greater than or equal to `400` but is less than `700`, the rendered weight is `700`. * If the weight is greater than or equal to `700`, the rendered weight is equal to the weight. * If the text is not bold, the rendered weight is equal to the weight.',
    }),
  ),
})
  .annotate({ description: 'Represents a font family and weight of text.' })
  .annotate({ identifier: 'WeightedFontFamily' })

export type WeightedFontFamily = Schema.Schema.Type<typeof WeightedFontFamilySchema>

export const TextStyleSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    OptionalColorSchema.annotate({
      description:
        'The background color of the text. If set, the color is either an RGB color or transparent, depending on the `color` field.',
    }),
  ),
  baselineOffset: Schema.optionalKey(
    Schema.Literals(['BASELINE_OFFSET_UNSPECIFIED', 'NONE', 'SUPERSCRIPT', 'SUBSCRIPT']).annotate({
      description:
        "The text's vertical offset from its normal position. Text with `SUPERSCRIPT` or `SUBSCRIPT` baseline offsets is automatically rendered in a smaller font size, computed based on the `font_size` field. Changes in this field don't affect the `font_size`.",
    }),
  ),
  bold: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the text is rendered as bold.' }),
  ),
  fontSize: Schema.optionalKey(
    DimensionSchema.annotate({ description: "The size of the text's font." }),
  ),
  foregroundColor: Schema.optionalKey(
    OptionalColorSchema.annotate({
      description:
        'The foreground color of the text. If set, the color is either an RGB color or transparent, depending on the `color` field.',
    }),
  ),
  italic: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the text is italicized.' }),
  ),
  link: Schema.optionalKey(
    LinkSchema.annotate({
      description:
        'The hyperlink destination of the text. If unset, there\'s no link. Links are not inherited from parent text. Changing the link in an update request causes some other changes to the text style of the range: * When setting a link, the text foreground color will be updated to the default link color and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults. * Setting a link on a text range that overlaps with an existing link will also update the existing link to point to the new URL. * Links are not settable on newline characters. As a result, setting a link on a text range that crosses a paragraph boundary, such as `"ABC\\n123"`, will separate the newline character(s) into their own text runs. The link will be applied separately to the runs before and after the newline. * Removing a link will update the text style of the range to match the style of the preceding text (or the default text styles if the preceding text is another link) unless different styles are being set in the same request.',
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
        'The font family and rendered weight of the text. If an update request specifies values for both `weighted_font_family` and `bold`, the `weighted_font_family` is applied first, then `bold`. If `weighted_font_family#weight` is not set, it defaults to `400`. If `weighted_font_family` is set, then `weighted_font_family#font_family` must also be set with a non-empty value. Otherwise, a 400 bad request error is returned.',
    }),
  ),
})
  .annotate({
    description:
      "Represents the styling that can be applied to text. Inherited text styles are represented as unset fields in this message. A text style's parent depends on where the text style is defined: * The TextStyle of text in a Paragraph inherits from the paragraph's corresponding named style type. * The TextStyle on a named style inherits from the normal text named style. * The TextStyle of the normal text named style inherits from the default text style in the Docs editor. * The TextStyle on a Paragraph element that's contained in a table may inherit its text style from the table style. If the text style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  })
  .annotate({ identifier: 'TextStyle' })

export type TextStyle = Schema.Schema.Type<typeof TextStyleSchema>

export const TextStyleSuggestionStateSchema = Schema.Struct({
  backgroundColorSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to background_color.',
    }),
  ),
  baselineOffsetSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to baseline_offset.',
    }),
  ),
  boldSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there was a suggested change to bold.' }),
  ),
  fontSizeSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to font_size.',
    }),
  ),
  foregroundColorSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to foreground_color.',
    }),
  ),
  italicSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to italic.',
    }),
  ),
  linkSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there was a suggested change to link.' }),
  ),
  smallCapsSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to small_caps.',
    }),
  ),
  strikethroughSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to strikethrough.',
    }),
  ),
  underlineSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to underline.',
    }),
  ),
  weightedFontFamilySuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to weighted_font_family.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'TextStyleSuggestionState' })

export type TextStyleSuggestionState = Schema.Schema.Type<typeof TextStyleSuggestionStateSchema>

export const SuggestedTextStyleSchema = Schema.Struct({
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description:
        'A TextStyle that only includes the changes made in this suggestion. This can be used along with the text_style_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  textStyleSuggestionState: Schema.optionalKey(
    TextStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base TextStyle have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to a TextStyle.' })
  .annotate({ identifier: 'SuggestedTextStyle' })

export type SuggestedTextStyle = Schema.Schema.Type<typeof SuggestedTextStyleSchema>

export const AutoTextSchema = Schema.Struct({
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. An AutoText may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description: 'The suggested text style changes to this AutoText, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The text style of this AutoText.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'PAGE_NUMBER', 'PAGE_COUNT']).annotate({
      description: 'The type of this auto text.',
    }),
  ),
})
  .annotate({
    description:
      "A ParagraphElement representing a spot in the text that's dynamically replaced with content that can change over time, like a page number.",
  })
  .annotate({ identifier: 'AutoText' })

export type AutoText = Schema.Schema.Type<typeof AutoTextSchema>

export const BackgroundSchema = Schema.Struct({
  color: Schema.optionalKey(OptionalColorSchema.annotate({ description: 'The background color.' })),
})
  .annotate({ description: 'Represents the background of a document.' })
  .annotate({ identifier: 'Background' })

export type Background = Schema.Schema.Type<typeof BackgroundSchema>

export const BackgroundSuggestionStateSchema = Schema.Struct({
  backgroundColorSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the current background color has been modified in this suggestion.',
    }),
  ),
})
  .annotate({
    description:
      'A mask that indicates which of the fields on the base Background have been changed in this suggestion. For any field set to true, the Backgound has a new suggested value.',
  })
  .annotate({ identifier: 'BackgroundSuggestionState' })

export type BackgroundSuggestionState = Schema.Schema.Type<typeof BackgroundSuggestionStateSchema>

export const LocationSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based index, in UTF-16 code units. The index is relative to the beginning of the segment specified by segment_id.',
    }),
  ),
  segmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
    }),
  ),
})
  .annotate({ description: 'A particular location in the document.' })
  .annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const CreateFooterRequestSchema = Schema.Struct({
  sectionBreakLocation: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        'The location of the SectionBreak immediately preceding the section whose SectionStyle this footer should belong to. If this is unset or refers to the first section break in the document, the footer applies to the document style.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['HEADER_FOOTER_TYPE_UNSPECIFIED', 'DEFAULT']).annotate({
      description: 'The type of footer to create.',
    }),
  ),
})
  .annotate({
    description:
      'Creates a Footer. The new footer is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a footer of the specified type already exists, a 400 bad request error is returned.',
  })
  .annotate({ identifier: 'CreateFooterRequest' })

export type CreateFooterRequest = Schema.Schema.Type<typeof CreateFooterRequestSchema>

export const EndOfSegmentLocationSchema = Schema.Struct({
  segmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the header, footer or footnote the location is in. An empty segment ID signifies the document's body.",
    }),
  ),
})
  .annotate({
    description:
      'Location at the end of a body, header, footer or footnote. The location is immediately before the last newline in the document segment.',
  })
  .annotate({ identifier: 'EndOfSegmentLocation' })

export type EndOfSegmentLocation = Schema.Schema.Type<typeof EndOfSegmentLocationSchema>

export const CreateFootnoteRequestSchema = Schema.Struct({
  endOfSegmentLocation: Schema.optionalKey(
    EndOfSegmentLocationSchema.annotate({
      description:
        'Inserts the footnote reference at the end of the document body. Footnote references cannot be inserted inside a header, footer or footnote. Since footnote references can only be inserted in the body, the segment ID field must be empty.',
    }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "Inserts the footnote reference at a specific index in the document. The footnote reference must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Footnote references cannot be inserted inside an equation, header, footer or footnote. Since footnote references can only be inserted in the body, the segment ID field must be empty.",
    }),
  ),
})
  .annotate({
    description:
      'Creates a Footnote segment and inserts a new FootnoteReference to it at the given location. The new Footnote segment will contain a space followed by a newline character.',
  })
  .annotate({ identifier: 'CreateFootnoteRequest' })

export type CreateFootnoteRequest = Schema.Schema.Type<typeof CreateFootnoteRequestSchema>

export const CreateHeaderRequestSchema = Schema.Struct({
  sectionBreakLocation: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "The location of the SectionBreak which begins the section this header should belong to. If `section_break_location' is unset or if it refers to the first section break in the document body, the header applies to the DocumentStyle",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['HEADER_FOOTER_TYPE_UNSPECIFIED', 'DEFAULT']).annotate({
      description: 'The type of header to create.',
    }),
  ),
})
  .annotate({
    description:
      'Creates a Header. The new header is applied to the SectionStyle at the location of the SectionBreak if specified, otherwise it is applied to the DocumentStyle. If a header of the specified type already exists, a 400 bad request error is returned.',
  })
  .annotate({ identifier: 'CreateHeaderRequest' })

export type CreateHeaderRequest = Schema.Schema.Type<typeof CreateHeaderRequestSchema>

export const RangeSchema = Schema.Struct({
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based end index of this range, exclusive, in UTF-16 code units. In all current uses, an end index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
    }),
  ),
  segmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the header, footer, or footnote that this range is contained in. An empty segment ID signifies the document's body.",
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based start index of this range, in UTF-16 code units. In all current uses, a start index must be provided. This field is an Int32Value in order to accommodate future use cases with open-ended ranges.',
    }),
  ),
})
  .annotate({ description: 'Specifies a contiguous range of text.' })
  .annotate({ identifier: 'Range' })

export type Range = Schema.Schema.Type<typeof RangeSchema>

export const CreateNamedRangeRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the NamedRange. Names do not need to be unique. Names must be at least 1 character and no more than 256 characters, measured in UTF-16 code units.',
    }),
  ),
  range: Schema.optionalKey(
    RangeSchema.annotate({ description: 'The range to apply the name to.' }),
  ),
})
  .annotate({ description: 'Creates a NamedRange referencing the given range.' })
  .annotate({ identifier: 'CreateNamedRangeRequest' })

export type CreateNamedRangeRequest = Schema.Schema.Type<typeof CreateNamedRangeRequestSchema>

export const CreateParagraphBulletsRequestSchema = Schema.Struct({
  bulletPreset: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The kinds of bullet glyphs to be used.' }),
  ),
  range: Schema.optionalKey(
    RangeSchema.annotate({ description: 'The range to apply the bullet preset to.' }),
  ),
})
  .annotate({
    description:
      'Creates bullets for all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be determined by counting leading tabs in front of each paragraph. To avoid excess space between the bullet and the corresponding paragraph, these leading tabs are removed by this request. This may change the indices of parts of the text. If the paragraph immediately before paragraphs being updated is in a list with a matching preset, the paragraphs being updated are added to that preceding list.',
  })
  .annotate({ identifier: 'CreateParagraphBulletsRequest' })

export type CreateParagraphBulletsRequest = Schema.Schema.Type<
  typeof CreateParagraphBulletsRequestSchema
>

export const DeleteContentRangeRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    RangeSchema.annotate({
      description:
        'The range of content to delete. Deleting text that crosses a paragraph boundary may result in changes to paragraph styles, lists, positioned objects and bookmarks as the two paragraphs are merged. Attempting to delete certain ranges can result in an invalid document structure in which case a 400 bad request error is returned. Some examples of invalid delete requests include: * Deleting one code unit of a surrogate pair. * Deleting the last newline character of a Body, Header, Footer, Footnote, TableCell or TableOfContents. * Deleting the start or end of a Table, TableOfContents or Equation without deleting the entire element. * Deleting the newline character before a Table, TableOfContents or SectionBreak without deleting the element. * Deleting individual rows or cells of a table. Deleting the content within a table cell is allowed.',
    }),
  ),
})
  .annotate({ description: 'Deletes content from the document.' })
  .annotate({ identifier: 'DeleteContentRangeRequest' })

export type DeleteContentRangeRequest = Schema.Schema.Type<typeof DeleteContentRangeRequestSchema>

export const DeleteFooterRequestSchema = Schema.Struct({
  footerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the footer to delete. If this footer is defined on DocumentStyle, the reference to this footer is removed, resulting in no footer of that type for the first section of the document. If this footer is defined on a SectionStyle, the reference to this footer is removed and the footer of that type is now continued from the previous section.',
    }),
  ),
})
  .annotate({ description: 'Deletes a Footer from the document.' })
  .annotate({ identifier: 'DeleteFooterRequest' })

export type DeleteFooterRequest = Schema.Schema.Type<typeof DeleteFooterRequestSchema>

export const DeleteHeaderRequestSchema = Schema.Struct({
  headerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the header to delete. If this header is defined on DocumentStyle, the reference to this header is removed, resulting in no header of that type for the first section of the document. If this header is defined on a SectionStyle, the reference to this header is removed and the header of that type is now continued from the previous section.',
    }),
  ),
})
  .annotate({ description: 'Deletes a Header from the document.' })
  .annotate({ identifier: 'DeleteHeaderRequest' })

export type DeleteHeaderRequest = Schema.Schema.Type<typeof DeleteHeaderRequestSchema>

export const DeleteNamedRangeRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the range(s) to delete. All named ranges with the given name will be deleted.',
    }),
  ),
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the named range to delete.' }),
  ),
})
  .annotate({ description: 'Deletes a NamedRange.' })
  .annotate({ identifier: 'DeleteNamedRangeRequest' })

export type DeleteNamedRangeRequest = Schema.Schema.Type<typeof DeleteNamedRangeRequestSchema>

export const DeleteParagraphBulletsRequestSchema = Schema.Struct({
  range: Schema.optionalKey(
    RangeSchema.annotate({ description: 'The range to delete bullets from.' }),
  ),
})
  .annotate({
    description:
      'Deletes bullets from all of the paragraphs that overlap with the given range. The nesting level of each paragraph will be visually preserved by adding indent to the start of the corresponding paragraph.',
  })
  .annotate({ identifier: 'DeleteParagraphBulletsRequest' })

export type DeleteParagraphBulletsRequest = Schema.Schema.Type<
  typeof DeleteParagraphBulletsRequestSchema
>

export const DeletePositionedObjectRequestSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the positioned object to delete.' }),
  ),
})
  .annotate({ description: 'Deletes a PositionedObject from the document.' })
  .annotate({ identifier: 'DeletePositionedObjectRequest' })

export type DeletePositionedObjectRequest = Schema.Schema.Type<
  typeof DeletePositionedObjectRequestSchema
>

export const TableCellLocationSchema = Schema.Struct({
  columnIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based column index. For example, the second column in the table has a column index of 1.',
    }),
  ),
  rowIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based row index. For example, the second row in the table has a row index of 1.',
    }),
  ),
  tableStartLocation: Schema.optionalKey(
    LocationSchema.annotate({
      description: 'The location where the table starts in the document.',
    }),
  ),
})
  .annotate({ description: 'Location of a single cell within a table.' })
  .annotate({ identifier: 'TableCellLocation' })

export type TableCellLocation = Schema.Schema.Type<typeof TableCellLocationSchema>

export const DeleteTableColumnRequestSchema = Schema.Struct({
  tableCellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The reference table cell location from which the column will be deleted. The column this cell spans will be deleted. If this is a merged cell that spans multiple columns, all columns that the cell spans will be deleted. If no columns remain in the table after this deletion, the whole table is deleted.',
    }),
  ),
})
  .annotate({ description: 'Deletes a column from a table.' })
  .annotate({ identifier: 'DeleteTableColumnRequest' })

export type DeleteTableColumnRequest = Schema.Schema.Type<typeof DeleteTableColumnRequestSchema>

export const DeleteTableRowRequestSchema = Schema.Struct({
  tableCellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The reference table cell location from which the row will be deleted. The row this cell spans will be deleted. If this is a merged cell that spans multiple rows, all rows that the cell spans will be deleted. If no rows remain in the table after this deletion, the whole table is deleted.',
    }),
  ),
})
  .annotate({ description: 'Deletes a row from a table.' })
  .annotate({ identifier: 'DeleteTableRowRequest' })

export type DeleteTableRowRequest = Schema.Schema.Type<typeof DeleteTableRowRequestSchema>

export const SizeSchema = Schema.Struct({
  height: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The height of the object.' }),
  ),
  width: Schema.optionalKey(DimensionSchema.annotate({ description: 'The width of the object.' })),
})
  .annotate({ description: 'A width and height.' })
  .annotate({ identifier: 'Size' })

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const InsertInlineImageRequestSchema = Schema.Struct({
  endOfSegmentLocation: Schema.optionalKey(
    EndOfSegmentLocationSchema.annotate({
      description:
        'Inserts the text at the end of a header, footer or the document body. Inline images cannot be inserted inside a footnote.',
    }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "Inserts the image at a specific index in the document. The image must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Inline images cannot be inserted inside a footnote or equation.",
    }),
  ),
  objectSize: Schema.optionalKey(
    SizeSchema.annotate({
      description:
        'The size that the image should appear as in the document. This property is optional and the final size of the image in the document is determined by the following rules: * If neither width nor height is specified, then a default size of the image is calculated based on its resolution. * If one dimension is specified then the other dimension is calculated to preserve the aspect ratio of the image. * If both width and height are specified, the image is scaled to fit within the provided dimensions while maintaining its aspect ratio.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The image URI. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB in size, cannot exceed 25 megapixels, and must be in one of PNG, JPEG, or GIF format. The provided URI must be publicly accessible and at most 2 kB in length. The URI itself is saved with the image, and exposed via the ImageProperties.content_uri field.',
    }),
  ),
})
  .annotate({ description: 'Inserts an InlineObject containing an image at the given location.' })
  .annotate({ identifier: 'InsertInlineImageRequest' })

export type InsertInlineImageRequest = Schema.Schema.Type<typeof InsertInlineImageRequestSchema>

export const InsertPageBreakRequestSchema = Schema.Struct({
  endOfSegmentLocation: Schema.optionalKey(
    EndOfSegmentLocationSchema.annotate({
      description:
        'Inserts the page break at the end of the document body. Page breaks cannot be inserted inside a footnote, header or footer. Since page breaks can only be inserted inside the body, the segment ID field must be empty.',
    }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "Inserts the page break at a specific index in the document. The page break must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Page breaks cannot be inserted inside a table, equation, footnote, header or footer. Since page breaks can only be inserted inside the body, the segment ID field must be empty.",
    }),
  ),
})
  .annotate({
    description: 'Inserts a page break followed by a newline at the specified location.',
  })
  .annotate({ identifier: 'InsertPageBreakRequest' })

export type InsertPageBreakRequest = Schema.Schema.Type<typeof InsertPageBreakRequestSchema>

export const InsertSectionBreakRequestSchema = Schema.Struct({
  endOfSegmentLocation: Schema.optionalKey(
    EndOfSegmentLocationSchema.annotate({
      description:
        'Inserts a newline and a section break at the end of the document body. Section breaks cannot be inserted inside a footnote, header or footer. Because section breaks can only be inserted inside the body, the segment ID field must be empty.',
    }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "Inserts a newline and a section break at a specific index in the document. The section break must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). Section breaks cannot be inserted inside a table, equation, footnote, header, or footer. Since section breaks can only be inserted inside the body, the segment ID field must be empty.",
    }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals(['SECTION_TYPE_UNSPECIFIED', 'CONTINUOUS', 'NEXT_PAGE']).annotate({
      description: 'The type of section to insert.',
    }),
  ),
})
  .annotate({
    description:
      'Inserts a section break at the given location. A newline character will be inserted before the section break.',
  })
  .annotate({ identifier: 'InsertSectionBreakRequest' })

export type InsertSectionBreakRequest = Schema.Schema.Type<typeof InsertSectionBreakRequestSchema>

export const InsertTableRequestSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of columns in the table.',
    }),
  ),
  endOfSegmentLocation: Schema.optionalKey(
    EndOfSegmentLocationSchema.annotate({
      description:
        'Inserts the table at the end of the given header, footer or document body. A newline character will be inserted before the inserted table. Tables cannot be inserted inside a footnote.',
    }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "Inserts the table at a specific model index. A newline character will be inserted before the inserted table, therefore the table start index will be at the specified location index + 1. The table must be inserted inside the bounds of an existing Paragraph. For instance, it cannot be inserted at a table's start index (i.e. between an existing table and its preceding paragraph). Tables cannot be inserted inside a footnote or equation.",
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of rows in the table.',
    }),
  ),
})
  .annotate({
    description:
      'Inserts a table at the specified location. A newline character will be inserted before the inserted table.',
  })
  .annotate({ identifier: 'InsertTableRequest' })

export type InsertTableRequest = Schema.Schema.Type<typeof InsertTableRequestSchema>

export const InsertTableColumnRequestSchema = Schema.Struct({
  insertRight: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to insert new column to the right of the reference cell location. - `True`: insert to the right. - `False`: insert to the left.',
    }),
  ),
  tableCellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The reference table cell location from which columns will be inserted. A new column will be inserted to the left (or right) of the column where the reference cell is. If the reference cell is a merged cell, a new column will be inserted to the left (or right) of the merged cell.',
    }),
  ),
})
  .annotate({ description: 'Inserts an empty column into a table.' })
  .annotate({ identifier: 'InsertTableColumnRequest' })

export type InsertTableColumnRequest = Schema.Schema.Type<typeof InsertTableColumnRequestSchema>

export const InsertTableRowRequestSchema = Schema.Struct({
  insertBelow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to insert new row below the reference cell location. - `True`: insert below the cell. - `False`: insert above the cell.',
    }),
  ),
  tableCellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description:
        'The reference table cell location from which rows will be inserted. A new row will be inserted above (or below) the row where the reference cell is. If the reference cell is a merged cell, a new row will be inserted above (or below) the merged cell.',
    }),
  ),
})
  .annotate({ description: 'Inserts an empty row into a table.' })
  .annotate({ identifier: 'InsertTableRowRequest' })

export type InsertTableRowRequest = Schema.Schema.Type<typeof InsertTableRowRequestSchema>

export const InsertTextRequestSchema = Schema.Struct({
  endOfSegmentLocation: Schema.optionalKey(
    EndOfSegmentLocationSchema.annotate({
      description:
        'Inserts the text at the end of a header, footer, footnote or the document body.',
    }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "Inserts the text at a specific index in the document. Text must be inserted inside the bounds of an existing Paragraph. For instance, text cannot be inserted at a table's start index (i.e. between the table and its preceding paragraph). The text must be inserted in the preceding paragraph.",
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text to be inserted. Inserting a newline character will implicitly create a new Paragraph at that index. The paragraph style of the new paragraph will be copied from the paragraph at the current insertion index, including lists and bullets. Text styles for inserted text will be determined automatically, generally preserving the styling of neighboring text. In most cases, the text style for the inserted text will match the text immediately before the insertion index. Some control characters (U+0000-U+0008, U+000C-U+001F) and characters from the Unicode Basic Multilingual Plane Private Use Area (U+E000-U+F8FF) will be stripped out of the inserted text.',
    }),
  ),
})
  .annotate({ description: 'Inserts text at the specified location.' })
  .annotate({ identifier: 'InsertTextRequest' })

export type InsertTextRequest = Schema.Schema.Type<typeof InsertTextRequestSchema>

export const TableRangeSchema = Schema.Struct({
  columnSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The column span of the table range.',
    }),
  ),
  rowSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The row span of the table range.',
    }),
  ),
  tableCellLocation: Schema.optionalKey(
    TableCellLocationSchema.annotate({
      description: 'The cell location where the table range starts.',
    }),
  ),
})
  .annotate({
    description:
      "A table range represents a reference to a subset of a table. It's important to note that the cells specified by a table range do not necessarily form a rectangle. For example, let's say we have a 3 x 3 table where all the cells of the last row are merged together. The table looks like this: [ ] A table range with table cell location = (table_start_location, row = 0, column = 0), row span = 3 and column span = 2 specifies the following cells: x x [ x x x ]",
  })
  .annotate({ identifier: 'TableRange' })

export type TableRange = Schema.Schema.Type<typeof TableRangeSchema>

export const MergeTableCellsRequestSchema = Schema.Struct({
  tableRange: Schema.optionalKey(
    TableRangeSchema.annotate({
      description:
        'The table range specifying which cells of the table to merge. Any text in the cells being merged will be concatenated and stored in the "head" cell of the range. This is the upper-left cell of the range when the content direction is left to right, and the upper-right cell of the range otherwise. If the range is non-rectangular (which can occur in some cases where the range covers cells that are already merged or where the table is non-rectangular), a 400 bad request error is returned.',
    }),
  ),
})
  .annotate({ description: 'Merges cells in a Table.' })
  .annotate({ identifier: 'MergeTableCellsRequest' })

export type MergeTableCellsRequest = Schema.Schema.Type<typeof MergeTableCellsRequestSchema>

export const PinTableHeaderRowsRequestSchema = Schema.Struct({
  pinnedHeaderRowsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of table rows to pin, where 0 implies that all rows are unpinned.',
    }),
  ),
  tableStartLocation: Schema.optionalKey(
    LocationSchema.annotate({
      description: 'The location where the table starts in the document.',
    }),
  ),
})
  .annotate({ description: 'Updates the number of pinned table header rows in a table.' })
  .annotate({ identifier: 'PinTableHeaderRowsRequest' })

export type PinTableHeaderRowsRequest = Schema.Schema.Type<typeof PinTableHeaderRowsRequestSchema>

export const SubstringMatchCriteriaSchema = Schema.Struct({
  matchCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the search should respect case: - `True`: the search is case sensitive. - `False`: the search is case insensitive.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text to search for in the document.' }),
  ),
})
  .annotate({ description: 'A criteria that matches a specific string of text in the document.' })
  .annotate({ identifier: 'SubstringMatchCriteria' })

export type SubstringMatchCriteria = Schema.Schema.Type<typeof SubstringMatchCriteriaSchema>

export const ReplaceAllTextRequestSchema = Schema.Struct({
  containsText: Schema.optionalKey(
    SubstringMatchCriteriaSchema.annotate({
      description: 'Finds text in the document matching this substring.',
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
    Schema.Literals(['IMAGE_REPLACE_METHOD_UNSPECIFIED', 'CENTER_CROP']).annotate({
      description: 'The replacement method.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URI of the new image. The image is fetched once at insertion time and a copy is stored for display inside the document. Images must be less than 50MB, cannot exceed 25 megapixels, and must be in PNG, JPEG, or GIF format. The provided URI can't surpass 2 KB in length. The URI is saved with the image, and exposed through the ImageProperties.source_uri field.",
    }),
  ),
})
  .annotate({
    description:
      'Replaces an existing image with a new image. Replacing an image removes some image effects from the existing image in order to mirror the behavior of the Docs editor.',
  })
  .annotate({ identifier: 'ReplaceImageRequest' })

export type ReplaceImageRequest = Schema.Schema.Type<typeof ReplaceImageRequestSchema>

export const ReplaceNamedRangeContentRequestSchema = Schema.Struct({
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the named range whose content will be replaced. If there is no named range with the given ID a 400 bad request error is returned.',
    }),
  ),
  namedRangeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the NamedRanges whose content will be replaced. If there are multiple named ranges with the given name, then the content of each one will be replaced. If there are no named ranges with the given name, then the request will be a no-op.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Replaces the content of the specified named range(s) with the given text.',
    }),
  ),
})
  .annotate({
    description:
      'Replaces the contents of the specified NamedRange or NamedRanges with the given replacement content. Note that an individual NamedRange may consist of multiple discontinuous ranges. In this case, only the content in the first range will be replaced. The other ranges and their content will be deleted. In cases where replacing or deleting any ranges would result in an invalid document structure, a 400 bad request error is returned.',
  })
  .annotate({ identifier: 'ReplaceNamedRangeContentRequest' })

export type ReplaceNamedRangeContentRequest = Schema.Schema.Type<
  typeof ReplaceNamedRangeContentRequestSchema
>

export const UnmergeTableCellsRequestSchema = Schema.Struct({
  tableRange: Schema.optionalKey(
    TableRangeSchema.annotate({
      description:
        'The table range specifying which cells of the table to unmerge. All merged cells in this range will be unmerged, and cells that are already unmerged will not be affected. If the range has no merged cells, the request will do nothing. If there is text in any of the merged cells, the text will remain in the "head" cell of the resulting block of unmerged cells. The "head" cell is the upper-left cell when the content direction is from left to right, and the upper-right otherwise.',
    }),
  ),
})
  .annotate({ description: 'Unmerges cells in a Table.' })
  .annotate({ identifier: 'UnmergeTableCellsRequest' })

export type UnmergeTableCellsRequest = Schema.Schema.Type<typeof UnmergeTableCellsRequestSchema>

export const DocumentStyleSchema = Schema.Struct({
  background: Schema.optionalKey(
    BackgroundSchema.annotate({
      description:
        'The background of the document. Documents cannot have a transparent background color.',
    }),
  ),
  defaultFooterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the default footer. If not set, there's no default footer. This property is read-only.",
    }),
  ),
  defaultHeaderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the default header. If not set, there's no default header. This property is read-only.",
    }),
  ),
  evenPageFooterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the footer used only for even pages. The value of use_even_page_header_footer determines whether to use the default_footer_id or this value for the footer on even pages. If not set, there's no even page footer. This property is read-only.",
    }),
  ),
  evenPageHeaderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the header used only for even pages. The value of use_even_page_header_footer determines whether to use the default_header_id or this value for the header on even pages. If not set, there's no even page header. This property is read-only.",
    }),
  ),
  firstPageFooterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the footer used only for the first page. If not set then a unique footer for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_footer_id or this value for the footer on the first page. If not set, there's no first page footer. This property is read-only.",
    }),
  ),
  firstPageHeaderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the header used only for the first page. If not set then a unique header for the first page does not exist. The value of use_first_page_header_footer determines whether to use the default_header_id or this value for the header on the first page. If not set, there's no first page header. This property is read-only.",
    }),
  ),
  flipPageOrientation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether to flip the dimensions of the page_size, which allows changing the page orientation between portrait and landscape.',
    }),
  ),
  marginBottom: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The bottom page margin. Updating the bottom page margin on the document style clears the bottom page margin on all section styles.',
    }),
  ),
  marginFooter: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of space between the bottom of the page and the contents of the footer.',
    }),
  ),
  marginHeader: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of space between the top of the page and the contents of the header.',
    }),
  ),
  marginLeft: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The left page margin. Updating the left page margin on the document style clears the left page margin on all section styles. It may also cause columns to resize in all sections.',
    }),
  ),
  marginRight: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The right page margin. Updating the right page margin on the document style clears the right page margin on all section styles. It may also cause columns to resize in all sections.',
    }),
  ),
  marginTop: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The top page margin. Updating the top page margin on the document style clears the top page margin on all section styles.',
    }),
  ),
  pageNumberStart: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The page number from which to start counting the number of pages.',
    }),
  ),
  pageSize: Schema.optionalKey(
    SizeSchema.annotate({ description: 'The size of a page in the document.' }),
  ),
  useCustomHeaderFooterMargins: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether DocumentStyle margin_header, SectionStyle margin_header and DocumentStyle margin_footer, SectionStyle margin_footer are respected. When false, the default values in the Docs editor for header and footer margin are used. This property is read-only.',
    }),
  ),
  useEvenPageHeaderFooter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether to use the even page header / footer IDs for the even pages.',
    }),
  ),
  useFirstPageHeaderFooter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to use the first page header / footer IDs for the first page.',
    }),
  ),
})
  .annotate({ description: 'The style of the document.' })
  .annotate({ identifier: 'DocumentStyle' })

export type DocumentStyle = Schema.Schema.Type<typeof DocumentStyleSchema>

export const UpdateDocumentStyleRequestSchema = Schema.Struct({
  documentStyle: Schema.optionalKey(
    DocumentStyleSchema.annotate({
      description:
        'The styles to set on the document. Certain document style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of DocumentStyle for more information.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `document_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the background, set `fields` to `"background"`.',
    }),
  ),
})
  .annotate({ description: 'Updates the DocumentStyle.' })
  .annotate({ identifier: 'UpdateDocumentStyleRequest' })

export type UpdateDocumentStyleRequest = Schema.Schema.Type<typeof UpdateDocumentStyleRequestSchema>

export const ParagraphBorderSchema = Schema.Struct({
  color: Schema.optionalKey(
    OptionalColorSchema.annotate({ description: 'The color of the border.' }),
  ),
  dashStyle: Schema.optionalKey(
    Schema.Literals(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH']).annotate({
      description: 'The dash style of the border.',
    }),
  ),
  padding: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The padding of the border.' }),
  ),
  width: Schema.optionalKey(DimensionSchema.annotate({ description: 'The width of the border.' })),
})
  .annotate({ description: 'A border around a paragraph.' })
  .annotate({ identifier: 'ParagraphBorder' })

export type ParagraphBorder = Schema.Schema.Type<typeof ParagraphBorderSchema>

export const ShadingSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    OptionalColorSchema.annotate({
      description: 'The background color of this paragraph shading.',
    }),
  ),
})
  .annotate({ description: 'The shading of a paragraph.' })
  .annotate({ identifier: 'Shading' })

export type Shading = Schema.Schema.Type<typeof ShadingSchema>

export const TabStopSchema = Schema.Struct({
  alignment: Schema.optionalKey(
    Schema.Literals(['TAB_STOP_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']).annotate({
      description: 'The alignment of this tab stop. If unset, the value defaults to START.',
    }),
  ),
  offset: Schema.optionalKey(
    DimensionSchema.annotate({
      description: 'The offset between this tab stop and the start margin.',
    }),
  ),
})
  .annotate({ description: 'A tab stop within a paragraph.' })
  .annotate({ identifier: 'TabStop' })

export type TabStop = Schema.Schema.Type<typeof TabStopSchema>

export const ParagraphStyleSchema = Schema.Struct({
  alignment: Schema.optionalKey(
    Schema.Literals(['ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END', 'JUSTIFIED']).annotate({
      description: 'The text alignment for this paragraph.',
    }),
  ),
  avoidWidowAndOrphan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to avoid widows and orphans for the paragraph. If unset, the value is inherited from the parent.',
    }),
  ),
  borderBetween: Schema.optionalKey(
    ParagraphBorderSchema.annotate({
      description:
        'The border between this paragraph and the next and previous paragraphs. If unset, the value is inherited from the parent. The between border is rendered when the adjacent paragraph has the same border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }),
  ),
  borderBottom: Schema.optionalKey(
    ParagraphBorderSchema.annotate({
      description:
        'The border at the bottom of this paragraph. If unset, the value is inherited from the parent. The bottom border is rendered when the paragraph below has different border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }),
  ),
  borderLeft: Schema.optionalKey(
    ParagraphBorderSchema.annotate({
      description:
        'The border to the left of this paragraph. If unset, the value is inherited from the parent. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }),
  ),
  borderRight: Schema.optionalKey(
    ParagraphBorderSchema.annotate({
      description:
        'The border to the right of this paragraph. If unset, the value is inherited from the parent. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }),
  ),
  borderTop: Schema.optionalKey(
    ParagraphBorderSchema.annotate({
      description:
        'The border at the top of this paragraph. If unset, the value is inherited from the parent. The top border is rendered when the paragraph above has different border and indent properties. Paragraph borders cannot be partially updated. When changing a paragraph border, the new border must be specified in its entirety.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Literals(['CONTENT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT']).annotate({
      description:
        'The text direction of this paragraph. If unset, the value defaults to LEFT_TO_RIGHT since paragraph direction is not inherited.',
    }),
  ),
  headingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The heading ID of the paragraph. If empty, then this paragraph is not a heading. This property is read-only.',
    }),
  ),
  indentEnd: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of indentation for the paragraph on the side that corresponds to the end of the text, based on the current paragraph direction. If unset, the value is inherited from the parent.',
    }),
  ),
  indentFirstLine: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of indentation for the first line of the paragraph. If unset, the value is inherited from the parent.',
    }),
  ),
  indentStart: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of indentation for the paragraph on the side that corresponds to the start of the text, based on the current paragraph direction. If unset, the value is inherited from the parent.',
    }),
  ),
  keepLinesTogether: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether all lines of the paragraph should be laid out on the same page or column if possible. If unset, the value is inherited from the parent.',
    }),
  ),
  keepWithNext: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether at least a part of this paragraph should be laid out on the same page or column as the next paragraph if possible. If unset, the value is inherited from the parent.',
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
  namedStyleType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The named style type of the paragraph. Since updating the named style type affects other properties within ParagraphStyle, the named style type is applied before the other properties are updated.',
    }),
  ),
  pageBreakBefore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the current paragraph should always start at the beginning of a page. If unset, the value is inherited from the parent. Attempting to update page_break_before for paragraphs in unsupported regions, including Table, Header, Footer and Footnote, can result in an invalid document state that returns a 400 bad request error.',
    }),
  ),
  shading: Schema.optionalKey(
    ShadingSchema.annotate({
      description:
        'The shading of the paragraph. If unset, the value is inherited from the parent.',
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
  tabStops: Schema.optionalKey(
    Schema.Array(TabStopSchema).annotate({
      description:
        'A list of the tab stops for this paragraph. The list of tab stops is not inherited. This property is read-only.',
    }),
  ),
})
  .annotate({
    description:
      "Styles that apply to a whole paragraph. Inherited paragraph styles are represented as unset fields in this message. A paragraph style's parent depends on where the paragraph style is defined: * The ParagraphStyle on a Paragraph inherits from the paragraph's corresponding named style type. * The ParagraphStyle on a named style inherits from the normal text named style. * The ParagraphStyle of the normal text named style inherits from the default paragraph style in the Docs editor. * The ParagraphStyle on a Paragraph element that's contained in a table may inherit its paragraph style from the table style. If the paragraph style does not inherit from a parent, unsetting fields will revert the style to a value matching the defaults in the Docs editor.",
  })
  .annotate({ identifier: 'ParagraphStyle' })

export type ParagraphStyle = Schema.Schema.Type<typeof ParagraphStyleSchema>

export const UpdateParagraphStyleRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `paragraph_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the paragraph style\'s alignment property, set `fields` to `"alignment"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  paragraphStyle: Schema.optionalKey(
    ParagraphStyleSchema.annotate({
      description:
        'The styles to set on the paragraphs. Certain paragraph style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of ParagraphStyle for more information.',
    }),
  ),
  range: Schema.optionalKey(
    RangeSchema.annotate({ description: 'The range overlapping the paragraphs to style.' }),
  ),
})
  .annotate({
    description: 'Update the styling of all paragraphs that overlap with the given range.',
  })
  .annotate({ identifier: 'UpdateParagraphStyleRequest' })

export type UpdateParagraphStyleRequest = Schema.Schema.Type<
  typeof UpdateParagraphStyleRequestSchema
>

export const SectionColumnPropertiesSchema = Schema.Struct({
  paddingEnd: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The padding at the end of the column.' }),
  ),
  width: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'Output only. The width of the column.' }),
  ),
})
  .annotate({ description: "Properties that apply to a section's column." })
  .annotate({ identifier: 'SectionColumnProperties' })

export type SectionColumnProperties = Schema.Schema.Type<typeof SectionColumnPropertiesSchema>

export const SectionStyleSchema = Schema.Struct({
  columnProperties: Schema.optionalKey(
    Schema.Array(SectionColumnPropertiesSchema).annotate({
      description:
        "The section's columns properties. If empty, the section contains one column with the default properties in the Docs editor. A section can be updated to have no more than 3 columns. When updating this property, setting a concrete value is required. Unsetting this property will result in a 400 bad request error.",
    }),
  ),
  columnSeparatorStyle: Schema.optionalKey(
    Schema.Literals(['COLUMN_SEPARATOR_STYLE_UNSPECIFIED', 'NONE', 'BETWEEN_EACH_COLUMN']).annotate(
      {
        description:
          "The style of column separators. This style can be set even when there's one column in the section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
      },
    ),
  ),
  contentDirection: Schema.optionalKey(
    Schema.Literals(['CONTENT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT']).annotate({
      description:
        'The content direction of this section. If unset, the value defaults to LEFT_TO_RIGHT. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }),
  ),
  defaultFooterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the default footer. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_footer_id. This property is read-only.",
    }),
  ),
  defaultHeaderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the default header. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's default_header_id. This property is read-only.",
    }),
  ),
  evenPageFooterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the footer used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the footers on even pages in the section. If it is false, the footers on even pages use the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_footer_id. This property is read-only.",
    }),
  ),
  evenPageHeaderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the header used only for even pages. If the value of DocumentStyle's use_even_page_header_footer is true, this value is used for the headers on even pages in the section. If it is false, the headers on even pages use the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's even_page_header_id. This property is read-only.",
    }),
  ),
  firstPageFooterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the footer used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the footer on the first page of the section. If it's false, the footer on the first page of the section uses the default_footer_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_footer_id. This property is read-only.",
    }),
  ),
  firstPageHeaderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the header used only for the first page of the section. If use_first_page_header_footer is true, this value is used for the header on the first page of the section. If it's false, the header on the first page of the section uses the default_header_id. If unset, the value inherits from the previous SectionBreak's SectionStyle. If the value is unset in the first SectionBreak, it inherits from DocumentStyle's first_page_header_id. This property is read-only.",
    }),
  ),
  flipPageOrientation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Indicates whether to flip the dimensions of DocumentStyle's page_size for this section, which allows changing the page orientation between portrait and landscape. If unset, the value inherits from DocumentStyle's flip_page_orientation. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
    }),
  ),
  marginBottom: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The bottom page margin of the section. If unset, the value defaults to margin_bottom from DocumentStyle. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }),
  ),
  marginFooter: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The footer margin of the section. If unset, the value defaults to margin_footer from DocumentStyle. If updated, use_custom_header_footer_margins is set to true on DocumentStyle. The value of use_custom_header_footer_margins on DocumentStyle indicates if a footer margin is being respected for this section When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }),
  ),
  marginHeader: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The header margin of the section. If unset, the value defaults to margin_header from DocumentStyle. If updated, use_custom_header_footer_margins is set to true on DocumentStyle. The value of use_custom_header_footer_margins on DocumentStyle indicates if a header margin is being respected for this section. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }),
  ),
  marginLeft: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        "The left page margin of the section. If unset, the value defaults to margin_left from DocumentStyle. Updating the left margin causes columns in this section to resize. Since the margin affects column width, it's applied before column properties. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
    }),
  ),
  marginRight: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        "The right page margin of the section. If unset, the value defaults to margin_right from DocumentStyle. Updating the right margin causes columns in this section to resize. Since the margin affects column width, it's applied before column properties. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
    }),
  ),
  marginTop: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The top page margin of the section. If unset, the value defaults to margin_top from DocumentStyle. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.',
    }),
  ),
  pageNumberStart: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The page number from which to start counting the number of pages for this section. If unset, page numbering continues from the previous section. If the value is unset in the first SectionBreak, refer to DocumentStyle's page_number_start. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
    }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals(['SECTION_TYPE_UNSPECIFIED', 'CONTINUOUS', 'NEXT_PAGE']).annotate({
      description: 'Output only. The type of section.',
    }),
  ),
  useFirstPageHeaderFooter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to use the first page header / footer IDs for the first page of the section. If unset, it inherits from DocumentStyle's use_first_page_header_footer for the first section. If the value is unset for subsequent sectors, it should be interpreted as false. When updating this property, setting a concrete value is required. Unsetting this property results in a 400 bad request error.",
    }),
  ),
})
  .annotate({ description: 'The styling that applies to a section.' })
  .annotate({ identifier: 'SectionStyle' })

export type SectionStyle = Schema.Schema.Type<typeof SectionStyleSchema>

export const UpdateSectionStyleRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `section_style` is implied and must not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the left margin, set `fields` to `"margin_left"`.',
    }),
  ),
  range: Schema.optionalKey(
    RangeSchema.annotate({
      description:
        'The range overlapping the sections to style. Because section breaks can only be inserted inside the body, the segment ID field must be empty.',
    }),
  ),
  sectionStyle: Schema.optionalKey(
    SectionStyleSchema.annotate({
      description:
        'The styles to be set on the section. Certain section style changes may cause other changes in order to mirror the behavior of the Docs editor. See the documentation of SectionStyle for more information.',
    }),
  ),
})
  .annotate({ description: 'Updates the SectionStyle.' })
  .annotate({ identifier: 'UpdateSectionStyleRequest' })

export type UpdateSectionStyleRequest = Schema.Schema.Type<typeof UpdateSectionStyleRequestSchema>

export const TableCellBorderSchema = Schema.Struct({
  color: Schema.optionalKey(
    OptionalColorSchema.annotate({
      description: 'The color of the border. This color cannot be transparent.',
    }),
  ),
  dashStyle: Schema.optionalKey(
    Schema.Literals(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH']).annotate({
      description: 'The dash style of the border.',
    }),
  ),
  width: Schema.optionalKey(DimensionSchema.annotate({ description: 'The width of the border.' })),
})
  .annotate({
    description:
      'A border around a table cell. Table cell borders cannot be transparent. To hide a table cell border, make its width 0.',
  })
  .annotate({ identifier: 'TableCellBorder' })

export type TableCellBorder = Schema.Schema.Type<typeof TableCellBorderSchema>

export const TableCellStyleSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    OptionalColorSchema.annotate({ description: 'The background color of the cell.' }),
  ),
  borderBottom: Schema.optionalKey(
    TableCellBorderSchema.annotate({ description: 'The bottom border of the cell.' }),
  ),
  borderLeft: Schema.optionalKey(
    TableCellBorderSchema.annotate({ description: 'The left border of the cell.' }),
  ),
  borderRight: Schema.optionalKey(
    TableCellBorderSchema.annotate({ description: 'The right border of the cell.' }),
  ),
  borderTop: Schema.optionalKey(
    TableCellBorderSchema.annotate({ description: 'The top border of the cell.' }),
  ),
  columnSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The column span of the cell. This property is read-only.',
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
        'The alignment of the content in the table cell. The default alignment matches the alignment for newly created table cells in the Docs editor.',
    }),
  ),
  paddingBottom: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The bottom padding of the cell.' }),
  ),
  paddingLeft: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The left padding of the cell.' }),
  ),
  paddingRight: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The right padding of the cell.' }),
  ),
  paddingTop: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The top padding of the cell.' }),
  ),
  rowSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The row span of the cell. This property is read-only.',
    }),
  ),
})
  .annotate({
    description:
      "The style of a TableCell. Inherited table cell styles are represented as unset fields in this message. A table cell style can inherit from the table's style.",
  })
  .annotate({ identifier: 'TableCellStyle' })

export type TableCellStyle = Schema.Schema.Type<typeof TableCellStyleSchema>

export const UpdateTableCellStyleRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `tableCellStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the table cell background color, set `fields` to `"backgroundColor"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  tableCellStyle: Schema.optionalKey(
    TableCellStyleSchema.annotate({
      description:
        'The style to set on the table cells. When updating borders, if a cell shares a border with an adjacent cell, the corresponding border property of the adjacent cell is updated as well. Borders that are merged and invisible are not updated. Since updating a border shared by adjacent cells in the same request can cause conflicting border updates, border updates are applied in the following order: - `border_right` - `border_left` - `border_bottom` - `border_top`',
    }),
  ),
  tableRange: Schema.optionalKey(
    TableRangeSchema.annotate({
      description:
        'The table range representing the subset of the table to which the updates are applied.',
    }),
  ),
  tableStartLocation: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        'The location where the table starts in the document. When specified, the updates are applied to all the cells in the table.',
    }),
  ),
})
  .annotate({ description: 'Updates the style of a range of table cells.' })
  .annotate({ identifier: 'UpdateTableCellStyleRequest' })

export type UpdateTableCellStyleRequest = Schema.Schema.Type<
  typeof UpdateTableCellStyleRequestSchema
>

export const TableColumnPropertiesSchema = Schema.Struct({
  width: Schema.optionalKey(
    DimensionSchema.annotate({
      description: "The width of the column. Set when the column's `width_type` is FIXED_WIDTH.",
    }),
  ),
  widthType: Schema.optionalKey(
    Schema.Literals(['WIDTH_TYPE_UNSPECIFIED', 'EVENLY_DISTRIBUTED', 'FIXED_WIDTH']).annotate({
      description: 'The width type of the column.',
    }),
  ),
})
  .annotate({ description: 'The properties of a column in a table.' })
  .annotate({ identifier: 'TableColumnProperties' })

export type TableColumnProperties = Schema.Schema.Type<typeof TableColumnPropertiesSchema>

export const UpdateTableColumnPropertiesRequestSchema = Schema.Struct({
  columnIndices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The list of zero-based column indices whose property should be updated. If no indices are specified, all columns will be updated.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `tableColumnProperties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the column width, set `fields` to `"width"`.',
    }),
  ),
  tableColumnProperties: Schema.optionalKey(
    TableColumnPropertiesSchema.annotate({
      description:
        'The table column properties to update. If the value of `table_column_properties#width` is less than 5 points (5/72 inch), a 400 bad request error is returned.',
    }),
  ),
  tableStartLocation: Schema.optionalKey(
    LocationSchema.annotate({
      description: 'The location where the table starts in the document.',
    }),
  ),
})
  .annotate({ description: 'Updates the TableColumnProperties of columns in a table.' })
  .annotate({ identifier: 'UpdateTableColumnPropertiesRequest' })

export type UpdateTableColumnPropertiesRequest = Schema.Schema.Type<
  typeof UpdateTableColumnPropertiesRequestSchema
>

export const TableRowStyleSchema = Schema.Struct({
  minRowHeight: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        "The minimum height of the row. The row will be rendered in the Docs editor at a height equal to or greater than this value in order to show all the content in the row's cells.",
    }),
  ),
  preventOverflow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the row cannot overflow across page or column boundaries.',
    }),
  ),
  tableHeader: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the row is a table header.' }),
  ),
})
  .annotate({ description: 'Styles that apply to a table row.' })
  .annotate({ identifier: 'TableRowStyle' })

export type TableRowStyle = Schema.Schema.Type<typeof TableRowStyleSchema>

export const UpdateTableRowStyleRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `tableRowStyle` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example to update the minimum row height, set `fields` to `"min_row_height"`.',
    }),
  ),
  rowIndices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The list of zero-based row indices whose style should be updated. If no indices are specified, all rows will be updated.',
    }),
  ),
  tableRowStyle: Schema.optionalKey(
    TableRowStyleSchema.annotate({ description: 'The styles to be set on the rows.' }),
  ),
  tableStartLocation: Schema.optionalKey(
    LocationSchema.annotate({
      description: 'The location where the table starts in the document.',
    }),
  ),
})
  .annotate({ description: 'Updates the TableRowStyle of rows in a table.' })
  .annotate({ identifier: 'UpdateTableRowStyleRequest' })

export type UpdateTableRowStyleRequest = Schema.Schema.Type<typeof UpdateTableRowStyleRequestSchema>

export const UpdateTextStyleRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fields that should be updated. At least one field must be specified. The root `text_style` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field. For example, to update the text style to bold, set `fields` to `"bold"`. To reset a property to its default value, include its field name in the field mask but leave the field itself unset.',
    }),
  ),
  range: Schema.optionalKey(
    RangeSchema.annotate({
      description:
        "The range of text to style. The range may be extended to include adjacent newlines. If the range fully contains a paragraph belonging to a list, the paragraph's bullet is also updated with the matching text style. Ranges cannot be inserted inside a relative UpdateTextStyleRequest.",
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description:
        'The styles to set on the text. If the value for a particular style matches that of the parent, that style will be set to inherit. Certain text style changes may cause other changes in order to to mirror the behavior of the Docs editor. See the documentation of TextStyle for more information.',
    }),
  ),
})
  .annotate({ description: 'Update the styling of text.' })
  .annotate({ identifier: 'UpdateTextStyleRequest' })

export type UpdateTextStyleRequest = Schema.Schema.Type<typeof UpdateTextStyleRequestSchema>

export const RequestSchema = Schema.Struct({
  createFooter: Schema.optionalKey(
    CreateFooterRequestSchema.annotate({ description: 'Creates a footer.' }),
  ),
  createFootnote: Schema.optionalKey(
    CreateFootnoteRequestSchema.annotate({ description: 'Creates a footnote.' }),
  ),
  createHeader: Schema.optionalKey(
    CreateHeaderRequestSchema.annotate({ description: 'Creates a header.' }),
  ),
  createNamedRange: Schema.optionalKey(
    CreateNamedRangeRequestSchema.annotate({ description: 'Creates a named range.' }),
  ),
  createParagraphBullets: Schema.optionalKey(
    CreateParagraphBulletsRequestSchema.annotate({
      description: 'Creates bullets for paragraphs.',
    }),
  ),
  deleteContentRange: Schema.optionalKey(
    DeleteContentRangeRequestSchema.annotate({ description: 'Deletes content from the document.' }),
  ),
  deleteFooter: Schema.optionalKey(
    DeleteFooterRequestSchema.annotate({ description: 'Deletes a footer from the document.' }),
  ),
  deleteHeader: Schema.optionalKey(
    DeleteHeaderRequestSchema.annotate({ description: 'Deletes a header from the document.' }),
  ),
  deleteNamedRange: Schema.optionalKey(
    DeleteNamedRangeRequestSchema.annotate({ description: 'Deletes a named range.' }),
  ),
  deleteParagraphBullets: Schema.optionalKey(
    DeleteParagraphBulletsRequestSchema.annotate({
      description: 'Deletes bullets from paragraphs.',
    }),
  ),
  deletePositionedObject: Schema.optionalKey(
    DeletePositionedObjectRequestSchema.annotate({
      description: 'Deletes a positioned object from the document.',
    }),
  ),
  deleteTableColumn: Schema.optionalKey(
    DeleteTableColumnRequestSchema.annotate({ description: 'Deletes a column from a table.' }),
  ),
  deleteTableRow: Schema.optionalKey(
    DeleteTableRowRequestSchema.annotate({ description: 'Deletes a row from a table.' }),
  ),
  insertInlineImage: Schema.optionalKey(
    InsertInlineImageRequestSchema.annotate({
      description: 'Inserts an inline image at the specified location.',
    }),
  ),
  insertPageBreak: Schema.optionalKey(
    InsertPageBreakRequestSchema.annotate({
      description: 'Inserts a page break at the specified location.',
    }),
  ),
  insertSectionBreak: Schema.optionalKey(
    InsertSectionBreakRequestSchema.annotate({
      description: 'Inserts a section break at the specified location.',
    }),
  ),
  insertTable: Schema.optionalKey(
    InsertTableRequestSchema.annotate({
      description: 'Inserts a table at the specified location.',
    }),
  ),
  insertTableColumn: Schema.optionalKey(
    InsertTableColumnRequestSchema.annotate({
      description: 'Inserts an empty column into a table.',
    }),
  ),
  insertTableRow: Schema.optionalKey(
    InsertTableRowRequestSchema.annotate({ description: 'Inserts an empty row into a table.' }),
  ),
  insertText: Schema.optionalKey(
    InsertTextRequestSchema.annotate({ description: 'Inserts text at the specified location.' }),
  ),
  mergeTableCells: Schema.optionalKey(
    MergeTableCellsRequestSchema.annotate({ description: 'Merges cells in a table.' }),
  ),
  pinTableHeaderRows: Schema.optionalKey(
    PinTableHeaderRowsRequestSchema.annotate({
      description: 'Updates the number of pinned header rows in a table.',
    }),
  ),
  replaceAllText: Schema.optionalKey(
    ReplaceAllTextRequestSchema.annotate({
      description: 'Replaces all instances of the specified text.',
    }),
  ),
  replaceImage: Schema.optionalKey(
    ReplaceImageRequestSchema.annotate({ description: 'Replaces an image in the document.' }),
  ),
  replaceNamedRangeContent: Schema.optionalKey(
    ReplaceNamedRangeContentRequestSchema.annotate({
      description: 'Replaces the content in a named range.',
    }),
  ),
  unmergeTableCells: Schema.optionalKey(
    UnmergeTableCellsRequestSchema.annotate({ description: 'Unmerges cells in a table.' }),
  ),
  updateDocumentStyle: Schema.optionalKey(
    UpdateDocumentStyleRequestSchema.annotate({
      description: 'Updates the style of the document.',
    }),
  ),
  updateParagraphStyle: Schema.optionalKey(
    UpdateParagraphStyleRequestSchema.annotate({
      description: 'Updates the paragraph style at the specified range.',
    }),
  ),
  updateSectionStyle: Schema.optionalKey(
    UpdateSectionStyleRequestSchema.annotate({
      description: 'Updates the section style of the specified range.',
    }),
  ),
  updateTableCellStyle: Schema.optionalKey(
    UpdateTableCellStyleRequestSchema.annotate({
      description: 'Updates the style of table cells.',
    }),
  ),
  updateTableColumnProperties: Schema.optionalKey(
    UpdateTableColumnPropertiesRequestSchema.annotate({
      description: 'Updates the properties of columns in a table.',
    }),
  ),
  updateTableRowStyle: Schema.optionalKey(
    UpdateTableRowStyleRequestSchema.annotate({ description: 'Updates the row style in a table.' }),
  ),
  updateTextStyle: Schema.optionalKey(
    UpdateTextStyleRequestSchema.annotate({
      description: 'Updates the text style at the specified range.',
    }),
  ),
})
  .annotate({ description: 'A single update to apply to a document.' })
  .annotate({ identifier: 'Request' })

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const WriteControlSchema = Schema.Struct({
  requiredRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional revision ID of the document the write request is applied to. If this is not the latest revision of the document, the request is not processed and returns a 400 bad request error. When a required revision ID is returned in a response, it indicates the revision ID of the document after the request was applied.',
    }),
  ),
  targetRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The optional target revision ID of the document the write request is applied to. If collaborator changes have occurred after the document was read using the API, the changes produced by this write request are applied against the collaborator changes. This results in a new revision of the document that incorporates both the collaborator changes and the changes in the request, with the Docs server resolving conflicting changes. When using target revision ID, the API client can be thought of as another collaborator of the document. The target revision ID can only be used to write to recent versions of a document. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 bad request error. The request should be tried again after retrieving the latest version of the document. Usually a revision ID remains valid for use as a target revision for several minutes after it's read, but for frequently edited documents this window might be shorter.",
    }),
  ),
})
  .annotate({ description: 'Provides control over how write requests are executed.' })
  .annotate({ identifier: 'WriteControl' })

export type WriteControl = Schema.Schema.Type<typeof WriteControlSchema>

export const BatchUpdateDocumentRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(RequestSchema).annotate({
      description: 'A list of updates to apply to the document.',
    }),
  ),
  writeControl: Schema.optionalKey(
    WriteControlSchema.annotate({
      description: 'Provides control over how write requests are executed.',
    }),
  ),
})
  .annotate({ description: 'Request message for BatchUpdateDocument.' })
  .annotate({ identifier: 'BatchUpdateDocumentRequest' })

export type BatchUpdateDocumentRequest = Schema.Schema.Type<typeof BatchUpdateDocumentRequestSchema>

export const CreateFooterResponseSchema = Schema.Struct({
  footerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the created footer.' }),
  ),
})
  .annotate({ description: 'The result of creating a footer.' })
  .annotate({ identifier: 'CreateFooterResponse' })

export type CreateFooterResponse = Schema.Schema.Type<typeof CreateFooterResponseSchema>

export const CreateFootnoteResponseSchema = Schema.Struct({
  footnoteId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the created footnote.' }),
  ),
})
  .annotate({ description: 'The result of creating a footnote.' })
  .annotate({ identifier: 'CreateFootnoteResponse' })

export type CreateFootnoteResponse = Schema.Schema.Type<typeof CreateFootnoteResponseSchema>

export const CreateHeaderResponseSchema = Schema.Struct({
  headerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the created header.' }),
  ),
})
  .annotate({ description: 'The result of creating a header.' })
  .annotate({ identifier: 'CreateHeaderResponse' })

export type CreateHeaderResponse = Schema.Schema.Type<typeof CreateHeaderResponseSchema>

export const CreateNamedRangeResponseSchema = Schema.Struct({
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the created named range.' }),
  ),
})
  .annotate({ description: 'The result of creating a named range.' })
  .annotate({ identifier: 'CreateNamedRangeResponse' })

export type CreateNamedRangeResponse = Schema.Schema.Type<typeof CreateNamedRangeResponseSchema>

export const InsertInlineImageResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the created InlineObject.' }),
  ),
})
  .annotate({ description: 'The result of inserting an inline image.' })
  .annotate({ identifier: 'InsertInlineImageResponse' })

export type InsertInlineImageResponse = Schema.Schema.Type<typeof InsertInlineImageResponseSchema>

export const InsertInlineSheetsChartResponseSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object ID of the inserted chart.' }),
  ),
})
  .annotate({ description: 'The result of inserting an embedded Google Sheets chart.' })
  .annotate({ identifier: 'InsertInlineSheetsChartResponse' })

export type InsertInlineSheetsChartResponse = Schema.Schema.Type<
  typeof InsertInlineSheetsChartResponseSchema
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
  createFooter: Schema.optionalKey(
    CreateFooterResponseSchema.annotate({ description: 'The result of creating a footer.' }),
  ),
  createFootnote: Schema.optionalKey(
    CreateFootnoteResponseSchema.annotate({ description: 'The result of creating a footnote.' }),
  ),
  createHeader: Schema.optionalKey(
    CreateHeaderResponseSchema.annotate({ description: 'The result of creating a header.' }),
  ),
  createNamedRange: Schema.optionalKey(
    CreateNamedRangeResponseSchema.annotate({
      description: 'The result of creating a named range.',
    }),
  ),
  insertInlineImage: Schema.optionalKey(
    InsertInlineImageResponseSchema.annotate({
      description: 'The result of inserting an inline image.',
    }),
  ),
  insertInlineSheetsChart: Schema.optionalKey(
    InsertInlineSheetsChartResponseSchema.annotate({
      description: 'The result of inserting an inline Google Sheets chart.',
    }),
  ),
  replaceAllText: Schema.optionalKey(
    ReplaceAllTextResponseSchema.annotate({ description: 'The result of replacing text.' }),
  ),
})
  .annotate({ description: 'A single response from an update.' })
  .annotate({ identifier: 'Response' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const BatchUpdateDocumentResponseSchema = Schema.Struct({
  documentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the document to which the updates were applied to.',
    }),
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
  .annotate({ description: 'Response message from a BatchUpdateDocument request.' })
  .annotate({ identifier: 'BatchUpdateDocumentResponse' })

export type BatchUpdateDocumentResponse = Schema.Schema.Type<
  typeof BatchUpdateDocumentResponseSchema
>

export const BulletSchema = Schema.Struct({
  listId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the list this paragraph belongs to.' }),
  ),
  nestingLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The nesting level of this paragraph in the list.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description: 'The paragraph-specific text style applied to this bullet.',
    }),
  ),
})
  .annotate({ description: 'Describes the bullet of a paragraph.' })
  .annotate({ identifier: 'Bullet' })

export type Bullet = Schema.Schema.Type<typeof BulletSchema>

export const ColumnBreakSchema = Schema.Struct({
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. A ColumnBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description: 'The suggested text style changes to this ColumnBreak, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description:
        'The text style of this ColumnBreak. Similar to text content, like text runs and footnote references, the text style of a column break can affect content layout as well as the styling of text inserted next to it.',
    }),
  ),
})
  .annotate({
    description:
      'A ParagraphElement representing a column break. A column break makes the subsequent text start at the top of the next column.',
  })
  .annotate({ identifier: 'ColumnBreak' })

export type ColumnBreak = Schema.Schema.Type<typeof ColumnBreakSchema>

export const EquationSchema = Schema.Struct({
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. An Equation may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
})
  .annotate({ description: 'A ParagraphElement representing an equation.' })
  .annotate({ identifier: 'Equation' })

export type Equation = Schema.Schema.Type<typeof EquationSchema>

export const FootnoteReferenceSchema = Schema.Struct({
  footnoteId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the footnote that contains the content of this footnote reference.',
    }),
  ),
  footnoteNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rendered number of this footnote.' }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. A FootnoteReference may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description:
        'The suggested text style changes to this FootnoteReference, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The text style of this FootnoteReference.' }),
  ),
})
  .annotate({
    description:
      'A ParagraphElement representing a footnote reference. A footnote reference is the inline content rendered with a number and is used to identify the footnote.',
  })
  .annotate({ identifier: 'FootnoteReference' })

export type FootnoteReference = Schema.Schema.Type<typeof FootnoteReferenceSchema>

export const HorizontalRuleSchema = Schema.Struct({
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested insertion IDs. A HorizontalRule may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description:
        'The suggested text style changes to this HorizontalRule, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description:
        'The text style of this HorizontalRule. Similar to text content, like text runs and footnote references, the text style of a horizontal rule can affect content layout as well as the styling of text inserted next to it.',
    }),
  ),
})
  .annotate({ description: 'A ParagraphElement representing a horizontal line.' })
  .annotate({ identifier: 'HorizontalRule' })

export type HorizontalRule = Schema.Schema.Type<typeof HorizontalRuleSchema>

export const InlineObjectElementSchema = Schema.Struct({
  inlineObjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the InlineObject this element contains.' }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. An InlineObjectElement may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description: 'The suggested text style changes to this InlineObject, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description:
        'The text style of this InlineObjectElement. Similar to text content, like text runs and footnote references, the text style of an inline object element can affect content layout as well as the styling of text inserted next to it.',
    }),
  ),
})
  .annotate({ description: 'A ParagraphElement that contains an InlineObject.' })
  .annotate({ identifier: 'InlineObjectElement' })

export type InlineObjectElement = Schema.Schema.Type<typeof InlineObjectElementSchema>

export const PageBreakSchema = Schema.Struct({
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. A PageBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description: 'The suggested text style changes to this PageBreak, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description:
        'The text style of this PageBreak. Similar to text content, like text runs and footnote references, the text style of a page break can affect content layout as well as the styling of text inserted next to it.',
    }),
  ),
})
  .annotate({
    description:
      'A ParagraphElement representing a page break. A page break makes the subsequent text start at the top of the next page.',
  })
  .annotate({ identifier: 'PageBreak' })

export type PageBreak = Schema.Schema.Type<typeof PageBreakSchema>

export const PersonPropertiesSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The email address linked to this Person. This field is always present.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The name of the person if it's displayed in the link text instead of the person's email address.",
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Properties specific to a linked Person.' })
  .annotate({ identifier: 'PersonProperties' })

export type PersonProperties = Schema.Schema.Type<typeof PersonPropertiesSchema>

export const PersonSchema = Schema.Struct({
  personId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of this link.',
      readOnly: true,
    }),
  ),
  personProperties: Schema.optionalKey(
    PersonPropertiesSchema.annotate({
      description: 'Output only. The properties of this Person. This field is always present.',
      readOnly: true,
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "IDs for suggestions that remove this person link from the document. A Person might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "IDs for suggestions that insert this person link into the document. A Person might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description: 'The suggested text style changes to this Person, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The text style of this Person.' }),
  ),
})
  .annotate({
    description:
      "A person or email address mentioned in a document. These mentions behave as a single, immutable element containing the person's name or email address.",
  })
  .annotate({ identifier: 'Person' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const RichLinkPropertiesSchema = Schema.Struct({
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The [MIME type](https://developers.google.com/drive/api/v3/mime-types) of the RichLink, if there's one (for example, when it's a file in Drive).",
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The title of the RichLink as displayed in the link. This title matches the title of the linked resource at the time of the insertion or last update of the link. This field is always present.',
      readOnly: true,
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The URI to the RichLink. This is always present.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Properties specific to a RichLink.' })
  .annotate({ identifier: 'RichLinkProperties' })

export type RichLinkProperties = Schema.Schema.Type<typeof RichLinkPropertiesSchema>

export const RichLinkSchema = Schema.Struct({
  richLinkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of this link.', readOnly: true }),
  ),
  richLinkProperties: Schema.optionalKey(
    RichLinkPropertiesSchema.annotate({
      description: 'Output only. The properties of this RichLink. This field is always present.',
      readOnly: true,
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "IDs for suggestions that remove this link from the document. A RichLink might have multiple deletion IDs if, for example, multiple users suggest deleting it. If empty, then this person link isn't suggested for deletion.",
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "IDs for suggestions that insert this link into the document. A RichLink might have multiple insertion IDs if it's a nested suggested change (a suggestion within a suggestion made by a different user, for example). If empty, then this person link isn't a suggested insertion.",
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description: 'The suggested text style changes to this RichLink, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The text style of this RichLink.' }),
  ),
})
  .annotate({
    description:
      'A link to a Google resource (such as a file in Drive, a YouTube video, or a Calendar event).',
  })
  .annotate({ identifier: 'RichLink' })

export type RichLink = Schema.Schema.Type<typeof RichLinkSchema>

export const TextRunSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text of this run. Any non-text elements in the run are replaced with the Unicode character U+E907.',
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. A TextRun may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  suggestedTextStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTextStyleSchema).annotate({
      description: 'The suggested text style changes to this run, keyed by suggestion ID.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The text style of this run.' }),
  ),
})
  .annotate({
    description: 'A ParagraphElement that represents a run of text that all has the same styling.',
  })
  .annotate({ identifier: 'TextRun' })

export type TextRun = Schema.Schema.Type<typeof TextRunSchema>

export const ParagraphElementSchema = Schema.Struct({
  autoText: Schema.optionalKey(
    AutoTextSchema.annotate({ description: 'An auto text paragraph element.' }),
  ),
  columnBreak: Schema.optionalKey(
    ColumnBreakSchema.annotate({ description: 'A column break paragraph element.' }),
  ),
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-base end index of this paragraph element, exclusive, in UTF-16 code units.',
    }),
  ),
  equation: Schema.optionalKey(
    EquationSchema.annotate({ description: 'An equation paragraph element.' }),
  ),
  footnoteReference: Schema.optionalKey(
    FootnoteReferenceSchema.annotate({ description: 'A footnote reference paragraph element.' }),
  ),
  horizontalRule: Schema.optionalKey(
    HorizontalRuleSchema.annotate({ description: 'A horizontal rule paragraph element.' }),
  ),
  inlineObjectElement: Schema.optionalKey(
    InlineObjectElementSchema.annotate({ description: 'An inline object paragraph element.' }),
  ),
  pageBreak: Schema.optionalKey(
    PageBreakSchema.annotate({ description: 'A page break paragraph element.' }),
  ),
  person: Schema.optionalKey(
    PersonSchema.annotate({
      description: 'A paragraph element that links to a person or email address.',
    }),
  ),
  richLink: Schema.optionalKey(
    RichLinkSchema.annotate({
      description:
        'A paragraph element that links to a Google resource (such as a file in Google Drive, a YouTube video, or a Calendar event.)',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based start index of this paragraph element, in UTF-16 code units.',
    }),
  ),
  textRun: Schema.optionalKey(
    TextRunSchema.annotate({ description: 'A text run paragraph element.' }),
  ),
})
  .annotate({ description: 'A ParagraphElement describes content within a Paragraph.' })
  .annotate({ identifier: 'ParagraphElement' })

export type ParagraphElement = Schema.Schema.Type<typeof ParagraphElementSchema>

export const BulletSuggestionStateSchema = Schema.Struct({
  listIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to the list_id.',
    }),
  ),
  nestingLevelSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to the nesting_level.',
    }),
  ),
  textStyleSuggestionState: Schema.optionalKey(
    TextStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in text style have been changed in this suggestion.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base Bullet have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'BulletSuggestionState' })

export type BulletSuggestionState = Schema.Schema.Type<typeof BulletSuggestionStateSchema>

export const SuggestedBulletSchema = Schema.Struct({
  bullet: Schema.optionalKey(
    BulletSchema.annotate({
      description:
        'A Bullet that only includes the changes made in this suggestion. This can be used along with the bullet_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  bulletSuggestionState: Schema.optionalKey(
    BulletSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base Bullet have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to a Bullet.' })
  .annotate({ identifier: 'SuggestedBullet' })

export type SuggestedBullet = Schema.Schema.Type<typeof SuggestedBulletSchema>

export const ShadingSuggestionStateSchema = Schema.Struct({
  backgroundColorSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to the Shading.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base Shading have been changed in this suggested change. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'ShadingSuggestionState' })

export type ShadingSuggestionState = Schema.Schema.Type<typeof ShadingSuggestionStateSchema>

export const ParagraphStyleSuggestionStateSchema = Schema.Struct({
  alignmentSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to alignment.',
    }),
  ),
  avoidWidowAndOrphanSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to avoid_widow_and_orphan.',
    }),
  ),
  borderBetweenSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_between.',
    }),
  ),
  borderBottomSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_bottom.',
    }),
  ),
  borderLeftSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_left.',
    }),
  ),
  borderRightSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_right.',
    }),
  ),
  borderTopSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_top.',
    }),
  ),
  directionSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to direction.',
    }),
  ),
  headingIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to heading_id.',
    }),
  ),
  indentEndSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to indent_end.',
    }),
  ),
  indentFirstLineSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to indent_first_line.',
    }),
  ),
  indentStartSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to indent_start.',
    }),
  ),
  keepLinesTogetherSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to keep_lines_together.',
    }),
  ),
  keepWithNextSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to keep_with_next.',
    }),
  ),
  lineSpacingSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to line_spacing.',
    }),
  ),
  namedStyleTypeSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to named_style_type.',
    }),
  ),
  pageBreakBeforeSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to page_break_before.',
    }),
  ),
  shadingSuggestionState: Schema.optionalKey(
    ShadingSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in shading have been changed in this suggestion.',
    }),
  ),
  spaceAboveSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to space_above.',
    }),
  ),
  spaceBelowSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to space_below.',
    }),
  ),
  spacingModeSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to spacing_mode.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'ParagraphStyleSuggestionState' })

export type ParagraphStyleSuggestionState = Schema.Schema.Type<
  typeof ParagraphStyleSuggestionStateSchema
>

export const SuggestedParagraphStyleSchema = Schema.Struct({
  paragraphStyle: Schema.optionalKey(
    ParagraphStyleSchema.annotate({
      description:
        'A ParagraphStyle that only includes the changes made in this suggestion. This can be used along with the paragraph_style_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  paragraphStyleSuggestionState: Schema.optionalKey(
    ParagraphStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base ParagraphStyle have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to a ParagraphStyle.' })
  .annotate({ identifier: 'SuggestedParagraphStyle' })

export type SuggestedParagraphStyle = Schema.Schema.Type<typeof SuggestedParagraphStyleSchema>

export const ObjectReferencesSchema = Schema.Struct({
  objectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The object IDs.' }),
  ),
})
  .annotate({ description: 'A collection of object IDs.' })
  .annotate({ identifier: 'ObjectReferences' })

export type ObjectReferences = Schema.Schema.Type<typeof ObjectReferencesSchema>

export const ParagraphSchema = Schema.Struct({
  bullet: Schema.optionalKey(
    BulletSchema.annotate({
      description:
        'The bullet for this paragraph. If not present, the paragraph does not belong to a list.',
    }),
  ),
  elements: Schema.optionalKey(
    Schema.Array(ParagraphElementSchema).annotate({
      description: 'The content of the paragraph, broken down into its component parts.',
    }),
  ),
  paragraphStyle: Schema.optionalKey(
    ParagraphStyleSchema.annotate({ description: 'The style of this paragraph.' }),
  ),
  positionedObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the positioned objects tethered to this paragraph.',
    }),
  ),
  suggestedBulletChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedBulletSchema).annotate({
      description: "The suggested changes to this paragraph's bullet.",
    }),
  ),
  suggestedParagraphStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedParagraphStyleSchema).annotate({
      description:
        'The suggested paragraph style changes to this paragraph, keyed by suggestion ID.',
    }),
  ),
  suggestedPositionedObjectIds: Schema.optionalKey(
    Schema.Record(Schema.String, ObjectReferencesSchema).annotate({
      description:
        'The IDs of the positioned objects suggested to be attached to this paragraph, keyed by suggestion ID.',
    }),
  ),
})
  .annotate({
    description:
      "A StructuralElement representing a paragraph. A paragraph is a range of content that's terminated with a newline character.",
  })
  .annotate({ identifier: 'Paragraph' })

export type Paragraph = Schema.Schema.Type<typeof ParagraphSchema>

export const SectionBreakSchema = Schema.Struct({
  sectionStyle: Schema.optionalKey(
    SectionStyleSchema.annotate({
      description: 'The style of the section after this section break.',
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. A SectionBreak may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
})
  .annotate({
    description:
      'A StructuralElement representing a section break. A section is a range of content that has the same SectionStyle. A section break represents the start of a new section, and the section style applies to the section after the section break. The document body always begins with a section break.',
  })
  .annotate({ identifier: 'SectionBreak' })

export type SectionBreak = Schema.Schema.Type<typeof SectionBreakSchema>

export const TableRowStyleSuggestionStateSchema = Schema.Struct({
  minRowHeightSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to min_row_height.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'TableRowStyleSuggestionState' })

export type TableRowStyleSuggestionState = Schema.Schema.Type<
  typeof TableRowStyleSuggestionStateSchema
>

export const SuggestedTableRowStyleSchema = Schema.Struct({
  tableRowStyle: Schema.optionalKey(
    TableRowStyleSchema.annotate({
      description:
        'A TableRowStyle that only includes the changes made in this suggestion. This can be used along with the table_row_style_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  tableRowStyleSuggestionState: Schema.optionalKey(
    TableRowStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base TableRowStyle have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to a TableRowStyle.' })
  .annotate({ identifier: 'SuggestedTableRowStyle' })

export type SuggestedTableRowStyle = Schema.Schema.Type<typeof SuggestedTableRowStyleSchema>

export const TableCellStyleSuggestionStateSchema = Schema.Struct({
  backgroundColorSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to background_color.',
    }),
  ),
  borderBottomSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_bottom.',
    }),
  ),
  borderLeftSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_left.',
    }),
  ),
  borderRightSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_right.',
    }),
  ),
  borderTopSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to border_top.',
    }),
  ),
  columnSpanSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to column_span.',
    }),
  ),
  contentAlignmentSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to content_alignment.',
    }),
  ),
  paddingBottomSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to padding_bottom.',
    }),
  ),
  paddingLeftSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to padding_left.',
    }),
  ),
  paddingRightSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to padding_right.',
    }),
  ),
  paddingTopSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to padding_top.',
    }),
  ),
  rowSpanSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to row_span.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'TableCellStyleSuggestionState' })

export type TableCellStyleSuggestionState = Schema.Schema.Type<
  typeof TableCellStyleSuggestionStateSchema
>

export const SuggestedTableCellStyleSchema = Schema.Struct({
  tableCellStyle: Schema.optionalKey(
    TableCellStyleSchema.annotate({
      description:
        'A TableCellStyle that only includes the changes made in this suggestion. This can be used along with the table_cell_style_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  tableCellStyleSuggestionState: Schema.optionalKey(
    TableCellStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base TableCellStyle have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to a TableCellStyle.' })
  .annotate({ identifier: 'SuggestedTableCellStyle' })

export type SuggestedTableCellStyle = Schema.Schema.Type<typeof SuggestedTableCellStyleSchema>

export const TableStyleSchema = Schema.Struct({
  tableColumnProperties: Schema.optionalKey(
    Schema.Array(TableColumnPropertiesSchema).annotate({
      description:
        "The properties of each column. Note that in Docs, tables contain rows and rows contain cells, similar to HTML. So the properties for a row can be found on the row's table_row_style.",
    }),
  ),
})
  .annotate({ description: 'Styles that apply to a table.' })
  .annotate({ identifier: 'TableStyle' })

export type TableStyle = Schema.Schema.Type<typeof TableStyleSchema>

type StructuralElementType = {
  endIndex?: number
  paragraph?: Schema.Schema.Type<typeof ParagraphSchema>
  sectionBreak?: Schema.Schema.Type<typeof SectionBreakSchema>
  startIndex?: number
  table?: Schema.Schema.Type<typeof TableSchema>
  tableOfContents?: Schema.Schema.Type<typeof TableOfContentsSchema>
}

export const StructuralElementSchema: Schema.Codec<StructuralElementType, unknown> = Schema.Struct({
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The zero-based end index of this structural element, exclusive, in UTF-16 code units.',
    }),
  ),
  paragraph: Schema.optionalKey(
    ParagraphSchema.annotate({ description: 'A paragraph type of structural element.' }),
  ),
  sectionBreak: Schema.optionalKey(
    SectionBreakSchema.annotate({ description: 'A section break type of structural element.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based start index of this structural element, in UTF-16 code units.',
    }),
  ),
  table: Schema.optionalKey(
    Schema.suspend(() => TableSchema).annotate({
      description: 'A table type of structural element.',
    }),
  ),
  tableOfContents: Schema.optionalKey(
    Schema.suspend(() => TableOfContentsSchema).annotate({
      description: 'A table of contents type of structural element.',
    }),
  ),
})
  .annotate({
    description: 'A StructuralElement describes content that provides structure to the document.',
  })
  .annotate({ identifier: 'StructuralElement' })

export type StructuralElement = Schema.Schema.Type<typeof StructuralElementSchema>

type TableType = {
  columns?: number
  rows?: number
  suggestedDeletionIds?: readonly string[]
  suggestedInsertionIds?: readonly string[]
  tableRows?: readonly Schema.Schema.Type<typeof TableRowSchema>[]
  tableStyle?: Schema.Schema.Type<typeof TableStyleSchema>
}

export const TableSchema: Schema.Codec<TableType, unknown> = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of columns in the table. It's possible for a table to be non-rectangular, so some rows may have a different number of cells.",
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of rows in the table.' }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. A Table may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  tableRows: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => TableRowSchema)).annotate({
      description: 'The contents and style of each row.',
    }),
  ),
  tableStyle: Schema.optionalKey(
    TableStyleSchema.annotate({ description: 'The style of the table.' }),
  ),
})
  .annotate({ description: 'A StructuralElement representing a table.' })
  .annotate({ identifier: 'Table' })

export type Table = Schema.Schema.Type<typeof TableSchema>

type TableRowType = {
  endIndex?: number
  startIndex?: number
  suggestedDeletionIds?: readonly string[]
  suggestedInsertionIds?: readonly string[]
  suggestedTableRowStyleChanges?: {
    [key: string]: Schema.Schema.Type<typeof SuggestedTableRowStyleSchema>
  }
  tableCells?: readonly Schema.Schema.Type<typeof TableCellSchema>[]
  tableRowStyle?: Schema.Schema.Type<typeof TableRowStyleSchema>
}

export const TableRowSchema: Schema.Codec<TableRowType, unknown> = Schema.Struct({
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based end index of this row, exclusive, in UTF-16 code units.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based start index of this row, in UTF-16 code units.',
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. A TableRow may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  suggestedTableRowStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTableRowStyleSchema).annotate({
      description: 'The suggested style changes to this row, keyed by suggestion ID.',
    }),
  ),
  tableCells: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => TableCellSchema)).annotate({
      description:
        "The contents and style of each cell in this row. It's possible for a table to be non-rectangular, so some rows may have a different number of cells than other rows in the same table.",
    }),
  ),
  tableRowStyle: Schema.optionalKey(
    TableRowStyleSchema.annotate({ description: 'The style of the table row.' }),
  ),
})
  .annotate({ description: 'The contents and style of a row in a Table.' })
  .annotate({ identifier: 'TableRow' })

export type TableRow = Schema.Schema.Type<typeof TableRowSchema>

type TableCellType = {
  content?: readonly Schema.Schema.Type<typeof StructuralElementSchema>[]
  endIndex?: number
  startIndex?: number
  suggestedDeletionIds?: readonly string[]
  suggestedInsertionIds?: readonly string[]
  suggestedTableCellStyleChanges?: {
    [key: string]: Schema.Schema.Type<typeof SuggestedTableCellStyleSchema>
  }
  tableCellStyle?: Schema.Schema.Type<typeof TableCellStyleSchema>
}

export const TableCellSchema: Schema.Codec<TableCellType, unknown> = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => StructuralElementSchema)).annotate({
      description: 'The content of the cell.',
    }),
  ),
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based end index of this cell, exclusive, in UTF-16 code units.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The zero-based start index of this cell, in UTF-16 code units.',
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The suggested insertion IDs. A TableCell may have multiple insertion IDs if it's a nested suggested change. If empty, then this is not a suggested insertion.",
    }),
  ),
  suggestedTableCellStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedTableCellStyleSchema).annotate({
      description: 'The suggested changes to the table cell style, keyed by suggestion ID.',
    }),
  ),
  tableCellStyle: Schema.optionalKey(
    TableCellStyleSchema.annotate({ description: 'The style of the cell.' }),
  ),
})
  .annotate({ description: 'The contents and style of a cell in a Table.' })
  .annotate({ identifier: 'TableCell' })

export type TableCell = Schema.Schema.Type<typeof TableCellSchema>

type TableOfContentsType = {
  content?: readonly Schema.Schema.Type<typeof StructuralElementSchema>[]
  suggestedDeletionIds?: readonly string[]
  suggestedInsertionIds?: readonly string[]
}

export const TableOfContentsSchema: Schema.Codec<TableOfContentsType, unknown> = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => StructuralElementSchema)).annotate({
      description: 'The content of the table of contents.',
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested insertion IDs. A TableOfContents may have multiple insertion IDs if it is a nested suggested change. If empty, then this is not a suggested insertion.',
    }),
  ),
})
  .annotate({ description: 'A StructuralElement representing a table of contents.' })
  .annotate({ identifier: 'TableOfContents' })

export type TableOfContents = Schema.Schema.Type<typeof TableOfContentsSchema>

export const BodySchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(StructuralElementSchema).annotate({
      description: "The contents of the body. The indexes for the body's content begin at zero.",
    }),
  ),
})
  .annotate({
    description:
      'The document body. The body typically contains the full document contents except for headers, footers, and footnotes.',
  })
  .annotate({ identifier: 'Body' })

export type Body = Schema.Schema.Type<typeof BodySchema>

export const CropPropertiesSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The clockwise rotation angle of the crop rectangle around its center, in radians. Rotation is applied after the offsets.',
    }),
  ),
  offsetBottom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The offset specifies how far inwards the bottom edge of the crop rectangle is from the bottom edge of the original content as a fraction of the original content's height.",
    }),
  ),
  offsetLeft: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The offset specifies how far inwards the left edge of the crop rectangle is from the left edge of the original content as a fraction of the original content's width.",
    }),
  ),
  offsetRight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The offset specifies how far inwards the right edge of the crop rectangle is from the right edge of the original content as a fraction of the original content's width.",
    }),
  ),
  offsetTop: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The offset specifies how far inwards the top edge of the crop rectangle is from the top edge of the original content as a fraction of the original content's height.",
    }),
  ),
})
  .annotate({
    description:
      "The crop properties of an image. The crop rectangle is represented using fractional offsets from the original content's 4 edges. - If the offset is in the interval (0, 1), the corresponding edge of crop rectangle is positioned inside of the image's original bounding rectangle. - If the offset is negative or greater than 1, the corresponding edge of crop rectangle is positioned outside of the image's original bounding rectangle. - If all offsets and rotation angle are 0, the image is not cropped.",
  })
  .annotate({ identifier: 'CropProperties' })

export type CropProperties = Schema.Schema.Type<typeof CropPropertiesSchema>

export const CropPropertiesSuggestionStateSchema = Schema.Struct({
  angleSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there was a suggested change to angle.' }),
  ),
  offsetBottomSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to offset_bottom.',
    }),
  ),
  offsetLeftSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to offset_left.',
    }),
  ),
  offsetRightSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to offset_right.',
    }),
  ),
  offsetTopSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to offset_top.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base CropProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'CropPropertiesSuggestionState' })

export type CropPropertiesSuggestionState = Schema.Schema.Type<
  typeof CropPropertiesSuggestionStateSchema
>

export const FooterSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(StructuralElementSchema).annotate({
      description: "The contents of the footer. The indexes for a footer's content begin at zero.",
    }),
  ),
  footerId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the footer.' })),
})
  .annotate({ description: 'A document footer.' })
  .annotate({ identifier: 'Footer' })

export type Footer = Schema.Schema.Type<typeof FooterSchema>

export const FootnoteSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(StructuralElementSchema).annotate({
      description:
        "The contents of the footnote. The indexes for a footnote's content begin at zero.",
    }),
  ),
  footnoteId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the footnote.' }),
  ),
})
  .annotate({ description: 'A document footnote.' })
  .annotate({ identifier: 'Footnote' })

export type Footnote = Schema.Schema.Type<typeof FootnoteSchema>

export const HeaderSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(StructuralElementSchema).annotate({
      description: "The contents of the header. The indexes for a header's content begin at zero.",
    }),
  ),
  headerId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the header.' })),
})
  .annotate({ description: 'A document header.' })
  .annotate({ identifier: 'Header' })

export type Header = Schema.Schema.Type<typeof HeaderSchema>

export const EmbeddedDrawingPropertiesSchema = Schema.Struct({})
  .annotate({
    description:
      "The properties of an embedded drawing and used to differentiate the object type. An embedded drawing is one that's created and edited within a document. Note that extensive details are not supported.",
  })
  .annotate({ identifier: 'EmbeddedDrawingProperties' })

export type EmbeddedDrawingProperties = Schema.Schema.Type<typeof EmbeddedDrawingPropertiesSchema>

export const EmbeddedObjectBorderSchema = Schema.Struct({
  color: Schema.optionalKey(
    OptionalColorSchema.annotate({ description: 'The color of the border.' }),
  ),
  dashStyle: Schema.optionalKey(
    Schema.Literals(['DASH_STYLE_UNSPECIFIED', 'SOLID', 'DOT', 'DASH']).annotate({
      description: 'The dash style of the border.',
    }),
  ),
  propertyState: Schema.optionalKey(
    Schema.Literals(['RENDERED', 'NOT_RENDERED']).annotate({
      description: 'The property state of the border property.',
    }),
  ),
  width: Schema.optionalKey(DimensionSchema.annotate({ description: 'The width of the border.' })),
})
  .annotate({ description: 'A border around an EmbeddedObject.' })
  .annotate({ identifier: 'EmbeddedObjectBorder' })

export type EmbeddedObjectBorder = Schema.Schema.Type<typeof EmbeddedObjectBorderSchema>

export const ImagePropertiesSchema = Schema.Struct({
  angle: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The clockwise rotation angle of the image, in radians.' }),
  ),
  brightness: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The brightness effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
    }),
  ),
  contentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A URI to the image with a default lifetime of 30 minutes. This URI is tagged with the account of the requester. Anyone with the URI effectively accesses the image as the original requester. Access to the image may be lost if the document's sharing settings change.",
    }),
  ),
  contrast: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The contrast effect of the image. The value should be in the interval [-1.0, 1.0], where 0 means no effect.',
    }),
  ),
  cropProperties: Schema.optionalKey(
    CropPropertiesSchema.annotate({ description: 'The crop properties of the image.' }),
  ),
  sourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source URI is the URI used to insert the image. The source URI can be empty.',
    }),
  ),
  transparency: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The transparency effect of the image. The value should be in the interval [0.0, 1.0], where 0 means no effect and 1 means transparent.',
    }),
  ),
})
  .annotate({ description: 'The properties of an image.' })
  .annotate({ identifier: 'ImageProperties' })

export type ImageProperties = Schema.Schema.Type<typeof ImagePropertiesSchema>

export const SheetsChartReferenceSchema = Schema.Struct({
  chartId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "The ID of the specific chart in the Google Sheets spreadsheet that's embedded.",
    }),
  ),
  spreadsheetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Google Sheets spreadsheet that contains the source chart.',
    }),
  ),
})
  .annotate({ description: 'A reference to a linked chart embedded from Google Sheets.' })
  .annotate({ identifier: 'SheetsChartReference' })

export type SheetsChartReference = Schema.Schema.Type<typeof SheetsChartReferenceSchema>

export const LinkedContentReferenceSchema = Schema.Struct({
  sheetsChartReference: Schema.optionalKey(
    SheetsChartReferenceSchema.annotate({ description: 'A reference to the linked chart.' }),
  ),
})
  .annotate({ description: 'A reference to the external linked source content.' })
  .annotate({ identifier: 'LinkedContentReference' })

export type LinkedContentReference = Schema.Schema.Type<typeof LinkedContentReferenceSchema>

export const EmbeddedObjectSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the embedded object. The `title` and `description` are both combined to display alt text.',
    }),
  ),
  embeddedDrawingProperties: Schema.optionalKey(
    EmbeddedDrawingPropertiesSchema.annotate({
      description: 'The properties of an embedded drawing.',
    }),
  ),
  embeddedObjectBorder: Schema.optionalKey(
    EmbeddedObjectBorderSchema.annotate({ description: 'The border of the embedded object.' }),
  ),
  imageProperties: Schema.optionalKey(
    ImagePropertiesSchema.annotate({ description: 'The properties of an image.' }),
  ),
  linkedContentReference: Schema.optionalKey(
    LinkedContentReferenceSchema.annotate({
      description:
        'A reference to the external linked source content. For example, it contains a reference to the source Google Sheets chart when the embedded object is a linked chart. If unset, then the embedded object is not linked.',
    }),
  ),
  marginBottom: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The bottom margin of the embedded object.' }),
  ),
  marginLeft: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The left margin of the embedded object.' }),
  ),
  marginRight: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The right margin of the embedded object.' }),
  ),
  marginTop: Schema.optionalKey(
    DimensionSchema.annotate({ description: 'The top margin of the embedded object.' }),
  ),
  size: Schema.optionalKey(
    SizeSchema.annotate({ description: 'The visible size of the image after cropping.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the embedded object. The `title` and `description` are both combined to display alt text.',
    }),
  ),
})
  .annotate({ description: 'An embedded object in the document.' })
  .annotate({ identifier: 'EmbeddedObject' })

export type EmbeddedObject = Schema.Schema.Type<typeof EmbeddedObjectSchema>

export const InlineObjectPropertiesSchema = Schema.Struct({
  embeddedObject: Schema.optionalKey(
    EmbeddedObjectSchema.annotate({ description: 'The embedded object of this inline object.' }),
  ),
})
  .annotate({ description: 'Properties of an InlineObject.' })
  .annotate({ identifier: 'InlineObjectProperties' })

export type InlineObjectProperties = Schema.Schema.Type<typeof InlineObjectPropertiesSchema>

export const EmbeddedDrawingPropertiesSuggestionStateSchema = Schema.Struct({})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base EmbeddedDrawingProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'EmbeddedDrawingPropertiesSuggestionState' })

export type EmbeddedDrawingPropertiesSuggestionState = Schema.Schema.Type<
  typeof EmbeddedDrawingPropertiesSuggestionStateSchema
>

export const EmbeddedObjectBorderSuggestionStateSchema = Schema.Struct({
  colorSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there was a suggested change to color.' }),
  ),
  dashStyleSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to dash_style.',
    }),
  ),
  propertyStateSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to property_state.',
    }),
  ),
  widthSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there was a suggested change to width.' }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base EmbeddedObjectBorder have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'EmbeddedObjectBorderSuggestionState' })

export type EmbeddedObjectBorderSuggestionState = Schema.Schema.Type<
  typeof EmbeddedObjectBorderSuggestionStateSchema
>

export const ImagePropertiesSuggestionStateSchema = Schema.Struct({
  angleSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there was a suggested change to angle.' }),
  ),
  brightnessSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to brightness.',
    }),
  ),
  contentUriSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to content_uri.',
    }),
  ),
  contrastSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to contrast.',
    }),
  ),
  cropPropertiesSuggestionState: Schema.optionalKey(
    CropPropertiesSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in crop_properties have been changed in this suggestion.',
    }),
  ),
  sourceUriSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to source_uri.',
    }),
  ),
  transparencySuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to transparency.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base ImageProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'ImagePropertiesSuggestionState' })

export type ImagePropertiesSuggestionState = Schema.Schema.Type<
  typeof ImagePropertiesSuggestionStateSchema
>

export const SheetsChartReferenceSuggestionStateSchema = Schema.Struct({
  chartIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to chart_id.',
    }),
  ),
  spreadsheetIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to spreadsheet_id.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base SheetsChartReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'SheetsChartReferenceSuggestionState' })

export type SheetsChartReferenceSuggestionState = Schema.Schema.Type<
  typeof SheetsChartReferenceSuggestionStateSchema
>

export const LinkedContentReferenceSuggestionStateSchema = Schema.Struct({
  sheetsChartReferenceSuggestionState: Schema.optionalKey(
    SheetsChartReferenceSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in sheets_chart_reference have been changed in this suggestion.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base LinkedContentReference have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'LinkedContentReferenceSuggestionState' })

export type LinkedContentReferenceSuggestionState = Schema.Schema.Type<
  typeof LinkedContentReferenceSuggestionStateSchema
>

export const SizeSuggestionStateSchema = Schema.Struct({
  heightSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to height.',
    }),
  ),
  widthSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there was a suggested change to width.' }),
  ),
})
  .annotate({
    description:
      'A mask that indicates which of the fields on the base Size have been changed in this suggestion. For any field set to true, the Size has a new suggested value.',
  })
  .annotate({ identifier: 'SizeSuggestionState' })

export type SizeSuggestionState = Schema.Schema.Type<typeof SizeSuggestionStateSchema>

export const EmbeddedObjectSuggestionStateSchema = Schema.Struct({
  descriptionSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to description.',
    }),
  ),
  embeddedDrawingPropertiesSuggestionState: Schema.optionalKey(
    EmbeddedDrawingPropertiesSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in embedded_drawing_properties have been changed in this suggestion.',
    }),
  ),
  embeddedObjectBorderSuggestionState: Schema.optionalKey(
    EmbeddedObjectBorderSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in embedded_object_border have been changed in this suggestion.',
    }),
  ),
  imagePropertiesSuggestionState: Schema.optionalKey(
    ImagePropertiesSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in image_properties have been changed in this suggestion.',
    }),
  ),
  linkedContentReferenceSuggestionState: Schema.optionalKey(
    LinkedContentReferenceSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in linked_content_reference have been changed in this suggestion.',
    }),
  ),
  marginBottomSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_bottom.',
    }),
  ),
  marginLeftSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_left.',
    }),
  ),
  marginRightSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_right.',
    }),
  ),
  marginTopSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_top.',
    }),
  ),
  sizeSuggestionState: Schema.optionalKey(
    SizeSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in size have been changed in this suggestion.',
    }),
  ),
  titleSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there was a suggested change to title.' }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base EmbeddedObject have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'EmbeddedObjectSuggestionState' })

export type EmbeddedObjectSuggestionState = Schema.Schema.Type<
  typeof EmbeddedObjectSuggestionStateSchema
>

export const InlineObjectPropertiesSuggestionStateSchema = Schema.Struct({
  embeddedObjectSuggestionState: Schema.optionalKey(
    EmbeddedObjectSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in embedded_object have been changed in this suggestion.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'InlineObjectPropertiesSuggestionState' })

export type InlineObjectPropertiesSuggestionState = Schema.Schema.Type<
  typeof InlineObjectPropertiesSuggestionStateSchema
>

export const SuggestedInlineObjectPropertiesSchema = Schema.Struct({
  inlineObjectProperties: Schema.optionalKey(
    InlineObjectPropertiesSchema.annotate({
      description:
        'An InlineObjectProperties that only includes the changes made in this suggestion. This can be used along with the inline_object_properties_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  inlineObjectPropertiesSuggestionState: Schema.optionalKey(
    InlineObjectPropertiesSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base InlineObjectProperties have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to InlineObjectProperties.' })
  .annotate({ identifier: 'SuggestedInlineObjectProperties' })

export type SuggestedInlineObjectProperties = Schema.Schema.Type<
  typeof SuggestedInlineObjectPropertiesSchema
>

export const InlineObjectSchema = Schema.Struct({
  inlineObjectProperties: Schema.optionalKey(
    InlineObjectPropertiesSchema.annotate({ description: 'The properties of this inline object.' }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of this inline object. Can be used to update an object’s properties.',
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInlineObjectPropertiesChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedInlineObjectPropertiesSchema).annotate({
      description: 'The suggested changes to the inline object properties, keyed by suggestion ID.',
    }),
  ),
  suggestedInsertionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The suggested insertion ID. If empty, then this is not a suggested insertion.',
    }),
  ),
})
  .annotate({
    description:
      'An object that appears inline with text. An InlineObject contains an EmbeddedObject such as an image.',
  })
  .annotate({ identifier: 'InlineObject' })

export type InlineObject = Schema.Schema.Type<typeof InlineObjectSchema>

export const NestingLevelSchema = Schema.Struct({
  bulletAlignment: Schema.optionalKey(
    Schema.Literals(['BULLET_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']).annotate({
      description:
        'The alignment of the bullet within the space allotted for rendering the bullet.',
    }),
  ),
  glyphFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The format string used by bullets at this level of nesting. The glyph format contains one or more placeholders, and these placeholders are replaced with the appropriate values depending on the glyph_type or glyph_symbol. The placeholders follow the pattern `%[nesting_level]`. Furthermore, placeholders can have prefixes and suffixes. Thus, the glyph format follows the pattern `%[nesting_level]`. Note that the prefix and suffix are optional and can be arbitrary strings. For example, the glyph format `%0.` indicates that the rendered glyph will replace the placeholder with the corresponding glyph for nesting level 0 followed by a period as the suffix. So a list with a glyph type of UPPER_ALPHA and glyph format `%0.` at nesting level 0 will result in a list with rendered glyphs `A.` `B.` `C.` The glyph format can contain placeholders for the current nesting level as well as placeholders for parent nesting levels. For example, a list can have a glyph format of `%0.` at nesting level 0 and a glyph format of `%0.%1.` at nesting level 1. Assuming both nesting levels have DECIMAL glyph types, this would result in a list with rendered glyphs `1.` `2.` ` 2.1.` ` 2.2.` `3.` For nesting levels that are ordered, the string that replaces a placeholder in the glyph format for a particular paragraph depends on the paragraph's order within the list.",
    }),
  ),
  glyphSymbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom glyph symbol used by bullets when paragraphs at this level of nesting are unordered. The glyph symbol replaces placeholders within the glyph_format. For example, if the glyph_symbol is the solid circle corresponding to Unicode U+25cf code point and the glyph_format is `%0`, the rendered glyph would be the solid circle.',
    }),
  ),
  glyphType: Schema.optionalKey(
    Schema.Literals([
      'GLYPH_TYPE_UNSPECIFIED',
      'NONE',
      'DECIMAL',
      'ZERO_DECIMAL',
      'UPPER_ALPHA',
      'ALPHA',
      'UPPER_ROMAN',
      'ROMAN',
    ]).annotate({
      description:
        "The type of glyph used by bullets when paragraphs at this level of nesting are ordered. The glyph type determines the type of glyph used to replace placeholders within the glyph_format when paragraphs at this level of nesting are ordered. For example, if the nesting level is 0, the glyph_format is `%0.` and the glyph type is DECIMAL, then the rendered glyph would replace the placeholder `%0` in the glyph format with a number corresponding to list item's order within the list.",
    }),
  ),
  indentFirstLine: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        'The amount of indentation for the first line of paragraphs at this level of nesting.',
    }),
  ),
  indentStart: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        "The amount of indentation for paragraphs at this level of nesting. Applied to the side that corresponds to the start of the text, based on the paragraph's content direction.",
    }),
  ),
  startNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of the first list item at this nesting level. A value of 0 is treated as a value of 1 for lettered lists and Roman numeral lists. For values of both 0 and 1, lettered and Roman numeral lists will begin at `a` and `i` respectively. This value is ignored for nesting levels with unordered glyphs.',
    }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({
      description: 'The text style of bullets at this level of nesting.',
    }),
  ),
})
  .annotate({
    description:
      'Contains properties describing the look and feel of a list bullet at a given level of nesting.',
  })
  .annotate({ identifier: 'NestingLevel' })

export type NestingLevel = Schema.Schema.Type<typeof NestingLevelSchema>

export const ListPropertiesSchema = Schema.Struct({
  nestingLevels: Schema.optionalKey(
    Schema.Array(NestingLevelSchema).annotate({
      description:
        'Describes the properties of the bullets at the associated level. A list has at most 9 levels of nesting with nesting level 0 corresponding to the top-most level and nesting level 8 corresponding to the most nested level. The nesting levels are returned in ascending order with the least nested returned first.',
    }),
  ),
})
  .annotate({
    description:
      'The properties of a list that describe the look and feel of bullets belonging to paragraphs associated with a list.',
  })
  .annotate({ identifier: 'ListProperties' })

export type ListProperties = Schema.Schema.Type<typeof ListPropertiesSchema>

export const NestingLevelSuggestionStateSchema = Schema.Struct({
  bulletAlignmentSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to bullet_alignment.',
    }),
  ),
  glyphFormatSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to glyph_format.',
    }),
  ),
  glyphSymbolSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to glyph_symbol.',
    }),
  ),
  glyphTypeSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to glyph_type.',
    }),
  ),
  indentFirstLineSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to indent_first_line.',
    }),
  ),
  indentStartSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to indent_start.',
    }),
  ),
  startNumberSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to start_number.',
    }),
  ),
  textStyleSuggestionState: Schema.optionalKey(
    TextStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in text style have been changed in this suggestion.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base NestingLevel have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'NestingLevelSuggestionState' })

export type NestingLevelSuggestionState = Schema.Schema.Type<
  typeof NestingLevelSuggestionStateSchema
>

export const ListPropertiesSuggestionStateSchema = Schema.Struct({
  nestingLevelsSuggestionStates: Schema.optionalKey(
    Schema.Array(NestingLevelSuggestionStateSchema).annotate({
      description:
        'A mask that indicates which of the fields on the corresponding NestingLevel in nesting_levels have been changed in this suggestion. The nesting level suggestion states are returned in ascending order of the nesting level with the least nested returned first.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'ListPropertiesSuggestionState' })

export type ListPropertiesSuggestionState = Schema.Schema.Type<
  typeof ListPropertiesSuggestionStateSchema
>

export const SuggestedListPropertiesSchema = Schema.Struct({
  listProperties: Schema.optionalKey(
    ListPropertiesSchema.annotate({
      description:
        'A ListProperties that only includes the changes made in this suggestion. This can be used along with the list_properties_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  listPropertiesSuggestionState: Schema.optionalKey(
    ListPropertiesSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base ListProperties have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to ListProperties.' })
  .annotate({ identifier: 'SuggestedListProperties' })

export type SuggestedListProperties = Schema.Schema.Type<typeof SuggestedListPropertiesSchema>

export const ListSchema = Schema.Struct({
  listProperties: Schema.optionalKey(
    ListPropertiesSchema.annotate({ description: 'The properties of the list.' }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this list.',
    }),
  ),
  suggestedInsertionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The suggested insertion ID. If empty, then this is not a suggested insertion.',
    }),
  ),
  suggestedListPropertiesChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedListPropertiesSchema).annotate({
      description: 'The suggested changes to the list properties, keyed by suggestion ID.',
    }),
  ),
})
  .annotate({
    description:
      "A List represents the list attributes for a group of paragraphs that all belong to the same list. A paragraph that's part of a list has a reference to the list's ID in its bullet.",
  })
  .annotate({ identifier: 'List' })

export type List = Schema.Schema.Type<typeof ListSchema>

export const NamedRangeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the named range.' })),
  namedRangeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the named range.' }),
  ),
  ranges: Schema.optionalKey(
    Schema.Array(RangeSchema).annotate({
      description: 'The ranges that belong to this named range.',
    }),
  ),
})
  .annotate({
    description:
      'A collection of Ranges with the same named range ID. Named ranges allow developers to associate parts of a document with an arbitrary user-defined label so their contents can be programmatically read or edited later. A document can contain multiple named ranges with the same name, but every named range has a unique ID. A named range is created with a single Range, and content inserted inside a named range generally expands that range. However, certain document changes can cause the range to be split into multiple ranges. Named ranges are not private. All applications and collaborators that have access to the document can see its named ranges.',
  })
  .annotate({ identifier: 'NamedRange' })

export type NamedRange = Schema.Schema.Type<typeof NamedRangeSchema>

export const NamedRangesSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name that all the named ranges share.' }),
  ),
  namedRanges: Schema.optionalKey(
    Schema.Array(NamedRangeSchema).annotate({
      description: 'The NamedRanges that share the same name.',
    }),
  ),
})
  .annotate({
    description: 'A collection of all the NamedRanges in the document that share a given name.',
  })
  .annotate({ identifier: 'NamedRanges' })

export type NamedRanges = Schema.Schema.Type<typeof NamedRangesSchema>

export const NamedStyleSchema = Schema.Struct({
  namedStyleType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of this named style.' }),
  ),
  paragraphStyle: Schema.optionalKey(
    ParagraphStyleSchema.annotate({ description: 'The paragraph style of this named style.' }),
  ),
  textStyle: Schema.optionalKey(
    TextStyleSchema.annotate({ description: 'The text style of this named style.' }),
  ),
})
  .annotate({
    description:
      'A named style. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from this named style when they have the same named style type.',
  })
  .annotate({ identifier: 'NamedStyle' })

export type NamedStyle = Schema.Schema.Type<typeof NamedStyleSchema>

export const NamedStylesSchema = Schema.Struct({
  styles: Schema.optionalKey(
    Schema.Array(NamedStyleSchema).annotate({
      description: "The named styles. There's an entry for each of the possible named style types.",
    }),
  ),
})
  .annotate({
    description:
      'The named styles. Paragraphs in the document can inherit their TextStyle and ParagraphStyle from these named styles.',
  })
  .annotate({ identifier: 'NamedStyles' })

export type NamedStyles = Schema.Schema.Type<typeof NamedStylesSchema>

export const PositionedObjectPositioningSchema = Schema.Struct({
  layout: Schema.optionalKey(
    Schema.Literals([
      'POSITIONED_OBJECT_LAYOUT_UNSPECIFIED',
      'WRAP_TEXT',
      'BREAK_LEFT',
      'BREAK_RIGHT',
      'BREAK_LEFT_RIGHT',
      'IN_FRONT_OF_TEXT',
      'BEHIND_TEXT',
    ]).annotate({ description: 'The layout of this positioned object.' }),
  ),
  leftOffset: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        "The offset of the left edge of the positioned object relative to the beginning of the Paragraph it's tethered to. The exact positioning of the object can depend on other content in the document and the document's styling.",
    }),
  ),
  topOffset: Schema.optionalKey(
    DimensionSchema.annotate({
      description:
        "The offset of the top edge of the positioned object relative to the beginning of the Paragraph it's tethered to. The exact positioning of the object can depend on other content in the document and the document's styling.",
    }),
  ),
})
  .annotate({
    description:
      "The positioning of a PositionedObject. The positioned object is positioned relative to the beginning of the Paragraph it's tethered to.",
  })
  .annotate({ identifier: 'PositionedObjectPositioning' })

export type PositionedObjectPositioning = Schema.Schema.Type<
  typeof PositionedObjectPositioningSchema
>

export const PositionedObjectPropertiesSchema = Schema.Struct({
  embeddedObject: Schema.optionalKey(
    EmbeddedObjectSchema.annotate({
      description: 'The embedded object of this positioned object.',
    }),
  ),
  positioning: Schema.optionalKey(
    PositionedObjectPositioningSchema.annotate({
      description:
        'The positioning of this positioned object relative to the newline of the Paragraph that references this positioned object.',
    }),
  ),
})
  .annotate({ description: 'Properties of a PositionedObject.' })
  .annotate({ identifier: 'PositionedObjectProperties' })

export type PositionedObjectProperties = Schema.Schema.Type<typeof PositionedObjectPropertiesSchema>

export const PositionedObjectPositioningSuggestionStateSchema = Schema.Struct({
  layoutSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to layout.',
    }),
  ),
  leftOffsetSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to left_offset.',
    }),
  ),
  topOffsetSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to top_offset.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base PositionedObjectPositioning have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'PositionedObjectPositioningSuggestionState' })

export type PositionedObjectPositioningSuggestionState = Schema.Schema.Type<
  typeof PositionedObjectPositioningSuggestionStateSchema
>

export const PositionedObjectPropertiesSuggestionStateSchema = Schema.Struct({
  embeddedObjectSuggestionState: Schema.optionalKey(
    EmbeddedObjectSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in embedded_object have been changed in this suggestion.',
    }),
  ),
  positioningSuggestionState: Schema.optionalKey(
    PositionedObjectPositioningSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in positioning have been changed in this suggestion.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'PositionedObjectPropertiesSuggestionState' })

export type PositionedObjectPropertiesSuggestionState = Schema.Schema.Type<
  typeof PositionedObjectPropertiesSuggestionStateSchema
>

export const SuggestedPositionedObjectPropertiesSchema = Schema.Struct({
  positionedObjectProperties: Schema.optionalKey(
    PositionedObjectPropertiesSchema.annotate({
      description:
        'A PositionedObjectProperties that only includes the changes made in this suggestion. This can be used along with the positioned_object_properties_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  positionedObjectPropertiesSuggestionState: Schema.optionalKey(
    PositionedObjectPropertiesSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base PositionedObjectProperties have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to PositionedObjectProperties.' })
  .annotate({ identifier: 'SuggestedPositionedObjectProperties' })

export type SuggestedPositionedObjectProperties = Schema.Schema.Type<
  typeof SuggestedPositionedObjectPropertiesSchema
>

export const PositionedObjectSchema = Schema.Struct({
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of this positioned object.' }),
  ),
  positionedObjectProperties: Schema.optionalKey(
    PositionedObjectPropertiesSchema.annotate({
      description: 'The properties of this positioned object.',
    }),
  ),
  suggestedDeletionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The suggested deletion IDs. If empty, then there are no suggested deletions of this content.',
    }),
  ),
  suggestedInsertionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The suggested insertion ID. If empty, then this is not a suggested insertion.',
    }),
  ),
  suggestedPositionedObjectPropertiesChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedPositionedObjectPropertiesSchema).annotate({
      description:
        'The suggested changes to the positioned object properties, keyed by suggestion ID.',
    }),
  ),
})
  .annotate({
    description:
      "An object that's tethered to a Paragraph and positioned relative to the beginning of the paragraph. A PositionedObject contains an EmbeddedObject such as an image.",
  })
  .annotate({ identifier: 'PositionedObject' })

export type PositionedObject = Schema.Schema.Type<typeof PositionedObjectSchema>

export const DocumentStyleSuggestionStateSchema = Schema.Struct({
  backgroundSuggestionState: Schema.optionalKey(
    BackgroundSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in background have been changed in this suggestion.',
    }),
  ),
  defaultFooterIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to default_footer_id.',
    }),
  ),
  defaultHeaderIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to default_header_id.',
    }),
  ),
  evenPageFooterIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to even_page_footer_id.',
    }),
  ),
  evenPageHeaderIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to even_page_header_id.',
    }),
  ),
  firstPageFooterIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to first_page_footer_id.',
    }),
  ),
  firstPageHeaderIdSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to first_page_header_id.',
    }),
  ),
  flipPageOrientationSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Indicates if there was a suggested change to flip_page_orientation.',
    }),
  ),
  marginBottomSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_bottom.',
    }),
  ),
  marginFooterSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_footer.',
    }),
  ),
  marginHeaderSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_header.',
    }),
  ),
  marginLeftSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_left.',
    }),
  ),
  marginRightSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_right.',
    }),
  ),
  marginTopSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to margin_top.',
    }),
  ),
  pageNumberStartSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to page_number_start.',
    }),
  ),
  pageSizeSuggestionState: Schema.optionalKey(
    SizeSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in size have been changed in this suggestion.',
    }),
  ),
  useCustomHeaderFooterMarginsSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to use_custom_header_footer_margins.',
    }),
  ),
  useEvenPageHeaderFooterSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to use_even_page_header_footer.',
    }),
  ),
  useFirstPageHeaderFooterSuggested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there was a suggested change to use_first_page_header_footer.',
    }),
  ),
})
  .annotate({
    description:
      "A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion. For any field set to true, there's a new suggested value.",
  })
  .annotate({ identifier: 'DocumentStyleSuggestionState' })

export type DocumentStyleSuggestionState = Schema.Schema.Type<
  typeof DocumentStyleSuggestionStateSchema
>

export const SuggestedDocumentStyleSchema = Schema.Struct({
  documentStyle: Schema.optionalKey(
    DocumentStyleSchema.annotate({
      description:
        'A DocumentStyle that only includes the changes made in this suggestion. This can be used along with the document_style_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  documentStyleSuggestionState: Schema.optionalKey(
    DocumentStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base DocumentStyle have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to the DocumentStyle.' })
  .annotate({ identifier: 'SuggestedDocumentStyle' })

export type SuggestedDocumentStyle = Schema.Schema.Type<typeof SuggestedDocumentStyleSchema>

export const NamedStyleSuggestionStateSchema = Schema.Struct({
  namedStyleType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The named style type that this suggestion state corresponds to. This field is provided as a convenience for matching the NamedStyleSuggestionState with its corresponding NamedStyle.',
    }),
  ),
  paragraphStyleSuggestionState: Schema.optionalKey(
    ParagraphStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in paragraph style have been changed in this suggestion.',
    }),
  ),
  textStyleSuggestionState: Schema.optionalKey(
    TextStyleSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields in text style have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggestion state of a NamedStyle message.' })
  .annotate({ identifier: 'NamedStyleSuggestionState' })

export type NamedStyleSuggestionState = Schema.Schema.Type<typeof NamedStyleSuggestionStateSchema>

export const NamedStylesSuggestionStateSchema = Schema.Struct({
  stylesSuggestionStates: Schema.optionalKey(
    Schema.Array(NamedStyleSuggestionStateSchema).annotate({
      description:
        'A mask that indicates which of the fields on the corresponding NamedStyle in styles have been changed in this suggestion. The order of these named style suggestion states matches the order of the corresponding named style within the named styles suggestion.',
    }),
  ),
})
  .annotate({ description: 'The suggestion state of a NamedStyles message.' })
  .annotate({ identifier: 'NamedStylesSuggestionState' })

export type NamedStylesSuggestionState = Schema.Schema.Type<typeof NamedStylesSuggestionStateSchema>

export const SuggestedNamedStylesSchema = Schema.Struct({
  namedStyles: Schema.optionalKey(
    NamedStylesSchema.annotate({
      description:
        'A NamedStyles that only includes the changes made in this suggestion. This can be used along with the named_styles_suggestion_state to see which fields have changed and their new values.',
    }),
  ),
  namedStylesSuggestionState: Schema.optionalKey(
    NamedStylesSuggestionStateSchema.annotate({
      description:
        'A mask that indicates which of the fields on the base NamedStyles have been changed in this suggestion.',
    }),
  ),
})
  .annotate({ description: 'A suggested change to the NamedStyles.' })
  .annotate({ identifier: 'SuggestedNamedStyles' })

export type SuggestedNamedStyles = Schema.Schema.Type<typeof SuggestedNamedStylesSchema>

export const DocumentSchema = Schema.Struct({
  body: Schema.optionalKey(
    BodySchema.annotate({ description: 'Output only. The main body of the document.' }),
  ),
  documentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the document.' }),
  ),
  documentStyle: Schema.optionalKey(
    DocumentStyleSchema.annotate({ description: 'Output only. The style of the document.' }),
  ),
  footers: Schema.optionalKey(
    Schema.Record(Schema.String, FooterSchema).annotate({
      description: 'Output only. The footers in the document, keyed by footer ID.',
    }),
  ),
  footnotes: Schema.optionalKey(
    Schema.Record(Schema.String, FootnoteSchema).annotate({
      description: 'Output only. The footnotes in the document, keyed by footnote ID.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, HeaderSchema).annotate({
      description: 'Output only. The headers in the document, keyed by header ID.',
    }),
  ),
  inlineObjects: Schema.optionalKey(
    Schema.Record(Schema.String, InlineObjectSchema).annotate({
      description: 'Output only. The inline objects in the document, keyed by object ID.',
    }),
  ),
  lists: Schema.optionalKey(
    Schema.Record(Schema.String, ListSchema).annotate({
      description: 'Output only. The lists in the document, keyed by list ID.',
    }),
  ),
  namedRanges: Schema.optionalKey(
    Schema.Record(Schema.String, NamedRangesSchema).annotate({
      description: 'Output only. The named ranges in the document, keyed by name.',
    }),
  ),
  namedStyles: Schema.optionalKey(
    NamedStylesSchema.annotate({ description: 'Output only. The named styles of the document.' }),
  ),
  positionedObjects: Schema.optionalKey(
    Schema.Record(Schema.String, PositionedObjectSchema).annotate({
      description: 'Output only. The positioned objects in the document, keyed by object ID.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
    }),
  ),
  suggestedDocumentStyleChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedDocumentStyleSchema).annotate({
      description:
        'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
    }),
  ),
  suggestedNamedStylesChanges: Schema.optionalKey(
    Schema.Record(Schema.String, SuggestedNamedStylesSchema).annotate({
      description:
        'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
    }),
  ),
  suggestionsViewMode: Schema.optionalKey(
    Schema.Literals([
      'DEFAULT_FOR_CURRENT_ACCESS',
      'SUGGESTIONS_INLINE',
      'PREVIEW_SUGGESTIONS_ACCEPTED',
      'PREVIEW_WITHOUT_SUGGESTIONS',
    ]).annotate({
      description:
        'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the document.' })),
})
  .annotate({ description: 'A Google Docs document.' })
  .annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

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
