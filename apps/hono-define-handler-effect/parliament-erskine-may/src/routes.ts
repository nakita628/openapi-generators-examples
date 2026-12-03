import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

type ErskineMaySectionOverviewType = {
  id?: number
  subSections?: readonly ErskineMaySectionOverviewType[] | null
  title?: string | null
  titleChain?: string | null
}

export const ErskineMaySectionOverviewSchema: Schema.Codec<ErskineMaySectionOverviewType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      subSections: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => ErskineMaySectionOverviewSchema))),
      ),
      title: Schema.optionalKey(Schema.NullOr(Schema.String)),
      titleChain: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'subSections', 'title', 'titleChain'].includes(key)),
    ),
  )

export type ErskineMaySectionOverview = Schema.Schema.Type<typeof ErskineMaySectionOverviewSchema>

export const ErskineMayChapterOverviewSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    partNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sections: Schema.optionalKey(Schema.NullOr(Schema.Array(ErskineMaySectionOverviewSchema))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'number', 'partNumber', 'sections', 'title'].includes(key),
    ),
  ),
)

export type ErskineMayChapterOverview = Schema.Schema.Type<typeof ErskineMayChapterOverviewSchema>

export const ErskineMayFootnoteSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content', 'number'].includes(key)),
  ),
)

export type ErskineMayFootnote = Schema.Schema.Type<typeof ErskineMayFootnoteSchema>

export const ErskineMayParagraphSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paragraphReference: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    searchResultText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sectionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sectionTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sectionTitleChain: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chapterNumber',
        'chapterTitle',
        'paragraphReference',
        'partNumber',
        'searchResultText',
        'sectionId',
        'sectionTitle',
        'sectionTitleChain',
      ].includes(key),
    ),
  ),
)

export type ErskineMayParagraphSearchResult = Schema.Schema.Type<
  typeof ErskineMayParagraphSearchResultSchema
>

export const ErskineMayIndexTermSeeLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    indexTermId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seeType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seeValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['indexTermId', 'seeType', 'seeValue'].includes(key)),
  ),
)

export type ErskineMayIndexTermSeeLink = Schema.Schema.Type<typeof ErskineMayIndexTermSeeLinkSchema>

type ErskineMayIndexTermType = {
  childTerms?: readonly ErskineMayIndexTermType[] | null
  displayAs?: string | null
  id?: number
  parentTerm?: ErskineMayIndexTermType
  references?: readonly Schema.Schema.Type<typeof ErskineMayParagraphSearchResultSchema>[] | null
  seeLinks?: readonly Schema.Schema.Type<typeof ErskineMayIndexTermSeeLinkSchema>[] | null
  term?: string | null
}

export const ErskineMayIndexTermSchema: Schema.Codec<ErskineMayIndexTermType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      childTerms: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => ErskineMayIndexTermSchema))),
      ),
      displayAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      parentTerm: Schema.optionalKey(Schema.suspend(() => ErskineMayIndexTermSchema)),
      references: Schema.optionalKey(
        Schema.NullOr(Schema.Array(ErskineMayParagraphSearchResultSchema)),
      ),
      seeLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(ErskineMayIndexTermSeeLinkSchema))),
      term: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['childTerms', 'displayAs', 'id', 'parentTerm', 'references', 'seeLinks', 'term'].includes(
          key,
        ),
      ),
    ),
  )

export type ErskineMayIndexTerm = Schema.Schema.Type<typeof ErskineMayIndexTermSchema>

export const ErskineMayIndexTermSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    displayAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seeValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayAs', 'id', 'seeValue'].includes(key)),
  ),
)

export type ErskineMayIndexTermSearchResult = Schema.Schema.Type<
  typeof ErskineMayIndexTermSearchResultSchema
>

export const ErskineMayIndexTermSearchResultErskineMaySearchSchema = Schema.StructWithRest(
  Schema.Struct({
    searchResults: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ErskineMayIndexTermSearchResultSchema)),
    ),
    searchTerm: Schema.optionalKey(Schema.NullOr(Schema.String)),
    searchTerms: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    suggestedSearch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'searchResults',
        'searchTerm',
        'searchTerms',
        'skip',
        'suggestedSearch',
        'take',
        'totalResults',
      ].includes(key),
    ),
  ),
)

