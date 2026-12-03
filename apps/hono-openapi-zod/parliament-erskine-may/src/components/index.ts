import * as z from 'zod'

type ErskineMaySectionOverviewType = {
  id?: number
  subSections?: ErskineMaySectionOverviewType[] | null
  title?: string | null
  titleChain?: string | null
}

export const ErskineMaySectionOverviewSchema: z.ZodType<ErskineMaySectionOverviewType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    subSections: z
      .array(z.lazy(() => ErskineMaySectionOverviewSchema))
      .nullable()
      .exactOptional(),
    title: z.string().nullable().exactOptional(),
    titleChain: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMaySectionOverview' })

export type ErskineMaySectionOverview = z.infer<typeof ErskineMaySectionOverviewSchema>

export const ErskineMayChapterOverviewSchema = z
  .strictObject({
    description: z.string().nullable().exactOptional(),
    number: z.int32().exactOptional(),
    partNumber: z.int32().exactOptional(),
    sections: z.array(ErskineMaySectionOverviewSchema).nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMayChapterOverview' })

export type ErskineMayChapterOverview = z.infer<typeof ErskineMayChapterOverviewSchema>

export const ErskineMayFootnoteSchema = z
  .strictObject({
    content: z.string().nullable().exactOptional(),
    number: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMayFootnote' })

export type ErskineMayFootnote = z.infer<typeof ErskineMayFootnoteSchema>

export const ErskineMayParagraphSearchResultSchema = z
  .strictObject({
    chapterNumber: z.int32().exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
    paragraphReference: z.string().nullable().exactOptional(),
    partNumber: z.int32().exactOptional(),
    searchResultText: z.string().nullable().exactOptional(),
    sectionId: z.int32().exactOptional(),
    sectionTitle: z.string().nullable().exactOptional(),
    sectionTitleChain: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMayParagraphSearchResult' })

export type ErskineMayParagraphSearchResult = z.infer<typeof ErskineMayParagraphSearchResultSchema>

export const ErskineMayIndexTermSeeLinkSchema = z
  .strictObject({
    indexTermId: z.int32().exactOptional(),
    seeType: z.string().nullable().exactOptional(),
    seeValue: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMayIndexTermSeeLink' })

export type ErskineMayIndexTermSeeLink = z.infer<typeof ErskineMayIndexTermSeeLinkSchema>

type ErskineMayIndexTermType = {
  childTerms?: ErskineMayIndexTermType[] | null
  displayAs?: string | null
  id?: number
  parentTerm?: ErskineMayIndexTermType
  references?: z.infer<typeof ErskineMayParagraphSearchResultSchema>[] | null
  seeLinks?: z.infer<typeof ErskineMayIndexTermSeeLinkSchema>[] | null
  term?: string | null
}

export const ErskineMayIndexTermSchema: z.ZodType<ErskineMayIndexTermType> = z
  .strictObject({
    childTerms: z
      .array(z.lazy(() => ErskineMayIndexTermSchema))
      .nullable()
      .exactOptional(),
    displayAs: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    parentTerm: z.lazy(() => ErskineMayIndexTermSchema).exactOptional(),
    references: z.array(ErskineMayParagraphSearchResultSchema).nullable().exactOptional(),
    seeLinks: z.array(ErskineMayIndexTermSeeLinkSchema).nullable().exactOptional(),
    term: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMayIndexTerm' })

export type ErskineMayIndexTerm = z.infer<typeof ErskineMayIndexTermSchema>

export const ErskineMayIndexTermSearchResultSchema = z
  .strictObject({
    displayAs: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    seeValue: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMayIndexTermSearchResult' })

export type ErskineMayIndexTermSearchResult = z.infer<typeof ErskineMayIndexTermSearchResultSchema>

export const ErskineMayIndexTermSearchResultErskineMaySearchSchema = z
  .strictObject({
    searchResults: z.array(ErskineMayIndexTermSearchResultSchema).nullable().exactOptional(),
    searchTerm: z.string().nullable().exactOptional(),
    searchTerms: z.array(z.string()).nullable().exactOptional(),
    skip: z.int32().exactOptional(),
    suggestedSearch: z.string().nullable().exactOptional(),
    take: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'ErskineMayIndexTermSearchResultErskineMaySearch' })

export type ErskineMayIndexTermSearchResultErskineMaySearch = z.infer<
  typeof ErskineMayIndexTermSearchResultErskineMaySearchSchema
>

export const ErskineMayParagraphSearchResultErskineMaySearchSchema = z
  .strictObject({
    searchResults: z.array(ErskineMayParagraphSearchResultSchema).nullable().exactOptional(),
    searchTerm: z.string().nullable().exactOptional(),
    searchTerms: z.array(z.string()).nullable().exactOptional(),
    skip: z.int32().exactOptional(),
    suggestedSearch: z.string().nullable().exactOptional(),
    take: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'ErskineMayParagraphSearchResultErskineMaySearch' })

export type ErskineMayParagraphSearchResultErskineMaySearch = z.infer<
  typeof ErskineMayParagraphSearchResultErskineMaySearchSchema
>

export const ErskineMayPartSchema = z
  .strictObject({
    chapters: z.array(ErskineMayChapterOverviewSchema).nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    number: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMayPart' })

export type ErskineMayPart = z.infer<typeof ErskineMayPartSchema>

export const ErskineMaySectionDetailSchema = z
  .strictObject({
    chapterNumber: z.int32().exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
    contentHtml: z.string().nullable().exactOptional(),
    footnotes: z.array(ErskineMayFootnoteSchema).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    isUpdated: z.boolean().exactOptional(),
    parentSectionId: z.int32().nullable().exactOptional(),
    parentSectionTitle: z.string().nullable().exactOptional(),
    partNumber: z.int32().exactOptional(),
    partTitle: z.string().nullable().exactOptional(),
    subSections: z.array(ErskineMaySectionOverviewSchema).nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    titleChain: z.string().nullable().exactOptional(),
    updatedDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMaySectionDetail' })

export type ErskineMaySectionDetail = z.infer<typeof ErskineMaySectionDetailSchema>

export const ErskineMaySectionSearchResultSchema = z
  .strictObject({
    chapterNumber: z.int32().exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
    partNumber: z.int32().exactOptional(),
    sectionId: z.int32().exactOptional(),
    sectionTitle: z.string().nullable().exactOptional(),
    sectionTitleChain: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ErskineMaySectionSearchResult' })

export type ErskineMaySectionSearchResult = z.infer<typeof ErskineMaySectionSearchResultSchema>

export const ErskineMaySectionSearchResultErskineMaySearchSchema = z
  .strictObject({
    searchResults: z.array(ErskineMaySectionSearchResultSchema).nullable().exactOptional(),
    searchTerm: z.string().nullable().exactOptional(),
    searchTerms: z.array(z.string()).nullable().exactOptional(),
    skip: z.int32().exactOptional(),
    suggestedSearch: z.string().nullable().exactOptional(),
    take: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'ErskineMaySectionSearchResultErskineMaySearch' })

export type ErskineMaySectionSearchResultErskineMaySearch = z.infer<
  typeof ErskineMaySectionSearchResultErskineMaySearchSchema
>
