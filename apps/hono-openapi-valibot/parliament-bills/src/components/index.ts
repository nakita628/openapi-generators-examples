import * as v from 'valibot'

export const AmendmentDecisionSchema = v.pipe(
  v.picklist(['NoDecision', 'Withdrawn', 'Disagreed', 'NotMoved', 'Agreed']),
  v.metadata({ ref: 'AmendmentDecision' }),
)

export type AmendmentDecision = v.InferOutput<typeof AmendmentDecisionSchema>

export const AmendmentLineSchema = v.pipe(
  v.partial(
    v.strictObject({
      hangingIndentation: v.nullable(v.string()),
      imageType: v.nullable(v.string()),
      indentation: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isImage: v.boolean(),
      text: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AmendmentLine' }),
)

export type AmendmentLine = v.InferOutput<typeof AmendmentLineSchema>

export const AmendmentTypeSchema = v.pipe(
  v.picklist(['EditLongTitle', 'EditBillBody', 'AddClauseOrSchedule', 'DeleteClauseOrSchedule']),
  v.metadata({ ref: 'AmendmentType' }),
)

export type AmendmentType = v.InferOutput<typeof AmendmentTypeSchema>

export const HouseSchema = v.pipe(
  v.picklist(['All', 'Commons', 'Lords', 'Unassigned']),
  v.metadata({ ref: 'House' }),
)

export type House = v.InferOutput<typeof HouseSchema>

export const AmendmentMemberSchema = v.pipe(
  v.partial(
    v.strictObject({
      house: HouseSchema,
      isLead: v.boolean(),
      memberFrom: v.nullable(v.string()),
      memberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      memberPage: v.nullable(v.string()),
      memberPhoto: v.nullable(v.string()),
      name: v.nullable(v.string()),
      party: v.nullable(v.string()),
      partyColour: v.nullable(v.string()),
      sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AmendmentMember' }),
)

export type AmendmentMember = v.InferOutput<typeof AmendmentMemberSchema>

export const AmendmentDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      amendmentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      amendmentLines: v.nullable(v.array(AmendmentLineSchema)),
      amendmentNote: v.nullable(v.string()),
      amendmentPosition: v.nullable(v.string()),
      amendmentType: AmendmentTypeSchema,
      billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      billStageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      clause: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      decision: AmendmentDecisionSchema,
      explanatoryText: v.nullable(v.string()),
      explanatoryTextPrefix: v.nullable(v.string()),
      lineNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      marshalledListText: v.nullable(v.string()),
      pageNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      schedule: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sponsors: v.nullable(v.array(AmendmentMemberSchema)),
    }),
  ),
  v.metadata({ ref: 'AmendmentDetail' }),
)

export type AmendmentDetail = v.InferOutput<typeof AmendmentDetailSchema>

export const AmendmentSearchItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      amendmentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      amendmentPosition: v.nullable(v.string()),
      amendmentType: AmendmentTypeSchema,
      billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      billStageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      clause: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      decision: AmendmentDecisionSchema,
      lineNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      marshalledListText: v.nullable(v.string()),
      pageNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      schedule: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sponsors: v.nullable(v.array(AmendmentMemberSchema)),
      summaryText: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'AmendmentSearchItem' }),
)

export type AmendmentSearchItem = v.InferOutput<typeof AmendmentSearchItemSchema>

export const AmendmentSearchItemSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(AmendmentSearchItemSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'AmendmentSearchItemSearchResult' }),
)

export type AmendmentSearchItemSearchResult = v.InferOutput<
  typeof AmendmentSearchItemSearchResultSchema
>

export const BillAgentSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: v.nullable(v.string()),
      email: v.nullable(v.string()),
      name: v.nullable(v.string()),
      phoneNo: v.nullable(v.string()),
      website: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BillAgent' }),
)

export type BillAgent = v.InferOutput<typeof BillAgentSchema>

