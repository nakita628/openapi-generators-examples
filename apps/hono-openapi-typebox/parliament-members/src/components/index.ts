import { Type, type Static } from 'typebox'

export const GovernmentDepartmentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'GovernmentDepartment', additionalProperties: false },
)

export type GovernmentDepartment = Static<typeof GovernmentDepartmentSchema>

export const AnsweringBodySchema = Type.Object(
  {
    department: Type.Optional(GovernmentDepartmentSchema),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AnsweringBody', additionalProperties: false },
)

export type AnsweringBody = Static<typeof AnsweringBodySchema>

export const BiographyExperienceSchema = Type.Object(
  {
    endMonth: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    endYear: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    organisation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startMonth: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    startYear: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    typeId: Type.Optional(Type.Integer()),
  },
  { ref: 'BiographyExperience', additionalProperties: false },
)

export type BiographyExperience = Static<typeof BiographyExperienceSchema>

export const LinkSchema = Type.Object(
  {
    href: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Link', additionalProperties: false },
)

export type Link = Static<typeof LinkSchema>

export const BiographyExperienceListItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Array(BiographyExperienceSchema), Type.Null()])),
  },
  { ref: 'BiographyExperienceListItem', additionalProperties: false },
)

export type BiographyExperienceListItem = Static<typeof BiographyExperienceListItemSchema>

export const HouseSchema = Type.Union([Type.Literal(1), Type.Literal(2)], { ref: 'House' })

export type House = Static<typeof HouseSchema>

export const BiographyItemSchema = Type.Object(
  {
    additionalInfo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    additionalInfoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    house: Type.Optional(HouseSchema),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BiographyItem', additionalProperties: false },
)

export type BiographyItem = Static<typeof BiographyItemSchema>

export const MemberStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'MemberStatus' },
)

export type MemberStatus = Static<typeof MemberStatusSchema>

export const HouseMembershipStatusSchema = Type.Object(
  {
    status: Type.Optional(MemberStatusSchema),
    statusDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statusId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    statusIsActive: Type.Optional(Type.Boolean()),
    statusNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statusStartDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'HouseMembershipStatus', additionalProperties: false },
)

export type HouseMembershipStatus = Static<typeof HouseMembershipStatusSchema>

export const HouseMembershipSchema = Type.Object(
  {
    house: Type.Optional(HouseSchema),
    membershipEndDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    membershipEndReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    membershipEndReasonId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    membershipEndReasonNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    membershipFrom: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    membershipFromId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    membershipStartDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    membershipStatus: Type.Optional(HouseMembershipStatusSchema),
  },
  { ref: 'HouseMembership', additionalProperties: false },
)

export type HouseMembership = Static<typeof HouseMembershipSchema>

export const GovernmentTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'GovernmentType' },
)

export type GovernmentType = Static<typeof GovernmentTypeSchema>

export const PartySchema = Type.Object(
  {
    abbreviation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backgroundColour: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    foregroundColour: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    governmentType: Type.Optional(GovernmentTypeSchema),
    id: Type.Optional(Type.Integer()),
    isIndependentParty: Type.Optional(Type.Boolean({ readOnly: true })),
    isLordsMainParty: Type.Optional(Type.Boolean()),
    isLordsSpiritualParty: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Party', additionalProperties: false },
)

export type Party = Static<typeof PartySchema>

export const MemberSchema = Type.Object(
  {
    gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    latestHouseMembership: Type.Optional(HouseMembershipSchema),
    latestParty: Type.Optional(PartySchema),
    nameAddressAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameDisplayAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameFullTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameListAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thumbnailUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Member', additionalProperties: false },
)

export type Member = Static<typeof MemberSchema>

export const MemberItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(MemberSchema),
  },
  { ref: 'MemberItem', additionalProperties: false },
)

export type MemberItem = Static<typeof MemberItemSchema>

export const ConstituencyRepresentationSchema = Type.Object(
  { member: Type.Optional(MemberItemSchema), representation: Type.Optional(HouseMembershipSchema) },
  { ref: 'ConstituencyRepresentation', additionalProperties: false },
)

