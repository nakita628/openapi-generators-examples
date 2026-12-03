import { t } from 'elysia'

export const GovernmentDepartmentSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AnsweringBodySchema = t.Object(
  {
    department: t.Optional(GovernmentDepartmentSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    shortName: t.Optional(t.Union([t.String(), t.Null()])),
    target: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BiographyExperienceSchema = t.Object(
  {
    endMonth: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    endYear: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    organisation: t.Optional(t.Union([t.String(), t.Null()])),
    startMonth: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    startYear: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    typeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const LinkSchema = t.Object(
  {
    href: t.Optional(t.Union([t.String(), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
    rel: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BiographyExperienceListItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(t.Union([t.Array(BiographyExperienceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const HouseSchema = t.UnionEnum([1, 2], { default: undefined })

export const BiographyItemSchema = t.Object(
  {
    additionalInfo: t.Optional(t.Union([t.String(), t.Null()])),
    additionalInfoLink: t.Optional(t.Union([t.String(), t.Null()])),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    house: t.Optional(HouseSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const MemberStatusSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const HouseMembershipStatusSchema = t.Object(
  {
    status: t.Optional(MemberStatusSchema),
    statusDescription: t.Optional(t.Union([t.String(), t.Null()])),
    statusId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    statusIsActive: t.Optional(t.Boolean()),
    statusNotes: t.Optional(t.Union([t.String(), t.Null()])),
    statusStartDate: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const HouseMembershipSchema = t.Object(
  {
    house: t.Optional(HouseSchema),
    membershipEndDate: t.Optional(t.Union([t.Date(), t.Null()])),
    membershipEndReason: t.Optional(t.Union([t.String(), t.Null()])),
    membershipEndReasonId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    membershipEndReasonNotes: t.Optional(t.Union([t.String(), t.Null()])),
    membershipFrom: t.Optional(t.Union([t.String(), t.Null()])),
    membershipFromId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    membershipStartDate: t.Optional(t.Union([t.Date(), t.Null()])),
    membershipStatus: t.Optional(HouseMembershipStatusSchema),
  },
  { additionalProperties: false },
)

export const GovernmentTypeSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const PartySchema = t.Object(
  {
    abbreviation: t.Optional(t.Union([t.String(), t.Null()])),
    backgroundColour: t.Optional(t.Union([t.String(), t.Null()])),
    foregroundColour: t.Optional(t.Union([t.String(), t.Null()])),
    governmentType: t.Optional(GovernmentTypeSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isIndependentParty: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isLordsMainParty: t.Optional(t.Boolean()),
    isLordsSpiritualParty: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberSchema = t.Object(
  {
    gender: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    latestHouseMembership: t.Optional(HouseMembershipSchema),
    latestParty: t.Optional(PartySchema),
    nameAddressAs: t.Optional(t.Union([t.String(), t.Null()])),
    nameDisplayAs: t.Optional(t.Union([t.String(), t.Null()])),
    nameFullTitle: t.Optional(t.Union([t.String(), t.Null()])),
    nameListAs: t.Optional(t.Union([t.String(), t.Null()])),
    thumbnailUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberItemSchema = t.Object(
  { links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])), value: t.Optional(MemberSchema) },
  { additionalProperties: false },
)

export const ConstituencyRepresentationSchema = t.Object(
  { member: t.Optional(MemberItemSchema), representation: t.Optional(HouseMembershipSchema) },
  { additionalProperties: false },
)

export const ConstituencySchema = t.Object(
  {
    currentRepresentation: t.Optional(ConstituencyRepresentationSchema),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const ConstituencyItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(ConstituencySchema),
  },
  { additionalProperties: false },
)

export const ConstituencyMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(ConstituencyItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ConstituencyRepresentationListItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(t.Union([t.Array(ConstituencyRepresentationSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ContactInformationSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fax: t.Optional(t.Union([t.String(), t.Null()])),
    isPreferred: t.Optional(t.Boolean()),
    isWebAddress: t.Optional(t.Boolean()),
    line1: t.Optional(t.Union([t.String(), t.Null()])),
    line2: t.Optional(t.Union([t.String(), t.Null()])),
    line3: t.Optional(t.Union([t.String(), t.Null()])),
    line4: t.Optional(t.Union([t.String(), t.Null()])),
    line5: t.Optional(t.Union([t.String(), t.Null()])),
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    phone: t.Optional(t.Union([t.String(), t.Null()])),
    postcode: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    typeDescription: t.Optional(t.Union([t.String(), t.Null()])),
    typeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ContactInformationListItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(t.Union([t.Array(ContactInformationSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const DebateContributionSchema = t.Object(
  {
    answerCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    debateId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    debateTitle: t.Optional(t.Union([t.String(), t.Null()])),
    debateWebsiteId: t.Optional(t.Union([t.String(), t.Null()])),
    firstTimecode: t.Optional(t.Union([t.Date(), t.Null()])),
    house: t.Optional(t.Union([t.String(), t.Null()])),
    interventionCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pointsOfOrderCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    questionCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    section: t.Optional(t.Union([t.String(), t.Null()])),
    sittingDate: t.Optional(t.Date()),
    speechCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    statementsCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    supplementaryQuestionCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalContributions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DebateContributionItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(DebateContributionSchema),
  },
  { additionalProperties: false },
)

export const DebateContributionMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(DebateContributionItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const EarlyDayMotionSchema = t.Object(
  {
    dateTabled: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isAmendment: t.Optional(t.Boolean()),
    isPrayer: t.Optional(t.Boolean()),
    number: t.Optional(t.Union([t.String(), t.Null()])),
    sponsorsCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EarlyDayMotionItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(EarlyDayMotionSchema),
  },
  { additionalProperties: false },
)

export const EarlyDayMotionMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(EarlyDayMotionItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ElectionCandidateSchema = t.Object(
  {
    memberId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    party: t.Optional(PartySchema),
    rankOrder: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    resultChange: t.Optional(t.Union([t.String(), t.Null()])),
    voteShare: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    votes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ElectionResultSchema = t.Object(
  {
    candidates: t.Optional(t.Union([t.Array(ElectionCandidateSchema), t.Null()])),
    constituencyName: t.Optional(t.Union([t.String(), t.Null()])),
    electionDate: t.Optional(t.Date()),
    electionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    electionTitle: t.Optional(t.Union([t.String(), t.Null()])),
    electorate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isGeneralElection: t.Optional(t.Boolean()),
    isNotional: t.Optional(t.Boolean()),
    majority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    result: t.Optional(t.Union([t.String(), t.Null()])),
    turnout: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    winningParty: t.Optional(PartySchema),
  },
  { additionalProperties: false },
)

export const ElectionResultItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(ElectionResultSchema),
  },
  { additionalProperties: false },
)

export const ElectionResultListItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(t.Union([t.Array(ElectionResultSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const GenericReferenceDataSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const GovernmentOppositionPostHolderSchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    isPaid: t.Optional(t.Boolean()),
    layingMinisterName: t.Optional(t.Union([t.String(), t.Null()])),
    member: t.Optional(MemberItemSchema),
    startDate: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const PostTypeSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const GovernmentOppositionPostSchema = t.Object(
  {
    createdWhen: t.Optional(t.Date()),
    governmentDepartments: t.Optional(t.Union([t.Array(GovernmentDepartmentSchema), t.Null()])),
    hansardName: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    postHolders: t.Optional(t.Union([t.Array(GovernmentOppositionPostHolderSchema), t.Null()])),
    type: t.Optional(PostTypeSchema),
  },
  { additionalProperties: false },
)

export const GovernmentOppositionPostItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(GovernmentOppositionPostSchema),
  },
  { additionalProperties: false },
)

export const GroupedQuestionSchema = t.Object(
  { dateTabled: t.Optional(t.Date()), questionUin: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const LocationTypeSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const LocationContextSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(LocationTypeSchema),
    typeName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PartySeatCountSchema = t.Object(
  {
    female: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    male: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    nonBinary: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    party: t.Optional(PartySchema),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const LocationSchema = t.Object(
  {
    childContexts: t.Optional(t.Union([t.Array(LocationContextSchema), t.Null()])),
    context: t.Optional(LocationContextSchema),
    parentContext: t.Optional(LocationContextSchema),
    stateOfTheParties: t.Optional(t.Union([t.Array(PartySeatCountSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(LocationSchema),
  },
  { additionalProperties: false },
)

export const LordsByTypeSchema = t.Object(
  {
    bishop: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hereditary: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    life: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    party: t.Optional(PartySchema),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const LordsByTypeItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(LordsByTypeSchema),
  },
  { additionalProperties: false },
)

export const LordsByTypeMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(LordsByTypeItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const MemberBiographySchema = t.Object(
  {
    committeeMemberships: t.Optional(t.Union([t.Array(BiographyItemSchema), t.Null()])),
    electionsContested: t.Optional(t.Union([t.Array(BiographyItemSchema), t.Null()])),
    governmentPosts: t.Optional(t.Union([t.Array(BiographyItemSchema), t.Null()])),
    houseMemberships: t.Optional(t.Union([t.Array(BiographyItemSchema), t.Null()])),
    oppositionPosts: t.Optional(t.Union([t.Array(BiographyItemSchema), t.Null()])),
    otherPosts: t.Optional(t.Union([t.Array(BiographyItemSchema), t.Null()])),
    partyAffiliations: t.Optional(t.Union([t.Array(BiographyItemSchema), t.Null()])),
    representations: t.Optional(t.Union([t.Array(BiographyItemSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberBiographyItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(MemberBiographySchema),
  },
  { additionalProperties: false },
)

export const MemberFocusSchema = t.Object(
  {
    category: t.Optional(t.Union([t.String(), t.Null()])),
    focus: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberFocusListItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(t.Union([t.Array(MemberFocusSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberNameSchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    nameAddressAs: t.Optional(t.Union([t.String(), t.Null()])),
    nameDisplayAs: t.Optional(t.Union([t.String(), t.Null()])),
    nameFullTitle: t.Optional(t.Union([t.String(), t.Null()])),
    nameListAs: t.Optional(t.Union([t.String(), t.Null()])),
    startDate: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const MemberPartySchema = t.Object(
  {
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    party: t.Optional(PartySchema),
    startDate: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const MemberHistorySchema = t.Object(
  {
    houseMembershipHistory: t.Optional(t.Union([t.Array(HouseMembershipSchema), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nameHistory: t.Optional(t.Union([t.Array(MemberNameSchema), t.Null()])),
    partyHistory: t.Optional(t.Union([t.Array(MemberPartySchema), t.Null()])),
    thumbnailUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberHistoryItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(MemberHistorySchema),
  },
  { additionalProperties: false },
)

export const MemberMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(MemberItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const RegisteredInterestSchema = t.Recursive((Self) =>
  t.Object(
    {
      childInterests: t.Optional(t.Union([t.Array(Self), t.Null()])),
      createdWhen: t.Optional(t.Union([t.Date(), t.Null()])),
      deletedWhen: t.Optional(t.Union([t.Date(), t.Null()])),
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      interest: t.Optional(t.Union([t.String(), t.Null()])),
      isCorrection: t.Optional(t.Boolean()),
      lastAmendedWhen: t.Optional(t.Union([t.Date(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const RegisteredInterestCategorySchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    interests: t.Optional(t.Union([t.Array(RegisteredInterestSchema), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    sortOrder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const MembersInterestsSchema = t.Object(
  {
    interestCategories: t.Optional(t.Union([t.Array(RegisteredInterestCategorySchema), t.Null()])),
    member: t.Optional(MemberSchema),
  },
  { additionalProperties: false },
)

export const MembersInterestsItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(MembersInterestsSchema),
  },
  { additionalProperties: false },
)

export const MembersInterestsMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(MembersInterestsItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const StaffSchema = t.Object(
  {
    details: t.Optional(t.Union([t.String(), t.Null()])),
    forename: t.Optional(t.Union([t.String(), t.Null()])),
    surname: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MembersStaffSchema = t.Object(
  {
    member: t.Optional(MemberSchema),
    staff: t.Optional(t.Union([t.Array(StaffSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MembersStaffItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(MembersStaffSchema),
  },
  { additionalProperties: false },
)

export const MembersStaffMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(MembersStaffItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PartyItemSchema = t.Object(
  { links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])), value: t.Optional(PartySchema) },
  { additionalProperties: false },
)

export const PartyMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(PartyItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PartySeatCountItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(PartySeatCountSchema),
  },
  { additionalProperties: false },
)

export const PartySeatCountMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(PartySeatCountItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PortraitCropEnumSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const RegisteredInterestCategoryListItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(t.Union([t.Array(RegisteredInterestCategorySchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const StaffListItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(t.Union([t.Array(StaffSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const StringItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VoteSchema = t.Object(
  {
    actedAsTeller: t.Optional(t.Boolean()),
    date: t.Optional(t.Date()),
    divisionNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    house: t.Optional(HouseSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    inAffirmativeLobby: t.Optional(t.Boolean()),
    numberAgainst: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberInFavour: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VoteItemSchema = t.Object(
  { links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])), value: t.Optional(VoteSchema) },
  { additionalProperties: false },
)

export const VoteMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(VoteItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const WrittenQuestionSchema = t.Object(
  {
    answerIsCorrection: t.Optional(t.Union([t.Boolean(), t.Null()])),
    answerIsHolding: t.Optional(t.Union([t.Boolean(), t.Null()])),
    answerText: t.Optional(t.Union([t.String(), t.Null()])),
    answeringBody: t.Optional(AnsweringBodySchema),
    answeringBodyId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    answeringMember: t.Optional(MemberSchema),
    answeringMemberId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    askingMemberId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    attachmentCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    correctingMember: t.Optional(MemberSchema),
    correctingMemberId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    dateAnswered: t.Optional(t.Union([t.Date(), t.Null()])),
    dateForAnswer: t.Optional(t.Date()),
    dateTabled: t.Optional(t.Date()),
    groupedQuestions: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    groupedQuestionsDates: t.Optional(t.Union([t.Array(GroupedQuestionSchema), t.Null()])),
    heading: t.Optional(t.Union([t.String(), t.Null()])),
    house: t.Optional(HouseSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isNamedDay: t.Optional(t.Boolean()),
    isWithdrawn: t.Optional(t.Boolean()),
    memberHasInterest: t.Optional(t.Boolean()),
    questionText: t.Optional(t.Union([t.String(), t.Null()])),
    uin: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const WrittenQuestionItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(WrittenQuestionSchema),
  },
  { additionalProperties: false },
)

export const WrittenQuestionMembersServiceSearchResultSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(WrittenQuestionItemSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    resultContext: t.Optional(t.Union([t.String(), t.Null()])),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)
