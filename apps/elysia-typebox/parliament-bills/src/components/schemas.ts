import { t } from 'elysia'

export const AmendmentDecisionSchema = t.UnionEnum(
  ['NoDecision', 'Withdrawn', 'Disagreed', 'NotMoved', 'Agreed'],
  { default: undefined },
)

export const AmendmentLineSchema = t.Object(
  {
    hangingIndentation: t.Optional(t.Union([t.String(), t.Null()])),
    imageType: t.Optional(t.Union([t.String(), t.Null()])),
    indentation: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isImage: t.Optional(t.Boolean()),
    text: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AmendmentTypeSchema = t.UnionEnum(
  ['EditLongTitle', 'EditBillBody', 'AddClauseOrSchedule', 'DeleteClauseOrSchedule'],
  { default: undefined },
)

export const HouseSchema = t.UnionEnum(['All', 'Commons', 'Lords', 'Unassigned'], {
  default: undefined,
})

export const AmendmentMemberSchema = t.Object(
  {
    house: t.Optional(HouseSchema),
    isLead: t.Optional(t.Boolean()),
    memberFrom: t.Optional(t.Union([t.String(), t.Null()])),
    memberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    memberPage: t.Optional(t.Union([t.String(), t.Null()])),
    memberPhoto: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    party: t.Optional(t.Union([t.String(), t.Null()])),
    partyColour: t.Optional(t.Union([t.String(), t.Null()])),
    sortOrder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AmendmentDetailSchema = t.Object(
  {
    amendmentId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    amendmentLines: t.Optional(t.Union([t.Array(AmendmentLineSchema), t.Null()])),
    amendmentNote: t.Optional(t.Union([t.String(), t.Null()])),
    amendmentPosition: t.Optional(t.Union([t.String(), t.Null()])),
    amendmentType: t.Optional(AmendmentTypeSchema),
    billId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    billStageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    clause: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    decision: t.Optional(AmendmentDecisionSchema),
    explanatoryText: t.Optional(t.Union([t.String(), t.Null()])),
    explanatoryTextPrefix: t.Optional(t.Union([t.String(), t.Null()])),
    lineNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    marshalledListText: t.Optional(t.Union([t.String(), t.Null()])),
    pageNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    schedule: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    sponsors: t.Optional(t.Union([t.Array(AmendmentMemberSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AmendmentSearchItemSchema = t.Object(
  {
    amendmentId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    amendmentPosition: t.Optional(t.Union([t.String(), t.Null()])),
    amendmentType: t.Optional(AmendmentTypeSchema),
    billId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    billStageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    clause: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    decision: t.Optional(AmendmentDecisionSchema),
    lineNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    marshalledListText: t.Optional(t.Union([t.String(), t.Null()])),
    pageNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    schedule: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    sponsors: t.Optional(t.Union([t.Array(AmendmentMemberSchema), t.Null()])),
    summaryText: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const AmendmentSearchItemSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(AmendmentSearchItemSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BillAgentSchema = t.Object(
  {
    address: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    phoneNo: t.Optional(t.Union([t.String(), t.Null()])),
    website: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillStageSittingSchema = t.Object(
  {
    billId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    billStageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    date: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    stageId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const StageSummarySchema = t.Object(
  {
    abbreviation: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    house: t.Optional(HouseSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sessionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sortOrder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    stageId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    stageSittings: t.Optional(t.Union([t.Array(BillStageSittingSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const PromoterSchema = t.Object(
  {
    organisationName: t.Optional(t.Union([t.String(), t.Null()])),
    organisationUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberSchema = t.Object(
  {
    house: t.Optional(HouseSchema),
    memberFrom: t.Optional(t.Union([t.String(), t.Null()])),
    memberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    memberPage: t.Optional(t.Union([t.String(), t.Null()])),
    memberPhoto: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    party: t.Optional(t.Union([t.String(), t.Null()])),
    partyColour: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OrganisationSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SponsorSchema = t.Object(
  {
    member: t.Optional(MemberSchema),
    organisation: t.Optional(OrganisationSchema),
    sortOrder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BillSchema = t.Object(
  {
    agent: t.Optional(BillAgentSchema),
    billId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    billTypeId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    billWithdrawn: t.Optional(t.Union([t.Date(), t.Null()])),
    currentHouse: t.Optional(HouseSchema),
    currentStage: t.Optional(StageSummarySchema),
    includedSessionIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    introducedSessionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isAct: t.Optional(t.Boolean()),
    isDefeated: t.Optional(t.Boolean()),
    lastUpdate: t.Optional(t.Date()),
    longTitle: t.Optional(t.Union([t.String(), t.Null()])),
    originatingHouse: t.Optional(HouseSchema),
    petitionInformation: t.Optional(t.Union([t.String(), t.Null()])),
    petitioningPeriod: t.Optional(t.Union([t.String(), t.Null()])),
    promoters: t.Optional(t.Union([t.Array(PromoterSchema), t.Null()])),
    shortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    sponsors: t.Optional(t.Union([t.Array(SponsorSchema), t.Null()])),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PublicationDocumentSchema = t.Object(
  {
    contentLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    contentType: t.Optional(t.Union([t.String(), t.Null()])),
    filename: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const PublicationLinkSchema = t.Object(
  {
    contentType: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PublicationTypeSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillPublicationSchema = t.Object(
  {
    displayDate: t.Optional(t.Date()),
    files: t.Optional(t.Union([t.Array(PublicationDocumentSchema), t.Null()])),
    house: t.Optional(HouseSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    links: t.Optional(t.Union([t.Array(PublicationLinkSchema), t.Null()])),
    publicationType: t.Optional(PublicationTypeSchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillPublicationListSchema = t.Object(
  {
    billId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    publications: t.Optional(t.Union([t.Array(BillPublicationSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillSortOrderSchema = t.UnionEnum(
  ['TitleAscending', 'TitleDescending', 'DateUpdatedAscending', 'DateUpdatedDescending'],
  { default: undefined },
)

export const CommitteeHouseSchema = t.UnionEnum(['Commons', 'Lords', 'Joint'], {
  default: undefined,
})

export const CommitteeSchema = t.Object(
  {
    category: t.Optional(t.Union([t.String(), t.Null()])),
    house: t.Optional(CommitteeHouseSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillStageDetailsSchema = t.Object(
  {
    abbreviation: t.Optional(t.Union([t.String(), t.Null()])),
    committee: t.Optional(CommitteeSchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    house: t.Optional(HouseSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastUpdate: t.Optional(t.Date()),
    nextStageBillStageId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    previousStageBillStageId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    sessionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sortOrder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    stageId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    stageSittings: t.Optional(t.Union([t.Array(BillStageSittingSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const PublicationSchema = t.Object(
  {
    displayDate: t.Optional(t.Date()),
    files: t.Optional(t.Union([t.Array(PublicationDocumentSchema), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    links: t.Optional(t.Union([t.Array(PublicationLinkSchema), t.Null()])),
    publicationType: t.Optional(PublicationTypeSchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillStageSittingPublicationListSchema = t.Object(
  {
    publications: t.Optional(t.Union([t.Array(PublicationSchema), t.Null()])),
    sittingId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BillStagePublicationListSchema = t.Object(
  {
    billStageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    publications: t.Optional(t.Union([t.Array(PublicationSchema), t.Null()])),
    sittings: t.Optional(t.Union([t.Array(BillStageSittingPublicationListSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillStageSittingSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(BillStageSittingSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BillSummarySchema = t.Object(
  {
    billId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    billTypeId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    billWithdrawn: t.Optional(t.Union([t.Date(), t.Null()])),
    currentHouse: t.Optional(HouseSchema),
    currentStage: t.Optional(StageSummarySchema),
    includedSessionIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    introducedSessionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isAct: t.Optional(t.Boolean()),
    isDefeated: t.Optional(t.Boolean()),
    lastUpdate: t.Optional(t.Date()),
    originatingHouse: t.Optional(HouseSchema),
    shortTitle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillSummarySearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(BillSummarySchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BillTypeCategorySchema = t.UnionEnum(['Public', 'Private', 'Hybrid'], {
  default: undefined,
})

export const BillTypeSchema = t.Object(
  {
    category: t.Optional(BillTypeCategorySchema),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillTypeSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(BillTypeSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DecisionSchema = t.UnionEnum(
  ['All', 'NoDecision', 'Withdrawn', 'Disagreed', 'NotMoved', 'Agreed'],
  { default: undefined },
)

export const NewsArticlesSummarySchema = t.Object(
  {
    content: t.Optional(t.Union([t.String(), t.Null()])),
    displayDate: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NewsArticlesSummarySearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(NewsArticlesSummarySchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const OriginatingHouseSchema = t.UnionEnum(['All', 'Commons', 'Lords'], {
  default: undefined,
})

export const ProblemDetailsSchema = t.Object(
  {
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: t.Unknown() },
)

export const PublicationTypeSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(PublicationTypeSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const StageReferenceSchema = t.Object(
  {
    house: t.Optional(HouseSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const StageReferenceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(StageReferenceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const StageSummarySearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(StageSummarySchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)