export type ConstituencyRepresentation = Static<typeof ConstituencyRepresentationSchema>

export const ConstituencySchema = Type.Object(
  {
    currentRepresentation: Type.Optional(ConstituencyRepresentationSchema),
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Constituency', additionalProperties: false },
)

export type Constituency = Static<typeof ConstituencySchema>

export const ConstituencyItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(ConstituencySchema),
  },
  { ref: 'ConstituencyItem', additionalProperties: false },
)

export type ConstituencyItem = Static<typeof ConstituencyItemSchema>

export const ConstituencyMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(ConstituencyItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'ConstituencyMembersServiceSearchResult', additionalProperties: false },
)

export type ConstituencyMembersServiceSearchResult = Static<
  typeof ConstituencyMembersServiceSearchResultSchema
>

export const ConstituencyRepresentationListItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Array(ConstituencyRepresentationSchema), Type.Null()])),
  },
  { ref: 'ConstituencyRepresentationListItem', additionalProperties: false },
)

export type ConstituencyRepresentationListItem = Static<
  typeof ConstituencyRepresentationListItemSchema
>

export const ContactInformationSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isPreferred: Type.Optional(Type.Boolean()),
    isWebAddress: Type.Optional(Type.Boolean()),
    line1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    line3: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    line4: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    line5: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    postcode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    typeDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    typeId: Type.Optional(Type.Integer()),
  },
  { ref: 'ContactInformation', additionalProperties: false },
)

export type ContactInformation = Static<typeof ContactInformationSchema>

export const ContactInformationListItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Array(ContactInformationSchema), Type.Null()])),
  },
  { ref: 'ContactInformationListItem', additionalProperties: false },
)

export type ContactInformationListItem = Static<typeof ContactInformationListItemSchema>

export const DebateContributionSchema = Type.Object(
  {
    answerCount: Type.Optional(Type.Integer()),
    debateId: Type.Optional(Type.Integer()),
    debateTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    debateWebsiteId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    firstTimecode: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    house: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interventionCount: Type.Optional(Type.Integer()),
    pointsOfOrderCount: Type.Optional(Type.Integer()),
    questionCount: Type.Optional(Type.Integer()),
    section: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sittingDate: Type.Optional(Type.String({ format: 'date-time' })),
    speechCount: Type.Optional(Type.Integer()),
    statementsCount: Type.Optional(Type.Integer()),
    supplementaryQuestionCount: Type.Optional(Type.Integer()),
    totalContributions: Type.Optional(Type.Integer()),
  },
  { ref: 'DebateContribution', additionalProperties: false },
)

export type DebateContribution = Static<typeof DebateContributionSchema>

export const DebateContributionItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(DebateContributionSchema),
  },
  { ref: 'DebateContributionItem', additionalProperties: false },
)

export type DebateContributionItem = Static<typeof DebateContributionItemSchema>

export const DebateContributionMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(DebateContributionItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'DebateContributionMembersServiceSearchResult', additionalProperties: false },
)

export type DebateContributionMembersServiceSearchResult = Static<
  typeof DebateContributionMembersServiceSearchResultSchema
>

export const EarlyDayMotionSchema = Type.Object(
  {
    dateTabled: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    isAmendment: Type.Optional(Type.Boolean()),
    isPrayer: Type.Optional(Type.Boolean()),
    number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sponsorsCount: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EarlyDayMotion', additionalProperties: false },
)

export type EarlyDayMotion = Static<typeof EarlyDayMotionSchema>

export const EarlyDayMotionItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(EarlyDayMotionSchema),
  },
  { ref: 'EarlyDayMotionItem', additionalProperties: false },
)

export type EarlyDayMotionItem = Static<typeof EarlyDayMotionItemSchema>

export const EarlyDayMotionMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(EarlyDayMotionItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'EarlyDayMotionMembersServiceSearchResult', additionalProperties: false },
)

export type EarlyDayMotionMembersServiceSearchResult = Static<
  typeof EarlyDayMotionMembersServiceSearchResultSchema