export type ErskineMayIndexTermSearchResultErskineMaySearch = Schema.Schema.Type<
  typeof ErskineMayIndexTermSearchResultErskineMaySearchSchema
>

export const ErskineMayParagraphSearchResultErskineMaySearchSchema = Schema.StructWithRest(
  Schema.Struct({
    searchResults: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ErskineMayParagraphSearchResultSchema)),
    ),
    searchTerm: Schema.optionalKey(Schema.NullOr(Schema.String)),
    searchTerms: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    suggestedSearch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'searchResults',
        'searchTerm',
        'searchTerms',
        'skip',
        'suggestedSearch',
        'take',
        'totalResults',
      ].includes(key),
    ),
  ),
)

export type ErskineMayParagraphSearchResultErskineMaySearch = Schema.Schema.Type<
  typeof ErskineMayParagraphSearchResultErskineMaySearchSchema
>

export const ErskineMayPartSchema = Schema.StructWithRest(
  Schema.Struct({
    chapters: Schema.optionalKey(Schema.NullOr(Schema.Array(ErskineMayChapterOverviewSchema))),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['chapters', 'description', 'number', 'title'].includes(key)),
  ),
)

export type ErskineMayPart = Schema.Schema.Type<typeof ErskineMayPartSchema>

export const ErskineMaySectionDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentHtml: Schema.optionalKey(Schema.NullOr(Schema.String)),
    footnotes: Schema.optionalKey(Schema.NullOr(Schema.Array(ErskineMayFootnoteSchema))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isUpdated: Schema.optionalKey(Schema.Boolean),
    parentSectionId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    parentSectionTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    partTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subSections: Schema.optionalKey(Schema.NullOr(Schema.Array(ErskineMaySectionOverviewSchema))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleChain: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updatedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chapterNumber',
        'chapterTitle',
        'contentHtml',
        'footnotes',
        'id',
        'isUpdated',
        'parentSectionId',
        'parentSectionTitle',
        'partNumber',
        'partTitle',
        'subSections',
        'title',
        'titleChain',
        'updatedDate',
      ].includes(key),
    ),
  ),
)

export type ErskineMaySectionDetail = Schema.Schema.Type<typeof ErskineMaySectionDetailSchema>

export const ErskineMaySectionSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sectionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sectionTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sectionTitleChain: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chapterNumber',
        'chapterTitle',
        'partNumber',
        'sectionId',
        'sectionTitle',
        'sectionTitleChain',
      ].includes(key),
    ),
  ),
)

export type ErskineMaySectionSearchResult = Schema.Schema.Type<
  typeof ErskineMaySectionSearchResultSchema
>

export const ErskineMaySectionSearchResultErskineMaySearchSchema = Schema.StructWithRest(
  Schema.Struct({
    searchResults: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ErskineMaySectionSearchResultSchema)),
    ),
    searchTerm: Schema.optionalKey(Schema.NullOr(Schema.String)),
    searchTerms: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    suggestedSearch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'searchResults',
        'searchTerm',
        'searchTerms',
        'skip',
        'suggestedSearch',
        'take',
        'totalResults',
      ].includes(key),
    ),
  ),
)

export type ErskineMaySectionSearchResultErskineMaySearch = Schema.Schema.Type<
  typeof ErskineMaySectionSearchResultErskineMaySearchSchema
>

export const getApiChapterChapterNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMayChapterOverviewSchema),
})

export const getApiIndexTermBrowseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startLetter: Schema.optionalKey(Schema.String),
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
})

export const getApiIndexTermIndexTermIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexTermId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMayIndexTermSchema),
})

export const getApiPartHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ErskineMayPartSchema)),
})

export const getApiPartPartNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      partNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMayPartSchema),
})

export const getApiSearchIndexTermSearchResultsSearchTermHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ searchTerm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
})

export const getApiSearchParagraphReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reference: Schema.String })),
  response: Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema),
})

export const getApiSearchParagraphSearchResultsSearchTermHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ searchTerm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMayParagraphSearchResultErskineMaySearchSchema),
})

export const getApiSearchSectionSearchResultsSearchTermHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ searchTerm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMaySectionSearchResultErskineMaySearchSchema),
})

export const getApiSectionSectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMaySectionDetailSchema),
})

export const getApiSectionSectionIdStepHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      step: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema),
})
