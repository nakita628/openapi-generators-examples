import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AmendmentDecisionSchema = z.enum([
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type AmendmentDecision = z.infer<typeof AmendmentDecisionSchema>

export const AmendmentLineSchema = z.strictObject({
  hangingIndentation: z.string().nullable().exactOptional(),
  imageType: z.string().nullable().exactOptional(),
  indentation: z.int32().exactOptional(),
  isImage: z.boolean().exactOptional(),
  text: z.string().nullable().exactOptional(),
})

export type AmendmentLine = z.infer<typeof AmendmentLineSchema>

export const AmendmentTypeSchema = z.enum([
  'EditLongTitle',
  'EditBillBody',
  'AddClauseOrSchedule',
  'DeleteClauseOrSchedule',
])

export type AmendmentType = z.infer<typeof AmendmentTypeSchema>

export const HouseSchema = z.enum(['All', 'Commons', 'Lords', 'Unassigned'])

export type House = z.infer<typeof HouseSchema>

export const AmendmentMemberSchema = z.strictObject({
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

export type AmendmentMember = z.infer<typeof AmendmentMemberSchema>

export const AmendmentDetailSchema = z.strictObject({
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

export type AmendmentDetail = z.infer<typeof AmendmentDetailSchema>

export const AmendmentSearchItemSchema = z.strictObject({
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

export type AmendmentSearchItem = z.infer<typeof AmendmentSearchItemSchema>

export const AmendmentSearchItemSearchResultSchema = z.strictObject({
  items: z.array(AmendmentSearchItemSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type AmendmentSearchItemSearchResult = z.infer<typeof AmendmentSearchItemSearchResultSchema>

export const BillAgentSchema = z.strictObject({
  address: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  phoneNo: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type BillAgent = z.infer<typeof BillAgentSchema>

export const BillStageSittingSchema = z.strictObject({
  billId: z.int32().exactOptional(),
  billStageId: z.int32().exactOptional(),
  date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  stageId: z.int32().exactOptional(),
})

export type BillStageSitting = z.infer<typeof BillStageSittingSchema>

export const StageSummarySchema = z.strictObject({
  abbreviation: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  sessionId: z.int32().exactOptional(),
  sortOrder: z.int32().exactOptional(),
  stageId: z.int32().exactOptional(),
  stageSittings: z.array(BillStageSittingSchema).nullable().exactOptional(),
})

export type StageSummary = z.infer<typeof StageSummarySchema>

export const PromoterSchema = z.strictObject({
  organisationName: z.string().nullable().exactOptional(),
  organisationUrl: z.string().nullable().exactOptional(),
})

export type Promoter = z.infer<typeof PromoterSchema>

export const MemberSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  memberFrom: z.string().nullable().exactOptional(),
  memberId: z.int32().exactOptional(),
  memberPage: z.string().nullable().exactOptional(),
  memberPhoto: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  party: z.string().nullable().exactOptional(),
  partyColour: z.string().nullable().exactOptional(),
})

export type Member = z.infer<typeof MemberSchema>

export const OrganisationSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type Organisation = z.infer<typeof OrganisationSchema>

export const SponsorSchema = z.strictObject({
  member: MemberSchema.exactOptional(),
  organisation: OrganisationSchema.exactOptional(),
  sortOrder: z.int32().exactOptional(),
})

export type Sponsor = z.infer<typeof SponsorSchema>

export const BillSchema = z.strictObject({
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

export type Bill = z.infer<typeof BillSchema>

export const PublicationDocumentSchema = z.strictObject({
  contentLength: z.int32().exactOptional(),
  contentType: z.string().nullable().exactOptional(),
  filename: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
})

export type PublicationDocument = z.infer<typeof PublicationDocumentSchema>

export const PublicationLinkSchema = z.strictObject({
  contentType: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type PublicationLink = z.infer<typeof PublicationLinkSchema>

export const PublicationTypeSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type PublicationType = z.infer<typeof PublicationTypeSchema>

export const BillPublicationSchema = z.strictObject({
  displayDate: z.iso.datetime({ offset: true }).exactOptional(),
  files: z.array(PublicationDocumentSchema).nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  links: z.array(PublicationLinkSchema).nullable().exactOptional(),
  publicationType: PublicationTypeSchema.exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type BillPublication = z.infer<typeof BillPublicationSchema>

export const BillPublicationListSchema = z.strictObject({
  billId: z.int32().exactOptional(),
  publications: z.array(BillPublicationSchema).nullable().exactOptional(),
})

export type BillPublicationList = z.infer<typeof BillPublicationListSchema>

export const BillSortOrderSchema = z.enum([
  'TitleAscending',
  'TitleDescending',
  'DateUpdatedAscending',
  'DateUpdatedDescending',
])

export type BillSortOrder = z.infer<typeof BillSortOrderSchema>

export const CommitteeHouseSchema = z.enum(['Commons', 'Lords', 'Joint'])

export type CommitteeHouse = z.infer<typeof CommitteeHouseSchema>

export const CommitteeSchema = z.strictObject({
  category: z.string().nullable().exactOptional(),
  house: CommitteeHouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type Committee = z.infer<typeof CommitteeSchema>

export const BillStageDetailsSchema = z.strictObject({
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

export type BillStageDetails = z.infer<typeof BillStageDetailsSchema>

export const PublicationSchema = z.strictObject({
  displayDate: z.iso.datetime({ offset: true }).exactOptional(),
  files: z.array(PublicationDocumentSchema).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  links: z.array(PublicationLinkSchema).nullable().exactOptional(),
  publicationType: PublicationTypeSchema.exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type Publication = z.infer<typeof PublicationSchema>

export const BillStageSittingPublicationListSchema = z.strictObject({
  publications: z.array(PublicationSchema).nullable().exactOptional(),
  sittingId: z.int32().exactOptional(),
})

export type BillStageSittingPublicationList = z.infer<typeof BillStageSittingPublicationListSchema>

export const BillStagePublicationListSchema = z.strictObject({
  billStageId: z.int32().exactOptional(),
  publications: z.array(PublicationSchema).nullable().exactOptional(),
  sittings: z.array(BillStageSittingPublicationListSchema).nullable().exactOptional(),
})

export type BillStagePublicationList = z.infer<typeof BillStagePublicationListSchema>

export const BillStageSittingSearchResultSchema = z.strictObject({
  items: z.array(BillStageSittingSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type BillStageSittingSearchResult = z.infer<typeof BillStageSittingSearchResultSchema>

export const BillSummarySchema = z.strictObject({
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

export type BillSummary = z.infer<typeof BillSummarySchema>

export const BillSummarySearchResultSchema = z.strictObject({
  items: z.array(BillSummarySchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type BillSummarySearchResult = z.infer<typeof BillSummarySearchResultSchema>

export const BillTypeCategorySchema = z.enum(['Public', 'Private', 'Hybrid'])

export type BillTypeCategory = z.infer<typeof BillTypeCategorySchema>

export const BillTypeSchema = z.strictObject({
  category: BillTypeCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type BillType = z.infer<typeof BillTypeSchema>

export const BillTypeSearchResultSchema = z.strictObject({
  items: z.array(BillTypeSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type BillTypeSearchResult = z.infer<typeof BillTypeSearchResultSchema>

export const DecisionSchema = z.enum([
  'All',
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type Decision = z.infer<typeof DecisionSchema>

export const NewsArticlesSummarySchema = z.strictObject({
  content: z.string().nullable().exactOptional(),
  displayDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type NewsArticlesSummary = z.infer<typeof NewsArticlesSummarySchema>

export const NewsArticlesSummarySearchResultSchema = z.strictObject({
  items: z.array(NewsArticlesSummarySchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type NewsArticlesSummarySearchResult = z.infer<typeof NewsArticlesSummarySearchResultSchema>

export const OriginatingHouseSchema = z.enum(['All', 'Commons', 'Lords'])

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

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const PublicationTypeSearchResultSchema = z.strictObject({
  items: z.array(PublicationTypeSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type PublicationTypeSearchResult = z.infer<typeof PublicationTypeSearchResultSchema>

export const StageReferenceSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type StageReference = z.infer<typeof StageReferenceSchema>

export const StageReferenceSearchResultSchema = z.strictObject({
  items: z.array(StageReferenceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type StageReferenceSearchResult = z.infer<typeof StageReferenceSearchResultSchema>

export const StageSummarySearchResultSchema = z.strictObject({
  items: z.array(StageSummarySchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type StageSummarySearchResult = z.infer<typeof StageSummarySearchResultSchema>

export const getApiV1BillTypesHandler = defineHandler({
  query: z.object({
    Category: BillTypeCategorySchema.exactOptional(),
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: BillTypeSearchResultSchema,
})

export const getApiV1BillsHandler = defineHandler({
  query: z.object({
    SearchTerm: z.string().exactOptional(),
    Session: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    CurrentHouse: HouseSchema.exactOptional(),
    OriginatingHouse: OriginatingHouseSchema.exactOptional(),
    MemberId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    DepartmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    BillStage: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    BillStagesExcluded: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    IsDefeated: z.stringbool().exactOptional(),
    IsWithdrawn: z.stringbool().exactOptional(),
    BillType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    SortOrder: BillSortOrderSchema.exactOptional(),
    BillIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: BillSummarySearchResultSchema,
})

export const getApiV1BillsBillIdHandler = defineHandler({
  param: z.object({
    billId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BillSchema,
})

export const getApiV1BillsBillIdNewsArticlesHandler = defineHandler({
  param: z.object({
    billId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: NewsArticlesSummarySearchResultSchema,
})

export const getApiV1BillsBillIdPublicationsHandler = defineHandler({
  param: z.object({
    billId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BillPublicationListSchema,
})

export const getApiV1BillsBillIdStagesHandler = defineHandler({
  param: z.object({
    billId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: StageSummarySearchResultSchema,
})

export const getApiV1BillsBillIdStagesBillStageIdHandler = defineHandler({
  param: z.object({
    billId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    billStageId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BillStageDetailsSchema,
})

export const getApiV1BillsBillIdStagesBillStageIdAmendmentsHandler = defineHandler({
  param: z.object({
    billId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    billStageId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    SearchTerm: z.string().exactOptional(),
    Decision: DecisionSchema.exactOptional(),
    MemberId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: AmendmentSearchItemSearchResultSchema,
})

export const getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdHandler = defineHandler({
  param: z.object({
    billId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    billStageId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    amendmentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AmendmentDetailSchema,
})

export const getApiV1BillsBillIdStagesStageIdPublicationsHandler = defineHandler({
  param: z.object({
    billId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    stageId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BillStagePublicationListSchema,
})

export const getApiV1PublicationTypesHandler = defineHandler({
  query: z.object({
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PublicationTypeSearchResultSchema,
})

export const getApiV1PublicationsPublicationIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    publicationId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    documentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: PublicationDocumentSchema,
})

export const getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: z.object({
    publicationId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    documentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiV1RssBillsIdRssHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiV1RssAllbillsRssHandler = defineHandler({})

export const getApiV1RssPrivatebillsRssHandler = defineHandler({})

export const getApiV1RssPublicbillsRssHandler = defineHandler({})

export const getApiV1SittingsHandler = defineHandler({
  query: z.object({
    House: HouseSchema.exactOptional(),
    DateFrom: z.iso.datetime({ offset: true }).exactOptional(),
    DateTo: z.iso.datetime({ offset: true }).exactOptional(),
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: BillStageSittingSearchResultSchema,
})

export const getApiV1StagesHandler = defineHandler({
  query: z.object({
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: StageReferenceSearchResultSchema,
})