>

export const ElectionCandidateSchema = Type.Object(
  {
    memberId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    party: Type.Optional(PartySchema),
    rankOrder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    resultChange: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    voteShare: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    votes: Type.Optional(Type.Integer()),
  },
  { ref: 'ElectionCandidate', additionalProperties: false },
)

export type ElectionCandidate = Static<typeof ElectionCandidateSchema>

export const ElectionResultSchema = Type.Object(
  {
    candidates: Type.Optional(Type.Union([Type.Array(ElectionCandidateSchema), Type.Null()])),
    constituencyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    electionDate: Type.Optional(Type.String({ format: 'date-time' })),
    electionId: Type.Optional(Type.Integer()),
    electionTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    electorate: Type.Optional(Type.Integer()),
    isGeneralElection: Type.Optional(Type.Boolean()),
    isNotional: Type.Optional(Type.Boolean()),
    majority: Type.Optional(Type.Integer()),
    result: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    turnout: Type.Optional(Type.Integer()),
    winningParty: Type.Optional(PartySchema),
  },
  { ref: 'ElectionResult', additionalProperties: false },
)

export type ElectionResult = Static<typeof ElectionResultSchema>

export const ElectionResultItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(ElectionResultSchema),
  },
  { ref: 'ElectionResultItem', additionalProperties: false },
)

export type ElectionResultItem = Static<typeof ElectionResultItemSchema>

export const ElectionResultListItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Array(ElectionResultSchema), Type.Null()])),
  },
  { ref: 'ElectionResultListItem', additionalProperties: false },
)

export type ElectionResultListItem = Static<typeof ElectionResultListItemSchema>

export const GenericReferenceDataSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'GenericReferenceData', additionalProperties: false },
)

export type GenericReferenceData = Static<typeof GenericReferenceDataSchema>

export const GovernmentOppositionPostHolderSchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    isPaid: Type.Optional(Type.Boolean()),
    layingMinisterName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    member: Type.Optional(MemberItemSchema),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'GovernmentOppositionPostHolder', additionalProperties: false },
)

export type GovernmentOppositionPostHolder = Static<typeof GovernmentOppositionPostHolderSchema>

export const PostTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'PostType',
})

export type PostType = Static<typeof PostTypeSchema>

export const GovernmentOppositionPostSchema = Type.Object(
  {
    createdWhen: Type.Optional(Type.String({ format: 'date-time' })),
    governmentDepartments: Type.Optional(
      Type.Union([Type.Array(GovernmentDepartmentSchema), Type.Null()]),
    ),
    hansardName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    postHolders: Type.Optional(
      Type.Union([Type.Array(GovernmentOppositionPostHolderSchema), Type.Null()]),
    ),
    type: Type.Optional(PostTypeSchema),
  },
  { ref: 'GovernmentOppositionPost', additionalProperties: false },
)

export type GovernmentOppositionPost = Static<typeof GovernmentOppositionPostSchema>

export const GovernmentOppositionPostItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(GovernmentOppositionPostSchema),
  },
  { ref: 'GovernmentOppositionPostItem', additionalProperties: false },
)

export type GovernmentOppositionPostItem = Static<typeof GovernmentOppositionPostItemSchema>

export const GroupedQuestionSchema = Type.Object(
  {
    dateTabled: Type.Optional(Type.String({ format: 'date-time' })),
    questionUin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'GroupedQuestion', additionalProperties: false },
)

export type GroupedQuestion = Static<typeof GroupedQuestionSchema>

export const LocationTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'LocationType' },
)

export type LocationType = Static<typeof LocationTypeSchema>

export const LocationContextSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(LocationTypeSchema),
    typeName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LocationContext', additionalProperties: false },
)

export type LocationContext = Static<typeof LocationContextSchema>

export const PartySeatCountSchema = Type.Object(
  {
    female: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    male: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    nonBinary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    party: Type.Optional(PartySchema),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'PartySeatCount', additionalProperties: false },
)

export type PartySeatCount = Static<typeof PartySeatCountSchema>

