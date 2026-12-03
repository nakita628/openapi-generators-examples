import { Type, type Static } from 'typebox'

export const AmendmentDecisionSchema = Type.Union(
  [
    Type.Literal('NoDecision'),
    Type.Literal('Withdrawn'),
    Type.Literal('Disagreed'),
    Type.Literal('NotMoved'),
    Type.Literal('Agreed'),
  ],
  { ref: 'AmendmentDecision' },
)

export type AmendmentDecision = Static<typeof AmendmentDecisionSchema>

export const AmendmentLineSchema = Type.Object(
  {
    hangingIndentation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    indentation: Type.Optional(Type.Integer()),
    isImage: Type.Optional(Type.Boolean()),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AmendmentLine', additionalProperties: false },
)

export type AmendmentLine = Static<typeof AmendmentLineSchema>

export const AmendmentTypeSchema = Type.Union(
  [
    Type.Literal('EditLongTitle'),
    Type.Literal('EditBillBody'),
    Type.Literal('AddClauseOrSchedule'),
    Type.Literal('DeleteClauseOrSchedule'),
  ],
  { ref: 'AmendmentType' },
)

export type AmendmentType = Static<typeof AmendmentTypeSchema>

export const HouseSchema = Type.Union(
  [Type.Literal('All'), Type.Literal('Commons'), Type.Literal('Lords'), Type.Literal('Unassigned')],
  { ref: 'House' },
)

export type House = Static<typeof HouseSchema>

export const AmendmentMemberSchema = Type.Object(
  {
    house: Type.Optional(HouseSchema),
    isLead: Type.Optional(Type.Boolean()),
    memberFrom: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberId: Type.Optional(Type.Integer()),
    memberPage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberPhoto: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    party: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partyColour: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortOrder: Type.Optional(Type.Integer()),
  },
  { ref: 'AmendmentMember', additionalProperties: false },
)

export type AmendmentMember = Static<typeof AmendmentMemberSchema>

export const AmendmentDetailSchema = Type.Object(
  {
    amendmentId: Type.Optional(Type.Integer()),
    amendmentLines: Type.Optional(Type.Union([Type.Array(AmendmentLineSchema), Type.Null()])),
    amendmentNote: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendmentPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendmentType: Type.Optional(AmendmentTypeSchema),
    billId: Type.Optional(Type.Integer()),
    billStageId: Type.Optional(Type.Integer()),
    clause: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    decision: Type.Optional(AmendmentDecisionSchema),
    explanatoryText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    explanatoryTextPrefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lineNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    marshalledListText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pageNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    schedule: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sponsors: Type.Optional(Type.Union([Type.Array(AmendmentMemberSchema), Type.Null()])),
  },
  { ref: 'AmendmentDetail', additionalProperties: false },
)

export type AmendmentDetail = Static<typeof AmendmentDetailSchema>

export const AmendmentSearchItemSchema = Type.Object(
  {
    amendmentId: Type.Optional(Type.Integer()),
    amendmentPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendmentType: Type.Optional(AmendmentTypeSchema),
    billId: Type.Optional(Type.Integer()),
    billStageId: Type.Optional(Type.Integer()),
    clause: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    decision: Type.Optional(AmendmentDecisionSchema),
    lineNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    marshalledListText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pageNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    schedule: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sponsors: Type.Optional(Type.Union([Type.Array(AmendmentMemberSchema), Type.Null()])),
    summaryText: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'AmendmentSearchItem', additionalProperties: false },
)

export type AmendmentSearchItem = Static<typeof AmendmentSearchItemSchema>

export const AmendmentSearchItemSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(AmendmentSearchItemSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'AmendmentSearchItemSearchResult', additionalProperties: false },
)

export type AmendmentSearchItemSearchResult = Static<typeof AmendmentSearchItemSearchResultSchema>

export const BillAgentSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phoneNo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BillAgent', additionalProperties: false },
)

export type BillAgent = Static<typeof BillAgentSchema>

export const BillStageSittingSchema = Type.Object(
  {
    billId: Type.Optional(Type.Integer()),
    billStageId: Type.Optional(Type.Integer()),
    date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    stageId: Type.Optional(Type.Integer()),
  },
  { ref: 'BillStageSitting', additionalProperties: false },
)

export type BillStageSitting = Static<typeof BillStageSittingSchema>

export const StageSummarySchema = Type.Object(
  {
    abbreviation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    house: Type.Optional(HouseSchema),
    id: Type.Optional(Type.Integer()),
    sessionId: Type.Optional(Type.Integer()),
    sortOrder: Type.Optional(Type.Integer()),
    stageId: Type.Optional(Type.Integer()),
    stageSittings: Type.Optional(Type.Union([Type.Array(BillStageSittingSchema), Type.Null()])),
  },
  { ref: 'StageSummary', additionalProperties: false },
)

export type StageSummary = Static<typeof StageSummarySchema>

