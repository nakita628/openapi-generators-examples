import { type } from 'arktype'

export const AmendmentDecisionSchema = type(
  "'NoDecision' | 'Withdrawn' | 'Disagreed' | 'NotMoved' | 'Agreed'",
)

export type AmendmentDecision = typeof AmendmentDecisionSchema.infer

export const AmendmentLineSchema = type({
  'hangingIndentation?': 'string | null',
  'imageType?': 'string | null',
  'indentation?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isImage?': 'boolean',
  'text?': 'string | null',
  '+': 'reject',
})

export type AmendmentLine = typeof AmendmentLineSchema.infer

export const AmendmentTypeSchema = type(
  "'EditLongTitle' | 'EditBillBody' | 'AddClauseOrSchedule' | 'DeleteClauseOrSchedule'",
)

export type AmendmentType = typeof AmendmentTypeSchema.infer

export const HouseSchema = type("'All' | 'Commons' | 'Lords' | 'Unassigned'")

export type House = typeof HouseSchema.infer

export const AmendmentMemberSchema = type({
  'house?': HouseSchema,
  'isLead?': 'boolean',
  'memberFrom?': 'string | null',
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'memberPage?': 'string | null',
  'memberPhoto?': 'string | null',
  'name?': 'string | null',
  'party?': 'string | null',
  'partyColour?': 'string | null',
  'sortOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AmendmentMember = typeof AmendmentMemberSchema.infer

export const AmendmentDetailSchema = type({
  'amendmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'amendmentLines?': type(type(AmendmentLineSchema).array()).or('null'),
  'amendmentNote?': 'string | null',
  'amendmentPosition?': 'string | null',
  'amendmentType?': AmendmentTypeSchema,
  'billId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billStageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clause?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'decision?': AmendmentDecisionSchema,
  'explanatoryText?': 'string | null',
  'explanatoryTextPrefix?': 'string | null',
  'lineNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'marshalledListText?': 'string | null',
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'schedule?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sponsors?': type(type(AmendmentMemberSchema).array()).or('null'),
  '+': 'reject',
})

export type AmendmentDetail = typeof AmendmentDetailSchema.infer

export const AmendmentSearchItemSchema = type({
  'amendmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'amendmentPosition?': 'string | null',
  'amendmentType?': AmendmentTypeSchema,
  'billId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billStageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clause?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'decision?': AmendmentDecisionSchema,
  'lineNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'marshalledListText?': 'string | null',
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'schedule?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sponsors?': type(type(AmendmentMemberSchema).array()).or('null'),
  'summaryText?': 'string[] | null',
  '+': 'reject',
})

export type AmendmentSearchItem = typeof AmendmentSearchItemSchema.infer

export const AmendmentSearchItemSearchResultSchema = type({
  'items?': type(type(AmendmentSearchItemSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AmendmentSearchItemSearchResult = typeof AmendmentSearchItemSearchResultSchema.infer

export const BillAgentSchema = type({
  'address?': 'string | null',
  'email?': 'string | null',
  'name?': 'string | null',
  'phoneNo?': 'string | null',
  'website?': 'string | null',
  '+': 'reject',
})

export type BillAgent = typeof BillAgentSchema.infer

export const BillStageSittingSchema = type({
  'billId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billStageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BillStageSitting = typeof BillStageSittingSchema.infer

export const StageSummarySchema = type({
  'abbreviation?': 'string | null',
  'description?': 'string | null',
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sessionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stageSittings?': type(type(BillStageSittingSchema).array()).or('null'),
  '+': 'reject',
})

export type StageSummary = typeof StageSummarySchema.infer

export const PromoterSchema = type({
  'organisationName?': 'string | null',
  'organisationUrl?': 'string | null',
  '+': 'reject',
})

export type Promoter = typeof PromoterSchema.infer

export const MemberSchema = type({
  'house?': HouseSchema,
  'memberFrom?': 'string | null',
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'memberPage?': 'string | null',
  'memberPhoto?': 'string | null',
  'name?': 'string | null',
  'party?': 'string | null',
  'partyColour?': 'string | null',
  '+': 'reject',
})

export type Member = typeof MemberSchema.infer

export const OrganisationSchema = type({
  'name?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type Organisation = typeof OrganisationSchema.infer

export const SponsorSchema = type({
  'member?': MemberSchema,
  'organisation?': OrganisationSchema,
  'sortOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type Sponsor = typeof SponsorSchema.infer

export const BillSchema = type({
  'agent?': BillAgentSchema,
  'billId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billTypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billWithdrawn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'currentHouse?': HouseSchema,
  'currentStage?': StageSummarySchema,
  'includedSessionIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'introducedSessionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isAct?': 'boolean',
  'isDefeated?': 'boolean',
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'longTitle?': 'string | null',
  'originatingHouse?': HouseSchema,
  'petitionInformation?': 'string | null',
  'petitioningPeriod?': 'string | null',
  'promoters?': type(type(PromoterSchema).array()).or('null'),
  'shortTitle?': 'string | null',
  'sponsors?': type(type(SponsorSchema).array()).or('null'),
  'summary?': 'string | null',
  '+': 'reject',
})

export type Bill = typeof BillSchema.infer

export const PublicationDocumentSchema = type({
  'contentLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'contentType?': 'string | null',
  'filename?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PublicationDocument = typeof PublicationDocumentSchema.infer

export const PublicationLinkSchema = type({
  'contentType?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type PublicationLink = typeof PublicationLinkSchema.infer

export const PublicationTypeSchema = type({
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type PublicationType = typeof PublicationTypeSchema.infer

export const BillPublicationSchema = type({
  'displayDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'files?': type(type(PublicationDocumentSchema).array()).or('null'),
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(PublicationLinkSchema).array()).or('null'),
  'publicationType?': PublicationTypeSchema,
  'title?': 'string | null',
  '+': 'reject',
})

export type BillPublication = typeof BillPublicationSchema.infer

export const BillPublicationListSchema = type({
  'billId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'publications?': type(type(BillPublicationSchema).array()).or('null'),
  '+': 'reject',
})

export type BillPublicationList = typeof BillPublicationListSchema.infer

export const BillSortOrderSchema = type(
  "'TitleAscending' | 'TitleDescending' | 'DateUpdatedAscending' | 'DateUpdatedDescending'",
)

export type BillSortOrder = typeof BillSortOrderSchema.infer

export const CommitteeHouseSchema = type("'Commons' | 'Lords' | 'Joint'")

export type CommitteeHouse = typeof CommitteeHouseSchema.infer

export const CommitteeSchema = type({
  'category?': 'string | null',
  'house?': CommitteeHouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type Committee = typeof CommitteeSchema.infer

export const BillStageDetailsSchema = type({
  'abbreviation?': 'string | null',
  'committee?': CommitteeSchema,
  'description?': 'string | null',
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nextStageBillStageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'previousStageBillStageId?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sessionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stageSittings?': type(type(BillStageSittingSchema).array()).or('null'),
  '+': 'reject',
})

export type BillStageDetails = typeof BillStageDetailsSchema.infer

export const PublicationSchema = type({
  'displayDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'files?': type(type(PublicationDocumentSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(PublicationLinkSchema).array()).or('null'),
  'publicationType?': PublicationTypeSchema,
  'title?': 'string | null',
  '+': 'reject',
})

export type Publication = typeof PublicationSchema.infer

export const BillStageSittingPublicationListSchema = type({
  'publications?': type(type(PublicationSchema).array()).or('null'),
  'sittingId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BillStageSittingPublicationList = typeof BillStageSittingPublicationListSchema.infer

export const BillStagePublicationListSchema = type({
  'billStageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'publications?': type(type(PublicationSchema).array()).or('null'),
  'sittings?': type(type(BillStageSittingPublicationListSchema).array()).or('null'),
  '+': 'reject',
})

export type BillStagePublicationList = typeof BillStagePublicationListSchema.infer

export const BillStageSittingSearchResultSchema = type({
  'items?': type(type(BillStageSittingSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BillStageSittingSearchResult = typeof BillStageSittingSearchResultSchema.infer

export const BillSummarySchema = type({
  'billId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billTypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billWithdrawn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'currentHouse?': HouseSchema,
  'currentStage?': StageSummarySchema,
  'includedSessionIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'introducedSessionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isAct?': 'boolean',
  'isDefeated?': 'boolean',
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'originatingHouse?': HouseSchema,
  'shortTitle?': 'string | null',
  '+': 'reject',
})

export type BillSummary = typeof BillSummarySchema.infer

export const BillSummarySearchResultSchema = type({
  'items?': type(type(BillSummarySchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BillSummarySearchResult = typeof BillSummarySearchResultSchema.infer

export const BillTypeCategorySchema = type("'Public' | 'Private' | 'Hybrid'")

export type BillTypeCategory = typeof BillTypeCategorySchema.infer

export const BillTypeSchema = type({
  'category?': BillTypeCategorySchema,
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type BillType = typeof BillTypeSchema.infer

export const BillTypeSearchResultSchema = type({
  'items?': type(type(BillTypeSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BillTypeSearchResult = typeof BillTypeSearchResultSchema.infer

export const DecisionSchema = type(
  "'All' | 'NoDecision' | 'Withdrawn' | 'Disagreed' | 'NotMoved' | 'Agreed'",
)

export type Decision = typeof DecisionSchema.infer

export const NewsArticlesSummarySchema = type({
  'content?': 'string | null',
  'displayDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
})

export type NewsArticlesSummary = typeof NewsArticlesSummarySchema.infer

export const NewsArticlesSummarySearchResultSchema = type({
  'items?': type(type(NewsArticlesSummarySchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type NewsArticlesSummarySearchResult = typeof NewsArticlesSummarySearchResultSchema.infer

export const OriginatingHouseSchema = type("'All' | 'Commons' | 'Lords'")

export type OriginatingHouse = typeof OriginatingHouseSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string | null',
  'instance?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
      type('unknown').allows(value),
  ),
)

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const PublicationTypeSearchResultSchema = type({
  'items?': type(type(PublicationTypeSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PublicationTypeSearchResult = typeof PublicationTypeSearchResultSchema.infer

export const StageReferenceSchema = type({
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type StageReference = typeof StageReferenceSchema.infer

export const StageReferenceSearchResultSchema = type({
  'items?': type(type(StageReferenceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type StageReferenceSearchResult = typeof StageReferenceSearchResultSchema.infer

export const StageSummarySearchResultSchema = type({
  'items?': type(type(StageSummarySchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type StageSummarySearchResult = typeof StageSummarySearchResultSchema.infer
