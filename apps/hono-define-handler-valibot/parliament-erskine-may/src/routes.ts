import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

type ErskineMaySectionOverviewType = {
  id?: number | undefined
  subSections?: (ErskineMaySectionOverviewType[] | null) | undefined
  title?: (string | null) | undefined
  titleChain?: (string | null) | undefined
}

export const ErskineMaySectionOverviewSchema: v.GenericSchema<ErskineMaySectionOverviewType> =
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      subSections: v.nullable(v.array(v.lazy(() => ErskineMaySectionOverviewSchema))),
      title: v.nullable(v.string()),
      titleChain: v.nullable(v.string()),
    }),
  )

export type ErskineMaySectionOverview = v.InferOutput<typeof ErskineMaySectionOverviewSchema>

export const ErskineMayChapterOverviewSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    partNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sections: v.nullable(v.array(ErskineMaySectionOverviewSchema)),
    title: v.nullable(v.string()),
  }),
)

export type ErskineMayChapterOverview = v.InferOutput<typeof ErskineMayChapterOverviewSchema>

export const ErskineMayFootnoteSchema = v.partial(
  v.strictObject({ content: v.nullable(v.string()), number: v.nullable(v.string()) }),
)

export type ErskineMayFootnote = v.InferOutput<typeof ErskineMayFootnoteSchema>

export const ErskineMayParagraphSearchResultSchema = v.partial(
  v.strictObject({
    chapterNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterTitle: v.nullable(v.string()),
    paragraphReference: v.nullable(v.string()),
    partNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    searchResultText: v.nullable(v.string()),
    sectionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sectionTitle: v.nullable(v.string()),
    sectionTitleChain: v.nullable(v.string()),
  }),
)

export type ErskineMayParagraphSearchResult = v.InferOutput<
  typeof ErskineMayParagraphSearchResultSchema
>

export const ErskineMayIndexTermSeeLinkSchema = v.partial(
  v.strictObject({
    indexTermId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seeType: v.nullable(v.string()),
    seeValue: v.nullable(v.string()),
  }),
)

export type ErskineMayIndexTermSeeLink = v.InferOutput<typeof ErskineMayIndexTermSeeLinkSchema>

type ErskineMayIndexTermType = {
  childTerms?: (ErskineMayIndexTermType[] | null) | undefined
  displayAs?: (string | null) | undefined
  id?: number | undefined
  parentTerm?: ErskineMayIndexTermType | undefined
  references?: (v.InferOutput<typeof ErskineMayParagraphSearchResultSchema>[] | null) | undefined
  seeLinks?: (v.InferOutput<typeof ErskineMayIndexTermSeeLinkSchema>[] | null) | undefined
  term?: (string | null) | undefined
}

export const ErskineMayIndexTermSchema: v.GenericSchema<ErskineMayIndexTermType> = v.partial(
  v.strictObject({
    childTerms: v.nullable(v.array(v.lazy(() => ErskineMayIndexTermSchema))),
    displayAs: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    parentTerm: v.lazy(() => ErskineMayIndexTermSchema),
    references: v.nullable(v.array(ErskineMayParagraphSearchResultSchema)),
    seeLinks: v.nullable(v.array(ErskineMayIndexTermSeeLinkSchema)),
    term: v.nullable(v.string()),
  }),
)

export type ErskineMayIndexTerm = v.InferOutput<typeof ErskineMayIndexTermSchema>

export const ErskineMayIndexTermSearchResultSchema = v.partial(
  v.strictObject({
    displayAs: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seeValue: v.nullable(v.string()),
  }),
)

export type ErskineMayIndexTermSearchResult = v.InferOutput<
  typeof ErskineMayIndexTermSearchResultSchema
>