export const PromoterSchema = Type.Object(
  {
    organisationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    organisationUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Promoter', additionalProperties: false },
)

export type Promoter = Static<typeof PromoterSchema>

export const MemberSchema = Type.Object(
  {
    house: Type.Optional(HouseSchema),
    memberFrom: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberId: Type.Optional(Type.Integer()),
    memberPage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberPhoto: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    party: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partyColour: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Member', additionalProperties: false },
)

export type Member = Static<typeof MemberSchema>

export const OrganisationSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Organisation', additionalProperties: false },
)

export type Organisation = Static<typeof OrganisationSchema>

export const SponsorSchema = Type.Object(
  {
    member: Type.Optional(MemberSchema),
    organisation: Type.Optional(OrganisationSchema),
    sortOrder: Type.Optional(Type.Integer()),
  },
  { ref: 'Sponsor', additionalProperties: false },
)

export type Sponsor = Static<typeof SponsorSchema>

export const BillSchema = Type.Object(
  {
    agent: Type.Optional(BillAgentSchema),
    billId: Type.Optional(Type.Integer()),
    billTypeId: Type.Optional(Type.Integer()),
    billWithdrawn: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    currentHouse: Type.Optional(HouseSchema),
    currentStage: Type.Optional(StageSummarySchema),
    includedSessionIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    introducedSessionId: Type.Optional(Type.Integer()),
    isAct: Type.Optional(Type.Boolean()),
    isDefeated: Type.Optional(Type.Boolean()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    longTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originatingHouse: Type.Optional(HouseSchema),
    petitionInformation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    petitioningPeriod: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    promoters: Type.Optional(Type.Union([Type.Array(PromoterSchema), Type.Null()])),
    shortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sponsors: Type.Optional(Type.Union([Type.Array(SponsorSchema), Type.Null()])),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Bill', additionalProperties: false },
)

export type Bill = Static<typeof BillSchema>

export const PublicationDocumentSchema = Type.Object(
  {
    contentLength: Type.Optional(Type.Integer()),
    contentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'PublicationDocument', additionalProperties: false },
)

export type PublicationDocument = Static<typeof PublicationDocumentSchema>

export const PublicationLinkSchema = Type.Object(
  {
    contentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PublicationLink', additionalProperties: false },
)

export type PublicationLink = Static<typeof PublicationLinkSchema>

export const PublicationTypeSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PublicationType', additionalProperties: false },
)

export type PublicationType = Static<typeof PublicationTypeSchema>

export const BillPublicationSchema = Type.Object(
  {
    displayDate: Type.Optional(Type.String({ format: 'date-time' })),
    files: Type.Optional(Type.Union([Type.Array(PublicationDocumentSchema), Type.Null()])),
    house: Type.Optional(HouseSchema),
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(PublicationLinkSchema), Type.Null()])),
    publicationType: Type.Optional(PublicationTypeSchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BillPublication', additionalProperties: false },
)

export type BillPublication = Static<typeof BillPublicationSchema>

export const BillPublicationListSchema = Type.Object(
  {
    billId: Type.Optional(Type.Integer()),
    publications: Type.Optional(Type.Union([Type.Array(BillPublicationSchema), Type.Null()])),
  },
  { ref: 'BillPublicationList', additionalProperties: false },
)

export type BillPublicationList = Static<typeof BillPublicationListSchema>

export const BillSortOrderSchema = Type.Union(
  [
    Type.Literal('TitleAscending'),
    Type.Literal('TitleDescending'),
    Type.Literal('DateUpdatedAscending'),
    Type.Literal('DateUpdatedDescending'),
  ],
  { ref: 'BillSortOrder' },
)

export type BillSortOrder = Static<typeof BillSortOrderSchema>

export const CommitteeHouseSchema = Type.Union(
  [Type.Literal('Commons'), Type.Literal('Lords'), Type.Literal('Joint')],
  { ref: 'CommitteeHouse' },
)

export type CommitteeHouse = Static<typeof CommitteeHouseSchema>

export const CommitteeSchema = Type.Object(
  {
    category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    house: Type.Optional(CommitteeHouseSchema),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Committee', additionalProperties: false },
)

export type Committee = Static<typeof CommitteeSchema>

export const BillStageDetailsSchema = Type.Object(
  {
    abbreviation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee: Type.Optional(CommitteeSchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    house: Type.Optional(HouseSchema),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    nextStageBillStageId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    previousStageBillStageId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sessionId: Type.Optional(Type.Integer()),
    sortOrder: Type.Optional(Type.Integer()),
    stageId: Type.Optional(Type.Integer()),
    stageSittings: Type.Optional(Type.Union([Type.Array(BillStageSittingSchema), Type.Null()])),
  },
  { ref: 'BillStageDetails', additionalProperties: false },
)

export type BillStageDetails = Static<typeof BillStageDetailsSchema>

export const PublicationSchema = Type.Object(
  {
    displayDate: Type.Optional(Type.String({ format: 'date-time' })),
    files: Type.Optional(Type.Union([Type.Array(PublicationDocumentSchema), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(PublicationLinkSchema), Type.Null()])),
    publicationType: Type.Optional(PublicationTypeSchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Publication', additionalProperties: false },
)

export type Publication = Static<typeof PublicationSchema>

export const BillStageSittingPublicationListSchema = Type.Object(
  {
    publications: Type.Optional(Type.Union([Type.Array(PublicationSchema), Type.Null()])),
    sittingId: Type.Optional(Type.Integer()),
  },
  { ref: 'BillStageSittingPublicationList', additionalProperties: false },
)

export type BillStageSittingPublicationList = Static<typeof BillStageSittingPublicationListSchema>

export const BillStagePublicationListSchema = Type.Object(
  {
    billStageId: Type.Optional(Type.Integer()),
    publications: Type.Optional(Type.Union([Type.Array(PublicationSchema), Type.Null()])),
    sittings: Type.Optional(
      Type.Union([Type.Array(BillStageSittingPublicationListSchema), Type.Null()]),
    ),
  },
  { ref: 'BillStagePublicationList', additionalProperties: false },
)

export type BillStagePublicationList = Static<typeof BillStagePublicationListSchema>

export const BillStageSittingSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(BillStageSittingSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'BillStageSittingSearchResult', additionalProperties: false },
)

export type BillStageSittingSearchResult = Static<typeof BillStageSittingSearchResultSchema>

export const BillSummarySchema = Type.Object(
  {
    billId: Type.Optional(Type.Integer()),
    billTypeId: Type.Optional(Type.Integer()),
    billWithdrawn: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    currentHouse: Type.Optional(HouseSchema),
    currentStage: Type.Optional(StageSummarySchema),
    includedSessionIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    introducedSessionId: Type.Optional(Type.Integer()),
    isAct: Type.Optional(Type.Boolean()),
    isDefeated: Type.Optional(Type.Boolean()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    originatingHouse: Type.Optional(HouseSchema),
    shortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BillSummary', additionalProperties: false },
)

export type BillSummary = Static<typeof BillSummarySchema>

export const BillSummarySearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(BillSummarySchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'BillSummarySearchResult', additionalProperties: false },
)

export type BillSummarySearchResult = Static<typeof BillSummarySearchResultSchema>

export const BillTypeCategorySchema = Type.Union(
  [Type.Literal('Public'), Type.Literal('Private'), Type.Literal('Hybrid')],
  { ref: 'BillTypeCategory' },
)

export type BillTypeCategory = Static<typeof BillTypeCategorySchema>

export const BillTypeSchema = Type.Object(
  {
    category: Type.Optional(BillTypeCategorySchema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BillType', additionalProperties: false },
)

export type BillType = Static<typeof BillTypeSchema>

export const BillTypeSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(BillTypeSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'BillTypeSearchResult', additionalProperties: false },
)

export type BillTypeSearchResult = Static<typeof BillTypeSearchResultSchema>

export const DecisionSchema = Type.Union(
  [
    Type.Literal('All'),
    Type.Literal('NoDecision'),
    Type.Literal('Withdrawn'),
    Type.Literal('Disagreed'),
    Type.Literal('NotMoved'),
    Type.Literal('Agreed'),
  ],
  { ref: 'Decision' },
)

export type Decision = Static<typeof DecisionSchema>

export const NewsArticlesSummarySchema = Type.Object(
  {
    content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    displayDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NewsArticlesSummary', additionalProperties: false },
)

export type NewsArticlesSummary = Static<typeof NewsArticlesSummarySchema>

export const NewsArticlesSummarySearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(NewsArticlesSummarySchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'NewsArticlesSummarySearchResult', additionalProperties: false },
)

export type NewsArticlesSummarySearchResult = Static<typeof NewsArticlesSummarySearchResultSchema>

export const OriginatingHouseSchema = Type.Union(
  [Type.Literal('All'), Type.Literal('Commons'), Type.Literal('Lords')],
  { ref: 'OriginatingHouse' },
)

export type OriginatingHouse = Static<typeof OriginatingHouseSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProblemDetails', additionalProperties: Type.Any() },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const PublicationTypeSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(PublicationTypeSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'PublicationTypeSearchResult', additionalProperties: false },
)

export type PublicationTypeSearchResult = Static<typeof PublicationTypeSearchResultSchema>

export const StageReferenceSchema = Type.Object(
  {
    house: Type.Optional(HouseSchema),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StageReference', additionalProperties: false },
)

export type StageReference = Static<typeof StageReferenceSchema>

export const StageReferenceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(StageReferenceSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'StageReferenceSearchResult', additionalProperties: false },
)

export type StageReferenceSearchResult = Static<typeof StageReferenceSearchResultSchema>

export const StageSummarySearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(StageSummarySchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'StageSummarySearchResult', additionalProperties: false },
)

export type StageSummarySearchResult = Static<typeof StageSummarySearchResultSchema>
