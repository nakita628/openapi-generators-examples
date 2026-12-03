import { t } from 'elysia'

export const ErskineMaySectionOverviewSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      subSections: t.Optional(t.Union([t.Array(Self), t.Null()])),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      titleChain: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const ErskineMayChapterOverviewSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    partNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sections: t.Optional(t.Union([t.Array(ErskineMaySectionOverviewSchema), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErskineMayFootnoteSchema = t.Object(
  {
    content: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErskineMayParagraphSearchResultSchema = t.Object(
  {
    chapterNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
    paragraphReference: t.Optional(t.Union([t.String(), t.Null()])),
    partNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    searchResultText: t.Optional(t.Union([t.String(), t.Null()])),
    sectionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sectionTitle: t.Optional(t.Union([t.String(), t.Null()])),
    sectionTitleChain: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErskineMayIndexTermSeeLinkSchema = t.Object(
  {
    indexTermId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seeType: t.Optional(t.Union([t.String(), t.Null()])),
    seeValue: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErskineMayIndexTermSchema = t.Recursive((Self) =>
  t.Object(
    {
      childTerms: t.Optional(t.Union([t.Array(Self), t.Null()])),
      displayAs: t.Optional(t.Union([t.String(), t.Null()])),
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      parentTerm: t.Optional(Self),
      references: t.Optional(t.Union([t.Array(ErskineMayParagraphSearchResultSchema), t.Null()])),
      seeLinks: t.Optional(t.Union([t.Array(ErskineMayIndexTermSeeLinkSchema), t.Null()])),
      term: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const ErskineMayIndexTermSearchResultSchema = t.Object(
  {
    displayAs: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seeValue: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErskineMayIndexTermSearchResultErskineMaySearchSchema = t.Object(
  {
    searchResults: t.Optional(t.Union([t.Array(ErskineMayIndexTermSearchResultSchema), t.Null()])),
    searchTerm: t.Optional(t.Union([t.String(), t.Null()])),
    searchTerms: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    suggestedSearch: t.Optional(t.Union([t.String(), t.Null()])),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ErskineMayParagraphSearchResultErskineMaySearchSchema = t.Object(
  {
    searchResults: t.Optional(t.Union([t.Array(ErskineMayParagraphSearchResultSchema), t.Null()])),
    searchTerm: t.Optional(t.Union([t.String(), t.Null()])),
    searchTerms: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    suggestedSearch: t.Optional(t.Union([t.String(), t.Null()])),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ErskineMayPartSchema = t.Object(
  {
    chapters: t.Optional(t.Union([t.Array(ErskineMayChapterOverviewSchema), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErskineMaySectionDetailSchema = t.Object(
  {
    chapterNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
    contentHtml: t.Optional(t.Union([t.String(), t.Null()])),
    footnotes: t.Optional(t.Union([t.Array(ErskineMayFootnoteSchema), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isUpdated: t.Optional(t.Boolean()),
    parentSectionId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    parentSectionTitle: t.Optional(t.Union([t.String(), t.Null()])),
    partNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    partTitle: t.Optional(t.Union([t.String(), t.Null()])),
    subSections: t.Optional(t.Union([t.Array(ErskineMaySectionOverviewSchema), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    titleChain: t.Optional(t.Union([t.String(), t.Null()])),
    updatedDate: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErskineMaySectionSearchResultSchema = t.Object(
  {
    chapterNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
    partNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sectionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sectionTitle: t.Optional(t.Union([t.String(), t.Null()])),
    sectionTitleChain: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ErskineMaySectionSearchResultErskineMaySearchSchema = t.Object(
  {
    searchResults: t.Optional(t.Union([t.Array(ErskineMaySectionSearchResultSchema), t.Null()])),
    searchTerm: t.Optional(t.Union([t.String(), t.Null()])),
    searchTerms: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    suggestedSearch: t.Optional(t.Union([t.String(), t.Null()])),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)
