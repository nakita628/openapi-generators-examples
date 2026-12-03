import { Type, type Static } from 'typebox'

export const ErskineMaySectionOverviewSchema = Type.Cyclic(
  {
    ErskineMaySectionOverviewSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        subSections: Type.Optional(
          Type.Union([Type.Array(Type.Ref('ErskineMaySectionOverviewSchema')), Type.Null()]),
        ),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleChain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'ErskineMaySectionOverviewSchema',
  { ref: 'ErskineMaySectionOverview' },
)

export type ErskineMaySectionOverview = Static<typeof ErskineMaySectionOverviewSchema>

export const ErskineMayChapterOverviewSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Integer()),
    partNumber: Type.Optional(Type.Integer()),
    sections: Type.Optional(Type.Union([Type.Array(ErskineMaySectionOverviewSchema), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErskineMayChapterOverview', additionalProperties: false },
)

export type ErskineMayChapterOverview = Static<typeof ErskineMayChapterOverviewSchema>

export const ErskineMayFootnoteSchema = Type.Object(
  {
    content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErskineMayFootnote', additionalProperties: false },
)

export type ErskineMayFootnote = Static<typeof ErskineMayFootnoteSchema>

export const ErskineMayParagraphSearchResultSchema = Type.Object(
  {
    chapterNumber: Type.Optional(Type.Integer()),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paragraphReference: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partNumber: Type.Optional(Type.Integer()),
    searchResultText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sectionId: Type.Optional(Type.Integer()),
    sectionTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sectionTitleChain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErskineMayParagraphSearchResult', additionalProperties: false },
)

export type ErskineMayParagraphSearchResult = Static<typeof ErskineMayParagraphSearchResultSchema>

export const ErskineMayIndexTermSeeLinkSchema = Type.Object(
  {
    indexTermId: Type.Optional(Type.Integer()),
    seeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seeValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErskineMayIndexTermSeeLink', additionalProperties: false },
)

export type ErskineMayIndexTermSeeLink = Static<typeof ErskineMayIndexTermSeeLinkSchema>

export const ErskineMayIndexTermSchema = Type.Cyclic(
  {
    ErskineMayIndexTermSchema: Type.Object(
      {
        childTerms: Type.Optional(
          Type.Union([Type.Array(Type.Ref('ErskineMayIndexTermSchema')), Type.Null()]),
        ),
        displayAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        id: Type.Optional(Type.Integer()),
        parentTerm: Type.Optional(Type.Ref('ErskineMayIndexTermSchema')),
        references: Type.Optional(
          Type.Union([Type.Array(ErskineMayParagraphSearchResultSchema), Type.Null()]),
        ),
        seeLinks: Type.Optional(
          Type.Union([Type.Array(ErskineMayIndexTermSeeLinkSchema), Type.Null()]),
        ),
        term: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'ErskineMayIndexTermSchema',
  { ref: 'ErskineMayIndexTerm' },
)

export type ErskineMayIndexTerm = Static<typeof ErskineMayIndexTermSchema>

export const ErskineMayIndexTermSearchResultSchema = Type.Object(
  {
    displayAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    seeValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErskineMayIndexTermSearchResult', additionalProperties: false },
)

export type ErskineMayIndexTermSearchResult = Static<typeof ErskineMayIndexTermSearchResultSchema>

export const ErskineMayIndexTermSearchResultErskineMaySearchSchema = Type.Object(
  {
    searchResults: Type.Optional(
      Type.Union([Type.Array(ErskineMayIndexTermSearchResultSchema), Type.Null()]),
    ),
    searchTerm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    searchTerms: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    suggestedSearch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'ErskineMayIndexTermSearchResultErskineMaySearch', additionalProperties: false },
)

export type ErskineMayIndexTermSearchResultErskineMaySearch = Static<
  typeof ErskineMayIndexTermSearchResultErskineMaySearchSchema
>

export const ErskineMayParagraphSearchResultErskineMaySearchSchema = Type.Object(
  {
    searchResults: Type.Optional(
      Type.Union([Type.Array(ErskineMayParagraphSearchResultSchema), Type.Null()]),
    ),
    searchTerm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    searchTerms: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    suggestedSearch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'ErskineMayParagraphSearchResultErskineMaySearch', additionalProperties: false },
)

export type ErskineMayParagraphSearchResultErskineMaySearch = Static<
  typeof ErskineMayParagraphSearchResultErskineMaySearchSchema
>

export const ErskineMayPartSchema = Type.Object(
  {
    chapters: Type.Optional(Type.Union([Type.Array(ErskineMayChapterOverviewSchema), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErskineMayPart', additionalProperties: false },
)

export type ErskineMayPart = Static<typeof ErskineMayPartSchema>

export const ErskineMaySectionDetailSchema = Type.Object(
  {
    chapterNumber: Type.Optional(Type.Integer()),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentHtml: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    footnotes: Type.Optional(Type.Union([Type.Array(ErskineMayFootnoteSchema), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    isUpdated: Type.Optional(Type.Boolean()),
    parentSectionId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    parentSectionTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partNumber: Type.Optional(Type.Integer()),
    partTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subSections: Type.Optional(
      Type.Union([Type.Array(ErskineMaySectionOverviewSchema), Type.Null()]),
    ),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleChain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updatedDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'ErskineMaySectionDetail', additionalProperties: false },
)

export type ErskineMaySectionDetail = Static<typeof ErskineMaySectionDetailSchema>

export const ErskineMaySectionSearchResultSchema = Type.Object(
  {
    chapterNumber: Type.Optional(Type.Integer()),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partNumber: Type.Optional(Type.Integer()),
    sectionId: Type.Optional(Type.Integer()),
    sectionTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sectionTitleChain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ErskineMaySectionSearchResult', additionalProperties: false },
)

export type ErskineMaySectionSearchResult = Static<typeof ErskineMaySectionSearchResultSchema>

export const ErskineMaySectionSearchResultErskineMaySearchSchema = Type.Object(
  {
    searchResults: Type.Optional(
      Type.Union([Type.Array(ErskineMaySectionSearchResultSchema), Type.Null()]),
    ),
    searchTerm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    searchTerms: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    suggestedSearch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'ErskineMaySectionSearchResultErskineMaySearch', additionalProperties: false },
)

export type ErskineMaySectionSearchResultErskineMaySearch = Static<
  typeof ErskineMaySectionSearchResultErskineMaySearchSchema
>