export const ErskineMayIndexTermSearchResultErskineMaySearchSchema = v.partial(
  v.strictObject({
    searchResults: v.nullable(v.array(ErskineMayIndexTermSearchResultSchema)),
    searchTerm: v.nullable(v.string()),
    searchTerms: v.nullable(v.array(v.string())),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    suggestedSearch: v.nullable(v.string()),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ErskineMayIndexTermSearchResultErskineMaySearch = v.InferOutput<
  typeof ErskineMayIndexTermSearchResultErskineMaySearchSchema
>

export const ErskineMayParagraphSearchResultErskineMaySearchSchema = v.partial(
  v.strictObject({
    searchResults: v.nullable(v.array(ErskineMayParagraphSearchResultSchema)),
    searchTerm: v.nullable(v.string()),
    searchTerms: v.nullable(v.array(v.string())),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    suggestedSearch: v.nullable(v.string()),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ErskineMayParagraphSearchResultErskineMaySearch = v.InferOutput<
  typeof ErskineMayParagraphSearchResultErskineMaySearchSchema
>

export const ErskineMayPartSchema = v.partial(
  v.strictObject({
    chapters: v.nullable(v.array(ErskineMayChapterOverviewSchema)),
    description: v.nullable(v.string()),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
  }),
)

export type ErskineMayPart = v.InferOutput<typeof ErskineMayPartSchema>

export const ErskineMaySectionDetailSchema = v.partial(
  v.strictObject({
    chapterNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterTitle: v.nullable(v.string()),
    contentHtml: v.nullable(v.string()),
    footnotes: v.nullable(v.array(ErskineMayFootnoteSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isUpdated: v.boolean(),
    parentSectionId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    parentSectionTitle: v.nullable(v.string()),
    partNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    partTitle: v.nullable(v.string()),
    subSections: v.nullable(v.array(ErskineMaySectionOverviewSchema)),
    title: v.nullable(v.string()),
    titleChain: v.nullable(v.string()),
    updatedDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type ErskineMaySectionDetail = v.InferOutput<typeof ErskineMaySectionDetailSchema>

export const ErskineMaySectionSearchResultSchema = v.partial(
  v.strictObject({
    chapterNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterTitle: v.nullable(v.string()),
    partNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sectionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sectionTitle: v.nullable(v.string()),
    sectionTitleChain: v.nullable(v.string()),
  }),
)

export type ErskineMaySectionSearchResult = v.InferOutput<
  typeof ErskineMaySectionSearchResultSchema
>

export const ErskineMaySectionSearchResultErskineMaySearchSchema = v.partial(
  v.strictObject({
    searchResults: v.nullable(v.array(ErskineMaySectionSearchResultSchema)),
    searchTerm: v.nullable(v.string()),
    searchTerms: v.nullable(v.array(v.string())),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    suggestedSearch: v.nullable(v.string()),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ErskineMaySectionSearchResultErskineMaySearch = v.InferOutput<
  typeof ErskineMaySectionSearchResultErskineMaySearchSchema
>

export const getApiChapterChapterNumberHandler = defineHandler({
  param: v.object({
    chapterNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ErskineMayChapterOverviewSchema,
})

export const getApiIndexTermBrowseHandler = defineHandler({
  query: v.object({
    startLetter: v.optional(v.string()),
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    take: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: ErskineMayIndexTermSearchResultErskineMaySearchSchema,
})

export const getApiIndexTermIndexTermIdHandler = defineHandler({
  param: v.object({
    indexTermId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ErskineMayIndexTermSchema,
})

export const getApiPartHandler = defineHandler({ response: v.array(ErskineMayPartSchema) })

export const getApiPartPartNumberHandler = defineHandler({
  param: v.object({
    partNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ErskineMayPartSchema,
})

export const getApiSearchIndexTermSearchResultsSearchTermHandler = defineHandler({
  param: v.object({ searchTerm: v.string() }),
  query: v.object({
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    take: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: ErskineMayIndexTermSearchResultErskineMaySearchSchema,
})

export const getApiSearchParagraphReferenceHandler = defineHandler({
  param: v.object({ reference: v.string() }),
  response: ErskineMaySectionOverviewSchema,
})

export const getApiSearchParagraphSearchResultsSearchTermHandler = defineHandler({
  param: v.object({ searchTerm: v.string() }),
  query: v.object({
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    take: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: ErskineMayParagraphSearchResultErskineMaySearchSchema,
})

export const getApiSearchSectionSearchResultsSearchTermHandler = defineHandler({
  param: v.object({ searchTerm: v.string() }),
  query: v.object({
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    take: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: ErskineMaySectionSearchResultErskineMaySearchSchema,
})

export const getApiSectionSectionIdHandler = defineHandler({
  param: v.object({
    sectionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ErskineMaySectionDetailSchema,
})

export const getApiSectionSectionIdStepHandler = defineHandler({
  param: v.object({
    sectionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    step: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ErskineMaySectionOverviewSchema,
})
