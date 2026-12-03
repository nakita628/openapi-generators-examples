import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErskineMaySectionOverviewSchema = scope({
  ErskineMaySectionOverviewSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'subSections?': 'ErskineMaySectionOverviewSchema[] | null',
    'title?': 'string | null',
    'titleChain?': 'string | null',
    '+': 'reject',
  },
})
  .export()
  .ErskineMaySectionOverviewSchema.configure({ ref: 'ErskineMaySectionOverview' })

export type ErskineMaySectionOverview = typeof ErskineMaySectionOverviewSchema.infer

export const ErskineMayChapterOverviewSchema = type({
  'description?': 'string | null',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'partNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sections?': type(type(ErskineMaySectionOverviewSchema).array()).or('null'),
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErskineMayChapterOverview' })

export type ErskineMayChapterOverview = typeof ErskineMayChapterOverviewSchema.infer

export const ErskineMayFootnoteSchema = type({
  'content?': 'string | null',
  'number?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErskineMayFootnote' })

export type ErskineMayFootnote = typeof ErskineMayFootnoteSchema.infer

export const ErskineMayParagraphSearchResultSchema = type({
  'chapterNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterTitle?': 'string | null',
  'paragraphReference?': 'string | null',
  'partNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'searchResultText?': 'string | null',
  'sectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sectionTitle?': 'string | null',
  'sectionTitleChain?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErskineMayParagraphSearchResult' })

export type ErskineMayParagraphSearchResult = typeof ErskineMayParagraphSearchResultSchema.infer

export const ErskineMayIndexTermSeeLinkSchema = type({
  'indexTermId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seeType?': 'string | null',
  'seeValue?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErskineMayIndexTermSeeLink' })

export type ErskineMayIndexTermSeeLink = typeof ErskineMayIndexTermSeeLinkSchema.infer

export const ErskineMayIndexTermSchema = scope({
  ErskineMayParagraphSearchResultSchema: ErskineMayParagraphSearchResultSchema,
  ErskineMayIndexTermSeeLinkSchema: ErskineMayIndexTermSeeLinkSchema,
  ErskineMayIndexTermSchema: {
    'childTerms?': 'ErskineMayIndexTermSchema[] | null',
    'displayAs?': 'string | null',
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'parentTerm?': 'ErskineMayIndexTermSchema',
    'references?': 'ErskineMayParagraphSearchResultSchema[] | null',
    'seeLinks?': 'ErskineMayIndexTermSeeLinkSchema[] | null',
    'term?': 'string | null',
    '+': 'reject',
  },
})
  .export()
  .ErskineMayIndexTermSchema.configure({ ref: 'ErskineMayIndexTerm' })

export type ErskineMayIndexTerm = typeof ErskineMayIndexTermSchema.infer

export const ErskineMayIndexTermSearchResultSchema = type({
  'displayAs?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seeValue?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErskineMayIndexTermSearchResult' })

export type ErskineMayIndexTermSearchResult = typeof ErskineMayIndexTermSearchResultSchema.infer

export const ErskineMayIndexTermSearchResultErskineMaySearchSchema = type({
  'searchResults?': type(type(ErskineMayIndexTermSearchResultSchema).array()).or('null'),
  'searchTerm?': 'string | null',
  'searchTerms?': 'string[] | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'suggestedSearch?': 'string | null',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ErskineMayIndexTermSearchResultErskineMaySearch' })

export type ErskineMayIndexTermSearchResultErskineMaySearch =
  typeof ErskineMayIndexTermSearchResultErskineMaySearchSchema.infer

export const ErskineMayParagraphSearchResultErskineMaySearchSchema = type({
  'searchResults?': type(type(ErskineMayParagraphSearchResultSchema).array()).or('null'),
  'searchTerm?': 'string | null',
  'searchTerms?': 'string[] | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'suggestedSearch?': 'string | null',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ErskineMayParagraphSearchResultErskineMaySearch' })

export type ErskineMayParagraphSearchResultErskineMaySearch =
  typeof ErskineMayParagraphSearchResultErskineMaySearchSchema.infer

export const ErskineMayPartSchema = type({
  'chapters?': type(type(ErskineMayChapterOverviewSchema).array()).or('null'),
  'description?': 'string | null',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErskineMayPart' })

export type ErskineMayPart = typeof ErskineMayPartSchema.infer

export const ErskineMaySectionDetailSchema = type({
  'chapterNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterTitle?': 'string | null',
  'contentHtml?': 'string | null',
  'footnotes?': type(type(ErskineMayFootnoteSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isUpdated?': 'boolean',
  'parentSectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'parentSectionTitle?': 'string | null',
  'partNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'partTitle?': 'string | null',
  'subSections?': type(type(ErskineMaySectionOverviewSchema).array()).or('null'),
  'title?': 'string | null',
  'titleChain?': 'string | null',
  'updatedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'ErskineMaySectionDetail' })

export type ErskineMaySectionDetail = typeof ErskineMaySectionDetailSchema.infer

export const ErskineMaySectionSearchResultSchema = type({
  'chapterNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterTitle?': 'string | null',
  'partNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sectionTitle?': 'string | null',
  'sectionTitleChain?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ErskineMaySectionSearchResult' })

export type ErskineMaySectionSearchResult = typeof ErskineMaySectionSearchResultSchema.infer

export const ErskineMaySectionSearchResultErskineMaySearchSchema = type({
  'searchResults?': type(type(ErskineMaySectionSearchResultSchema).array()).or('null'),
  'searchTerm?': 'string | null',
  'searchTerms?': 'string[] | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'suggestedSearch?': 'string | null',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ErskineMaySectionSearchResultErskineMaySearch' })

export type ErskineMaySectionSearchResultErskineMaySearch =
  typeof ErskineMaySectionSearchResultErskineMaySearchSchema.infer
