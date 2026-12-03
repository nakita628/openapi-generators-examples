import * as z from 'zod'

export const AmendmentDecisionSchema = z
  .enum(['NoDecision', 'Withdrawn', 'Disagreed', 'NotMoved', 'Agreed'])
  .meta({ ref: 'AmendmentDecision' })

export type AmendmentDecision = z.infer<typeof AmendmentDecisionSchema>

export const AmendmentLineSchema = z
  .strictObject({
    hangingIndentation: z.string().nullable().exactOptional(),
    imageType: z.string().nullable().exactOptional(),
    indentation: z.int32().exactOptional(),
    isImage: z.boolean().exactOptional(),
    text: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AmendmentLine' })

export type AmendmentLine = z.infer<typeof AmendmentLineSchema>

export const AmendmentTypeSchema = z
  .enum(['EditLongTitle', 'EditBillBody', 'AddClauseOrSchedule', 'DeleteClauseOrSchedule'])
  .meta({ ref: 'AmendmentType' })

export type AmendmentType = z.infer<typeof AmendmentTypeSchema>

export const HouseSchema = z.enum(['All', 'Commons', 'Lords', 'Unassigned']).meta({ ref: 'House' })

export type House = z.infer<typeof HouseSchema>

export const AmendmentMemberSchema = z
  .strictObject({
    house: HouseSchema.exactOptional(),
    isLead: z.boolean().exactOptional(),
    memberFrom: z.string().nullable().exactOptional(),
    memberId: z.int32().exactOptional(),
    memberPage: z.string().nullable().exactOptional(),
    memberPhoto: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    party: z.string().nullable().exactOptional(),
    partyColour: z.string().nullable().exactOptional(),
    sortOrder: z.int32().exactOptional(),
  })
  .meta({ ref: 'AmendmentMember' })

export type AmendmentMember = z.infer<typeof AmendmentMemberSchema>

export const AmendmentDetailSchema = z
  .strictObject({
    amendmentId: z.int32().exactOptional(),
    amendmentLines: z.array(AmendmentLineSchema).nullable().exactOptional(),
    amendmentNote: z.string().nullable().exactOptional(),
    amendmentPosition: z.string().nullable().exactOptional(),
    amendmentType: AmendmentTypeSchema.exactOptional(),
    billId: z.int32().exactOptional(),
    billStageId: z.int32().exactOptional(),
    clause: z.int32().nullable().exactOptional(),
    decision: AmendmentDecisionSchema.exactOptional(),
    explanatoryText: z.string().nullable().exactOptional(),
    explanatoryTextPrefix: z.string().nullable().exactOptional(),
    lineNumber: z.int32().nullable().exactOptional(),
    marshalledListText: z.string().nullable().exactOptional(),
    pageNumber: z.int32().nullable().exactOptional(),
    schedule: z.int32().nullable().exactOptional(),
    sponsors: z.array(AmendmentMemberSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'AmendmentDetail' })

export type AmendmentDetail = z.infer<typeof AmendmentDetailSchema>

export const AmendmentSearchItemSchema = z
  .strictObject({
    amendmentId: z.int32().exactOptional(),
    amendmentPosition: z.string().nullable().exactOptional(),
    amendmentType: AmendmentTypeSchema.exactOptional(),
    billId: z.int32().exactOptional(),
    billStageId: z.int32().exactOptional(),
    clause: z.int32().nullable().exactOptional(),
    decision: AmendmentDecisionSchema.exactOptional(),
    lineNumber: z.int32().nullable().exactOptional(),
    marshalledListText: z.string().nullable().exactOptional(),
    pageNumber: z.int32().nullable().exactOptional(),
    schedule: z.int32().nullable().exactOptional(),
    sponsors: z.array(AmendmentMemberSchema).nullable().exactOptional(),
    summaryText: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'AmendmentSearchItem' })

export type AmendmentSearchItem = z.infer<typeof AmendmentSearchItemSchema>

export const AmendmentSearchItemSearchResultSchema = z
  .strictObject({
    items: z.array(AmendmentSearchItemSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'AmendmentSearchItemSearchResult' })

export type AmendmentSearchItemSearchResult = z.infer<typeof AmendmentSearchItemSearchResultSchema>

export const BillAgentSchema = z
  .strictObject({
    address: z.string().nullable().exactOptional(),
    email: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    phoneNo: z.string().nullable().exactOptional(),
    website: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'BillAgent' })

export type BillAgent = z.infer<typeof BillAgentSchema>

export const BillStageSittingSchema = z
  .strictObject({
    billId: z.int32().exactOptional(),
    billStageId: z.int32().exactOptional(),
    date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    stageId: z.int32().exactOptional(),
  })
  .meta({ ref: 'BillStageSitting' })

export type BillStageSitting = z.infer<typeof BillStageSittingSchema>

export const StageSummarySchema = z
  .strictObject({
    abbreviation: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    house: HouseSchema.exactOptional(),
    id: z.int32().exactOptional(),
    sessionId: z.int32().exactOptional(),
    sortOrder: z.int32().exactOptional(),
    stageId: z.int32().exactOptional(),
    stageSittings: z.array(BillStageSittingSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'StageSummary' })

export type StageSummary = z.infer<typeof StageSummarySchema>

export const PromoterSchema = z
  .strictObject({
    organisationName: z.string().nullable().exactOptional(),
    organisationUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Promoter' })

export type Promoter = z.infer<typeof PromoterSchema>

export const MemberSchema = z
  .strictObject({
    house: HouseSchema.exactOptional(),
    memberFrom: z.string().nullable().exactOptional(),
    memberId: z.int32().exactOptional(),
    memberPage: z.string().nullable().exactOptional(),
    memberPhoto: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    party: z.string().nullable().exactOptional(),
    partyColour: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const OrganisationSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Organisation' })

export type Organisation = z.infer<typeof OrganisationSchema>

export const SponsorSchema = z
  .strictObject({
    member: MemberSchema.exactOptional(),
    organisation: OrganisationSchema.exactOptional(),
    sortOrder: z.int32().exactOptional(),
  })
  .meta({ ref: 'Sponsor' })

export type Sponsor = z.infer<typeof SponsorSchema>

export const BillSchema = z
  .strictObject({
    agent: BillAgentSchema.exactOptional(),
    billId: z.int32().exactOptional(),
    billTypeId: z.int32().exactOptional(),
    billWithdrawn: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    currentHouse: HouseSchema.exactOptional(),
    currentStage: StageSummarySchema.exactOptional(),
    includedSessionIds: z.array(z.int32()).nullable().exactOptional(),
    introducedSessionId: z.int32().exactOptional(),
    isAct: z.boolean().exactOptional(),
    isDefeated: z.boolean().exactOptional(),
    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
    longTitle: z.string().nullable().exactOptional(),
    originatingHouse: HouseSchema.exactOptional(),
    petitionInformation: z.string().nullable().exactOptional(),
    petitioningPeriod: z.string().nullable().exactOptional(),
    promoters: z.array(PromoterSchema).nullable().exactOptional(),
    shortTitle: z.string().nullable().exactOptional(),
    sponsors: z.array(SponsorSchema).nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Bill' })

export type Bill = z.infer<typeof BillSchema>

export const PublicationDocumentSchema = z
  .strictObject({
    contentLength: z.int32().exactOptional(),
    contentType: z.string().nullable().exactOptional(),
    filename: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
  })
  .meta({ ref: 'PublicationDocument' })

export type PublicationDocument = z.infer<typeof PublicationDocumentSchema>

export const PublicationLinkSchema = z
  .strictObject({
    contentType: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PublicationLink' })

export type PublicationLink = z.infer<typeof PublicationLinkSchema>

export const PublicationTypeSchema = z
  .strictObject({
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PublicationType' })

export type PublicationType = z.infer<typeof PublicationTypeSchema>

export const BillPublicationSchema = z
  .strictObject({
    displayDate: z.iso.datetime({ offset: true }).exactOptional(),
    files: z.array(PublicationDocumentSchema).nullable().exactOptional(),
    house: HouseSchema.exactOptional(),
    id: z.int32().exactOptional(),
    links: z.array(PublicationLinkSchema).nullable().exactOptional(),
    publicationType: PublicationTypeSchema.exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'BillPublication' })

export type BillPublication = z.infer<typeof BillPublicationSchema>

export const BillPublicationListSchema = z
  .strictObject({
    billId: z.int32().exactOptional(),
    publications: z.array(BillPublicationSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BillPublicationList' })

export type BillPublicationList = z.infer<typeof BillPublicationListSchema>

export const BillSortOrderSchema = z
  .enum(['TitleAscending', 'TitleDescending', 'DateUpdatedAscending', 'DateUpdatedDescending'])
  .meta({ ref: 'BillSortOrder' })

export type BillSortOrder = z.infer<typeof BillSortOrderSchema>

export const CommitteeHouseSchema = z
  .enum(['Commons', 'Lords', 'Joint'])
  .meta({ ref: 'CommitteeHouse' })

export type CommitteeHouse = z.infer<typeof CommitteeHouseSchema>

export const CommitteeSchema = z
  .strictObject({
    category: z.string().nullable().exactOptional(),
    house: CommitteeHouseSchema.exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Committee' })

export type Committee = z.infer<typeof CommitteeSchema>

export const BillStageDetailsSchema = z
  .strictObject({
    abbreviation: z.string().nullable().exactOptional(),
    committee: CommitteeSchema.exactOptional(),
    description: z.string().nullable().exactOptional(),
    house: HouseSchema.exactOptional(),
    id: z.int32().exactOptional(),
    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
    nextStageBillStageId: z.int32().nullable().exactOptional(),
    previousStageBillStageId: z.int32().nullable().exactOptional(),
    sessionId: z.int32().exactOptional(),
    sortOrder: z.int32().exactOptional(),
    stageId: z.int32().exactOptional(),
    stageSittings: z.array(BillStageSittingSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BillStageDetails' })

export type BillStageDetails = z.infer<typeof BillStageDetailsSchema>

export const PublicationSchema = z
  .strictObject({
    displayDate: z.iso.datetime({ offset: true }).exactOptional(),
    files: z.array(PublicationDocumentSchema).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    links: z.array(PublicationLinkSchema).nullable().exactOptional(),
    publicationType: PublicationTypeSchema.exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Publication' })

export type Publication = z.infer<typeof PublicationSchema>

export const BillStageSittingPublicationListSchema = z
  .strictObject({
    publications: z.array(PublicationSchema).nullable().exactOptional(),
    sittingId: z.int32().exactOptional(),
  })
  .meta({ ref: 'BillStageSittingPublicationList' })

export type BillStageSittingPublicationList = z.infer<typeof BillStageSittingPublicationListSchema>

export const BillStagePublicationListSchema = z
  .strictObject({
    billStageId: z.int32().exactOptional(),
    publications: z.array(PublicationSchema).nullable().exactOptional(),
    sittings: z.array(BillStageSittingPublicationListSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BillStagePublicationList' })

export type BillStagePublicationList = z.infer<typeof BillStagePublicationListSchema>

export const BillStageSittingSearchResultSchema = z
  .strictObject({
    items: z.array(BillStageSittingSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'BillStageSittingSearchResult' })

export type BillStageSittingSearchResult = z.infer<typeof BillStageSittingSearchResultSchema>

export const BillSummarySchema = z
  .strictObject({
    billId: z.int32().exactOptional(),
    billTypeId: z.int32().exactOptional(),
    billWithdrawn: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    currentHouse: HouseSchema.exactOptional(),
    currentStage: StageSummarySchema.exactOptional(),
    includedSessionIds: z.array(z.int32()).nullable().exactOptional(),
    introducedSessionId: z.int32().exactOptional(),
    isAct: z.boolean().exactOptional(),
    isDefeated: z.boolean().exactOptional(),
    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
    originatingHouse: HouseSchema.exactOptional(),
    shortTitle: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'BillSummary' })

export type BillSummary = z.infer<typeof BillSummarySchema>

export const BillSummarySearchResultSchema = z
  .strictObject({
    items: z.array(BillSummarySchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'BillSummarySearchResult' })

export type BillSummarySearchResult = z.infer<typeof BillSummarySearchResultSchema>

export const BillTypeCategorySchema = z
  .enum(['Public', 'Private', 'Hybrid'])
  .meta({ ref: 'BillTypeCategory' })

export type BillTypeCategory = z.infer<typeof BillTypeCategorySchema>

export const BillTypeSchema = z
  .strictObject({
    category: BillTypeCategorySchema.exactOptional(),
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'BillType' })

export type BillType = z.infer<typeof BillTypeSchema>

export const BillTypeSearchResultSchema = z
  .strictObject({
    items: z.array(BillTypeSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'BillTypeSearchResult' })

export type BillTypeSearchResult = z.infer<typeof BillTypeSearchResultSchema>

export const DecisionSchema = z
  .enum(['All', 'NoDecision', 'Withdrawn', 'Disagreed', 'NotMoved', 'Agreed'])
  .meta({ ref: 'Decision' })

export type Decision = z.infer<typeof DecisionSchema>

export const NewsArticlesSummarySchema = z
  .strictObject({
    content: z.string().nullable().exactOptional(),
    displayDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NewsArticlesSummary' })

export type NewsArticlesSummary = z.infer<typeof NewsArticlesSummarySchema>

export const NewsArticlesSummarySearchResultSchema = z
  .strictObject({
    items: z.array(NewsArticlesSummarySchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'NewsArticlesSummarySearchResult' })

export type NewsArticlesSummarySearchResult = z.infer<typeof NewsArticlesSummarySearchResultSchema>

export const OriginatingHouseSchema = z
  .enum(['All', 'Commons', 'Lords'])
  .meta({ ref: 'OriginatingHouse' })

export type OriginatingHouse = z.infer<typeof OriginatingHouseSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )
  .meta({ ref: 'ProblemDetails' })

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const PublicationTypeSearchResultSchema = z
  .strictObject({
    items: z.array(PublicationTypeSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'PublicationTypeSearchResult' })

export type PublicationTypeSearchResult = z.infer<typeof PublicationTypeSearchResultSchema>

export const StageReferenceSchema = z
  .strictObject({
    house: HouseSchema.exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'StageReference' })

export type StageReference = z.infer<typeof StageReferenceSchema>

export const StageReferenceSearchResultSchema = z
  .strictObject({
    items: z.array(StageReferenceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'StageReferenceSearchResult' })

export type StageReferenceSearchResult = z.infer<typeof StageReferenceSearchResultSchema>

export const StageSummarySearchResultSchema = z
  .strictObject({
    items: z.array(StageSummarySchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'StageSummarySearchResult' })

export type StageSummarySearchResult = z.infer<typeof StageSummarySearchResultSchema>