export const LocationSchema = Type.Object(
  {
    childContexts: Type.Optional(Type.Union([Type.Array(LocationContextSchema), Type.Null()])),
    context: Type.Optional(LocationContextSchema),
    parentContext: Type.Optional(LocationContextSchema),
    stateOfTheParties: Type.Optional(Type.Union([Type.Array(PartySeatCountSchema), Type.Null()])),
  },
  { ref: 'Location', additionalProperties: false },
)

export type Location = Static<typeof LocationSchema>

export const LocationItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(LocationSchema),
  },
  { ref: 'LocationItem', additionalProperties: false },
)

export type LocationItem = Static<typeof LocationItemSchema>

export const LordsByTypeSchema = Type.Object(
  {
    bishop: Type.Optional(Type.Integer()),
    hereditary: Type.Optional(Type.Integer()),
    life: Type.Optional(Type.Integer()),
    party: Type.Optional(PartySchema),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'LordsByType', additionalProperties: false },
)

export type LordsByType = Static<typeof LordsByTypeSchema>

export const LordsByTypeItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(LordsByTypeSchema),
  },
  { ref: 'LordsByTypeItem', additionalProperties: false },
)

export type LordsByTypeItem = Static<typeof LordsByTypeItemSchema>

export const LordsByTypeMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(LordsByTypeItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'LordsByTypeMembersServiceSearchResult', additionalProperties: false },
)

export type LordsByTypeMembersServiceSearchResult = Static<
  typeof LordsByTypeMembersServiceSearchResultSchema
>

export const MemberBiographySchema = Type.Object(
  {
    committeeMemberships: Type.Optional(Type.Union([Type.Array(BiographyItemSchema), Type.Null()])),
    electionsContested: Type.Optional(Type.Union([Type.Array(BiographyItemSchema), Type.Null()])),
    governmentPosts: Type.Optional(Type.Union([Type.Array(BiographyItemSchema), Type.Null()])),
    houseMemberships: Type.Optional(Type.Union([Type.Array(BiographyItemSchema), Type.Null()])),
    oppositionPosts: Type.Optional(Type.Union([Type.Array(BiographyItemSchema), Type.Null()])),
    otherPosts: Type.Optional(Type.Union([Type.Array(BiographyItemSchema), Type.Null()])),
    partyAffiliations: Type.Optional(Type.Union([Type.Array(BiographyItemSchema), Type.Null()])),
    representations: Type.Optional(Type.Union([Type.Array(BiographyItemSchema), Type.Null()])),
  },
  { ref: 'MemberBiography', additionalProperties: false },
)

export type MemberBiography = Static<typeof MemberBiographySchema>

export const MemberBiographyItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(MemberBiographySchema),
  },
  { ref: 'MemberBiographyItem', additionalProperties: false },
)

export type MemberBiographyItem = Static<typeof MemberBiographyItemSchema>

export const MemberFocusSchema = Type.Object(
  {
    category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    focus: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'MemberFocus', additionalProperties: false },
)

export type MemberFocus = Static<typeof MemberFocusSchema>

export const MemberFocusListItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Array(MemberFocusSchema), Type.Null()])),
  },
  { ref: 'MemberFocusListItem', additionalProperties: false },
)

export type MemberFocusListItem = Static<typeof MemberFocusListItemSchema>

export const MemberNameSchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    nameAddressAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameDisplayAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameFullTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameListAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'MemberName', additionalProperties: false },
)

export type MemberName = Static<typeof MemberNameSchema>

export const MemberPartySchema = Type.Object(
  {
    endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    party: Type.Optional(PartySchema),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'MemberParty', additionalProperties: false },
)

export type MemberParty = Static<typeof MemberPartySchema>