export const BillStageSittingSchema = v.pipe(
  v.partial(
    v.strictObject({
      billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      billStageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      date: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      stageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'BillStageSitting' }),
)

export type BillStageSitting = v.InferOutput<typeof BillStageSittingSchema>

export const StageSummarySchema = v.pipe(
  v.partial(
    v.strictObject({
      abbreviation: v.nullable(v.string()),
      description: v.nullable(v.string()),
      house: HouseSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sessionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      stageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      stageSittings: v.nullable(v.array(BillStageSittingSchema)),
    }),
  ),
  v.metadata({ ref: 'StageSummary' }),
)

export type StageSummary = v.InferOutput<typeof StageSummarySchema>

export const PromoterSchema = v.pipe(
  v.partial(
    v.strictObject({
      organisationName: v.nullable(v.string()),
      organisationUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Promoter' }),
)

export type Promoter = v.InferOutput<typeof PromoterSchema>

export const MemberSchema = v.pipe(
  v.partial(
    v.strictObject({
      house: HouseSchema,
      memberFrom: v.nullable(v.string()),
      memberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      memberPage: v.nullable(v.string()),
      memberPhoto: v.nullable(v.string()),
      name: v.nullable(v.string()),
      party: v.nullable(v.string()),
      partyColour: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const OrganisationSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()), url: v.nullable(v.string()) })),
  v.metadata({ ref: 'Organisation' }),
)

export type Organisation = v.InferOutput<typeof OrganisationSchema>

export const SponsorSchema = v.pipe(
  v.partial(
    v.strictObject({
      member: MemberSchema,
      organisation: OrganisationSchema,
      sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Sponsor' }),
)

export type Sponsor = v.InferOutput<typeof SponsorSchema>

export const BillSchema = v.pipe(
  v.partial(
    v.strictObject({
      agent: BillAgentSchema,
      billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      billTypeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      billWithdrawn: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      currentHouse: HouseSchema,
      currentStage: StageSummarySchema,
      includedSessionIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      introducedSessionId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      isAct: v.boolean(),
      isDefeated: v.boolean(),
      lastUpdate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      longTitle: v.nullable(v.string()),
      originatingHouse: HouseSchema,
      petitionInformation: v.nullable(v.string()),
      petitioningPeriod: v.nullable(v.string()),
      promoters: v.nullable(v.array(PromoterSchema)),
      shortTitle: v.nullable(v.string()),
      sponsors: v.nullable(v.array(SponsorSchema)),
      summary: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Bill' }),
)

export type Bill = v.InferOutput<typeof BillSchema>

export const PublicationDocumentSchema = v.pipe(
  v.partial(
    v.strictObject({
      contentLength: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      contentType: v.nullable(v.string()),
      filename: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'PublicationDocument' }),
)

export type PublicationDocument = v.InferOutput<typeof PublicationDocumentSchema>

export const PublicationLinkSchema = v.pipe(
  v.partial(
    v.strictObject({
      contentType: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      title: v.nullable(v.string()),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PublicationLink' }),
)

export type PublicationLink = v.InferOutput<typeof PublicationLinkSchema>

export const PublicationTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PublicationType' }),
)

export type PublicationType = v.InferOutput<typeof PublicationTypeSchema>

export const BillPublicationSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      files: v.nullable(v.array(PublicationDocumentSchema)),
      house: HouseSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      links: v.nullable(v.array(PublicationLinkSchema)),
      publicationType: PublicationTypeSchema,
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BillPublication' }),
)

export type BillPublication = v.InferOutput<typeof BillPublicationSchema>

export const BillPublicationListSchema = v.pipe(
  v.partial(
    v.strictObject({
      billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      publications: v.nullable(v.array(BillPublicationSchema)),
    }),
  ),
  v.metadata({ ref: 'BillPublicationList' }),
)

export type BillPublicationList = v.InferOutput<typeof BillPublicationListSchema>

export const BillSortOrderSchema = v.pipe(
  v.picklist([
    'TitleAscending',
    'TitleDescending',
    'DateUpdatedAscending',
    'DateUpdatedDescending',
  ]),
  v.metadata({ ref: 'BillSortOrder' }),
)

export type BillSortOrder = v.InferOutput<typeof BillSortOrderSchema>

export const CommitteeHouseSchema = v.pipe(
  v.picklist(['Commons', 'Lords', 'Joint']),
  v.metadata({ ref: 'CommitteeHouse' }),
)

export type CommitteeHouse = v.InferOutput<typeof CommitteeHouseSchema>

export const CommitteeSchema = v.pipe(
  v.partial(
    v.strictObject({
      category: v.nullable(v.string()),
      house: CommitteeHouseSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Committee' }),
)

export type Committee = v.InferOutput<typeof CommitteeSchema>

export const BillStageDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      abbreviation: v.nullable(v.string()),
      committee: CommitteeSchema,
      description: v.nullable(v.string()),
      house: HouseSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      lastUpdate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      nextStageBillStageId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      previousStageBillStageId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sessionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      stageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      stageSittings: v.nullable(v.array(BillStageSittingSchema)),
    }),
  ),
  v.metadata({ ref: 'BillStageDetails' }),
)

export type BillStageDetails = v.InferOutput<typeof BillStageDetailsSchema>

export const PublicationSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      files: v.nullable(v.array(PublicationDocumentSchema)),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      links: v.nullable(v.array(PublicationLinkSchema)),
      publicationType: PublicationTypeSchema,
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Publication' }),
)

export type Publication = v.InferOutput<typeof PublicationSchema>

export const BillStageSittingPublicationListSchema = v.pipe(
  v.partial(
    v.strictObject({
      publications: v.nullable(v.array(PublicationSchema)),
      sittingId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'BillStageSittingPublicationList' }),
)

export type BillStageSittingPublicationList = v.InferOutput<
  typeof BillStageSittingPublicationListSchema
>

export const BillStagePublicationListSchema = v.pipe(
  v.partial(
    v.strictObject({
      billStageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      publications: v.nullable(v.array(PublicationSchema)),
      sittings: v.nullable(v.array(BillStageSittingPublicationListSchema)),
    }),
  ),
  v.metadata({ ref: 'BillStagePublicationList' }),
)

export type BillStagePublicationList = v.InferOutput<typeof BillStagePublicationListSchema>

export const BillStageSittingSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(BillStageSittingSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'BillStageSittingSearchResult' }),
)

export type BillStageSittingSearchResult = v.InferOutput<typeof BillStageSittingSearchResultSchema>

export const BillSummarySchema = v.pipe(
  v.partial(
    v.strictObject({
      billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      billTypeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      billWithdrawn: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      currentHouse: HouseSchema,
      currentStage: StageSummarySchema,
      includedSessionIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      introducedSessionId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      isAct: v.boolean(),
      isDefeated: v.boolean(),
      lastUpdate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      originatingHouse: HouseSchema,
      shortTitle: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BillSummary' }),
)

export type BillSummary = v.InferOutput<typeof BillSummarySchema>

export const BillSummarySearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(BillSummarySchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'BillSummarySearchResult' }),
)

export type BillSummarySearchResult = v.InferOutput<typeof BillSummarySearchResultSchema>

export const BillTypeCategorySchema = v.pipe(
  v.picklist(['Public', 'Private', 'Hybrid']),
  v.metadata({ ref: 'BillTypeCategory' }),
)

export type BillTypeCategory = v.InferOutput<typeof BillTypeCategorySchema>

export const BillTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      category: BillTypeCategorySchema,
      description: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BillType' }),
)

export type BillType = v.InferOutput<typeof BillTypeSchema>

export const BillTypeSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(BillTypeSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'BillTypeSearchResult' }),
)

export type BillTypeSearchResult = v.InferOutput<typeof BillTypeSearchResultSchema>

export const DecisionSchema = v.pipe(
  v.picklist(['All', 'NoDecision', 'Withdrawn', 'Disagreed', 'NotMoved', 'Agreed']),
  v.metadata({ ref: 'Decision' }),
)

export type Decision = v.InferOutput<typeof DecisionSchema>

export const NewsArticlesSummarySchema = v.pipe(
  v.partial(
    v.strictObject({
      content: v.nullable(v.string()),
      displayDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'NewsArticlesSummary' }),
)

export type NewsArticlesSummary = v.InferOutput<typeof NewsArticlesSummarySchema>

export const NewsArticlesSummarySearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(NewsArticlesSummarySchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'NewsArticlesSummarySearchResult' }),
)

export type NewsArticlesSummarySearchResult = v.InferOutput<
  typeof NewsArticlesSummarySearchResultSchema
>

export const OriginatingHouseSchema = v.pipe(
  v.picklist(['All', 'Commons', 'Lords']),
  v.metadata({ ref: 'OriginatingHouse' }),
)

export type OriginatingHouse = v.InferOutput<typeof OriginatingHouseSchema>

export const ProblemDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        detail: v.nullable(v.string()),
        instance: v.nullable(v.string()),
        status: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        title: v.nullable(v.string()),
        type: v.nullable(v.string()),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
          v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'ProblemDetails' }),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const PublicationTypeSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(PublicationTypeSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'PublicationTypeSearchResult' }),
)

export type PublicationTypeSearchResult = v.InferOutput<typeof PublicationTypeSearchResultSchema>

export const StageReferenceSchema = v.pipe(
  v.partial(
    v.strictObject({
      house: HouseSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'StageReference' }),
)

export type StageReference = v.InferOutput<typeof StageReferenceSchema>

export const StageReferenceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(StageReferenceSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'StageReferenceSearchResult' }),
)

export type StageReferenceSearchResult = v.InferOutput<typeof StageReferenceSearchResultSchema>

export const StageSummarySearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(StageSummarySchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'StageSummarySearchResult' }),
)

export type StageSummarySearchResult = v.InferOutput<typeof StageSummarySearchResultSchema>