export const MemberHistorySchema = Type.Object(
  {
    houseMembershipHistory: Type.Optional(
      Type.Union([Type.Array(HouseMembershipSchema), Type.Null()]),
    ),
    id: Type.Optional(Type.Integer()),
    nameHistory: Type.Optional(Type.Union([Type.Array(MemberNameSchema), Type.Null()])),
    partyHistory: Type.Optional(Type.Union([Type.Array(MemberPartySchema), Type.Null()])),
    thumbnailUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MemberHistory', additionalProperties: false },
)

export type MemberHistory = Static<typeof MemberHistorySchema>

export const MemberHistoryItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(MemberHistorySchema),
  },
  { ref: 'MemberHistoryItem', additionalProperties: false },
)

export type MemberHistoryItem = Static<typeof MemberHistoryItemSchema>

export const MemberMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(MemberItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'MemberMembersServiceSearchResult', additionalProperties: false },
)

export type MemberMembersServiceSearchResult = Static<typeof MemberMembersServiceSearchResultSchema>

export const RegisteredInterestSchema = Type.Cyclic(
  {
    RegisteredInterestSchema: Type.Object(
      {
        childInterests: Type.Optional(
          Type.Union([Type.Array(Type.Ref('RegisteredInterestSchema')), Type.Null()]),
        ),
        createdWhen: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        deletedWhen: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        id: Type.Optional(Type.Integer()),
        interest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isCorrection: Type.Optional(Type.Boolean()),
        lastAmendedWhen: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'RegisteredInterestSchema',
  { ref: 'RegisteredInterest' },
)

export type RegisteredInterest = Static<typeof RegisteredInterestSchema>

export const RegisteredInterestCategorySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    interests: Type.Optional(Type.Union([Type.Array(RegisteredInterestSchema), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortOrder: Type.Optional(Type.Integer()),
  },
  { ref: 'RegisteredInterestCategory', additionalProperties: false },
)

export type RegisteredInterestCategory = Static<typeof RegisteredInterestCategorySchema>

export const MembersInterestsSchema = Type.Object(
  {
    interestCategories: Type.Optional(
      Type.Union([Type.Array(RegisteredInterestCategorySchema), Type.Null()]),
    ),
    member: Type.Optional(MemberSchema),
  },
  { ref: 'MembersInterests', additionalProperties: false },
)

export type MembersInterests = Static<typeof MembersInterestsSchema>

export const MembersInterestsItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(MembersInterestsSchema),
  },
  { ref: 'MembersInterestsItem', additionalProperties: false },
)

export type MembersInterestsItem = Static<typeof MembersInterestsItemSchema>

export const MembersInterestsMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(MembersInterestsItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'MembersInterestsMembersServiceSearchResult', additionalProperties: false },
)

export type MembersInterestsMembersServiceSearchResult = Static<
  typeof MembersInterestsMembersServiceSearchResultSchema
>

export const StaffSchema = Type.Object(
  {
    details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    forename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    surname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Staff', additionalProperties: false },
)

export type Staff = Static<typeof StaffSchema>

export const MembersStaffSchema = Type.Object(
  {
    member: Type.Optional(MemberSchema),
    staff: Type.Optional(Type.Union([Type.Array(StaffSchema), Type.Null()])),
  },
  { ref: 'MembersStaff', additionalProperties: false },
)

export type MembersStaff = Static<typeof MembersStaffSchema>

export const MembersStaffItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(MembersStaffSchema),
  },
  { ref: 'MembersStaffItem', additionalProperties: false },
)

export type MembersStaffItem = Static<typeof MembersStaffItemSchema>

export const MembersStaffMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(MembersStaffItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'MembersStaffMembersServiceSearchResult', additionalProperties: false },
)

export type MembersStaffMembersServiceSearchResult = Static<
  typeof MembersStaffMembersServiceSearchResultSchema
>

export const PartyItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(PartySchema),
  },
  { ref: 'PartyItem', additionalProperties: false },
)

export type PartyItem = Static<typeof PartyItemSchema>

export const PartyMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(PartyItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'PartyMembersServiceSearchResult', additionalProperties: false },
)

export type PartyMembersServiceSearchResult = Static<typeof PartyMembersServiceSearchResultSchema>

export const PartySeatCountItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(PartySeatCountSchema),
  },
  { ref: 'PartySeatCountItem', additionalProperties: false },
)

export type PartySeatCountItem = Static<typeof PartySeatCountItemSchema>

export const PartySeatCountMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(PartySeatCountItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'PartySeatCountMembersServiceSearchResult', additionalProperties: false },
)

export type PartySeatCountMembersServiceSearchResult = Static<
  typeof PartySeatCountMembersServiceSearchResultSchema
>

export const PortraitCropEnumSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'PortraitCropEnum' },
)

export type PortraitCropEnum = Static<typeof PortraitCropEnumSchema>

export const RegisteredInterestCategoryListItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Array(RegisteredInterestCategorySchema), Type.Null()])),
  },
  { ref: 'RegisteredInterestCategoryListItem', additionalProperties: false },
)

export type RegisteredInterestCategoryListItem = Static<
  typeof RegisteredInterestCategoryListItemSchema
>

export const StaffListItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Array(StaffSchema), Type.Null()])),
  },
  { ref: 'StaffListItem', additionalProperties: false },
)

export type StaffListItem = Static<typeof StaffListItemSchema>

export const StringItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StringItem', additionalProperties: false },
)

export type StringItem = Static<typeof StringItemSchema>

export const VoteSchema = Type.Object(
  {
    actedAsTeller: Type.Optional(Type.Boolean()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    divisionNumber: Type.Optional(Type.Integer()),
    house: Type.Optional(HouseSchema),
    id: Type.Optional(Type.Integer()),
    inAffirmativeLobby: Type.Optional(Type.Boolean()),
    numberAgainst: Type.Optional(Type.Integer()),
    numberInFavour: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Vote', additionalProperties: false },
)

export type Vote = Static<typeof VoteSchema>

export const VoteItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(VoteSchema),
  },
  { ref: 'VoteItem', additionalProperties: false },
)

export type VoteItem = Static<typeof VoteItemSchema>

export const VoteMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(VoteItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'VoteMembersServiceSearchResult', additionalProperties: false },
)

export type VoteMembersServiceSearchResult = Static<typeof VoteMembersServiceSearchResultSchema>

export const WrittenQuestionSchema = Type.Object(
  {
    answerIsCorrection: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    answerIsHolding: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    answerText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    answeringBody: Type.Optional(AnsweringBodySchema),
    answeringBodyId: Type.Optional(Type.Integer()),
    answeringMember: Type.Optional(MemberSchema),
    answeringMemberId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    askingMemberId: Type.Optional(Type.Integer()),
    attachmentCount: Type.Optional(Type.Integer()),
    correctingMember: Type.Optional(MemberSchema),
    correctingMemberId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dateAnswered: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    dateForAnswer: Type.Optional(Type.String({ format: 'date-time' })),
    dateTabled: Type.Optional(Type.String({ format: 'date-time' })),
    groupedQuestions: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    groupedQuestionsDates: Type.Optional(
      Type.Union([Type.Array(GroupedQuestionSchema), Type.Null()]),
    ),
    heading: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    house: Type.Optional(HouseSchema),
    id: Type.Optional(Type.Integer()),
    isNamedDay: Type.Optional(Type.Boolean()),
    isWithdrawn: Type.Optional(Type.Boolean()),
    memberHasInterest: Type.Optional(Type.Boolean()),
    questionText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'WrittenQuestion', additionalProperties: false },
)

export type WrittenQuestion = Static<typeof WrittenQuestionSchema>

export const WrittenQuestionItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(WrittenQuestionSchema),
  },
  { ref: 'WrittenQuestionItem', additionalProperties: false },
)

export type WrittenQuestionItem = Static<typeof WrittenQuestionItemSchema>

export const WrittenQuestionMembersServiceSearchResultSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(WrittenQuestionItemSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    resultContext: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skip: Type.Optional(Type.Integer()),
    take: Type.Optional(Type.Integer()),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'WrittenQuestionMembersServiceSearchResult', additionalProperties: false },
)

export type WrittenQuestionMembersServiceSearchResult = Static<
  typeof WrittenQuestionMembersServiceSearchResultSchema
>
