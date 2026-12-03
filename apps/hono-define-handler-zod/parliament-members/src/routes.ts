import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GovernmentDepartmentSchema = z.strictObject({
  id: z.int32().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type GovernmentDepartment = z.infer<typeof GovernmentDepartmentSchema>

export const AnsweringBodySchema = z.strictObject({
  department: GovernmentDepartmentSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  shortName: z.string().nullable().exactOptional(),
  target: z.string().nullable().exactOptional(),
})

export type AnsweringBody = z.infer<typeof AnsweringBodySchema>

export const BiographyExperienceSchema = z.strictObject({
  endMonth: z.int32().nullable().exactOptional(),
  endYear: z.int32().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  organisation: z.string().nullable().exactOptional(),
  startMonth: z.int32().nullable().exactOptional(),
  startYear: z.int32().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type BiographyExperience = z.infer<typeof BiographyExperienceSchema>

export const LinkSchema = z.strictObject({
  href: z.string().nullable().exactOptional(),
  method: z.string().nullable().exactOptional(),
  rel: z.string().nullable().exactOptional(),
})

export type Link = z.infer<typeof LinkSchema>

export const BiographyExperienceListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(BiographyExperienceSchema).nullable().exactOptional(),
})

export type BiographyExperienceListItem = z.infer<typeof BiographyExperienceListItemSchema>

export const HouseSchema = z.union([z.literal(1), z.literal(2)])

export type House = z.infer<typeof HouseSchema>

export const BiographyItemSchema = z.strictObject({
  additionalInfo: z.string().nullable().exactOptional(),
  additionalInfoLink: z.string().nullable().exactOptional(),
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type BiographyItem = z.infer<typeof BiographyItemSchema>

export const MemberStatusSchema = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])

export type MemberStatus = z.infer<typeof MemberStatusSchema>

export const HouseMembershipStatusSchema = z.strictObject({
  status: MemberStatusSchema.exactOptional(),
  statusDescription: z.string().nullable().exactOptional(),
  statusId: z.int32().nullable().exactOptional(),
  statusIsActive: z.boolean().exactOptional(),
  statusNotes: z.string().nullable().exactOptional(),
  statusStartDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type HouseMembershipStatus = z.infer<typeof HouseMembershipStatusSchema>

export const HouseMembershipSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  membershipEndDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  membershipEndReason: z.string().nullable().exactOptional(),
  membershipEndReasonId: z.int32().nullable().exactOptional(),
  membershipEndReasonNotes: z.string().nullable().exactOptional(),
  membershipFrom: z.string().nullable().exactOptional(),
  membershipFromId: z.int32().nullable().exactOptional(),
  membershipStartDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  membershipStatus: HouseMembershipStatusSchema.exactOptional(),
})

export type HouseMembership = z.infer<typeof HouseMembershipSchema>

export const GovernmentTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type GovernmentType = z.infer<typeof GovernmentTypeSchema>

export const PartySchema = z.strictObject({
  abbreviation: z.string().nullable().exactOptional(),
  backgroundColour: z.string().nullable().exactOptional(),
  foregroundColour: z.string().nullable().exactOptional(),
  governmentType: GovernmentTypeSchema.exactOptional(),
  id: z.int32().exactOptional(),
  isIndependentParty: z.boolean().meta({ readOnly: true }).exactOptional(),
  isLordsMainParty: z.boolean().exactOptional(),
  isLordsSpiritualParty: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type Party = z.infer<typeof PartySchema>

export const MemberSchema = z.strictObject({
  gender: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  latestHouseMembership: HouseMembershipSchema.exactOptional(),
  latestParty: PartySchema.exactOptional(),
  nameAddressAs: z.string().nullable().exactOptional(),
  nameDisplayAs: z.string().nullable().exactOptional(),
  nameFullTitle: z.string().nullable().exactOptional(),
  nameListAs: z.string().nullable().exactOptional(),
  thumbnailUrl: z.string().nullable().exactOptional(),
})

export type Member = z.infer<typeof MemberSchema>

export const MemberItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MemberSchema.exactOptional(),
})

export type MemberItem = z.infer<typeof MemberItemSchema>

export const ConstituencyRepresentationSchema = z.strictObject({
  member: MemberItemSchema.exactOptional(),
  representation: HouseMembershipSchema.exactOptional(),
})

export type ConstituencyRepresentation = z.infer<typeof ConstituencyRepresentationSchema>

export const ConstituencySchema = z.strictObject({
  currentRepresentation: ConstituencyRepresentationSchema.exactOptional(),
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Constituency = z.infer<typeof ConstituencySchema>

export const ConstituencyItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: ConstituencySchema.exactOptional(),
})

export type ConstituencyItem = z.infer<typeof ConstituencyItemSchema>

export const ConstituencyMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(ConstituencyItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type ConstituencyMembersServiceSearchResult = z.infer<
  typeof ConstituencyMembersServiceSearchResultSchema
>

export const ConstituencyRepresentationListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(ConstituencyRepresentationSchema).nullable().exactOptional(),
})

export type ConstituencyRepresentationListItem = z.infer<
  typeof ConstituencyRepresentationListItemSchema
>

export const ContactInformationSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  isPreferred: z.boolean().exactOptional(),
  isWebAddress: z.boolean().exactOptional(),
  line1: z.string().nullable().exactOptional(),
  line2: z.string().nullable().exactOptional(),
  line3: z.string().nullable().exactOptional(),
  line4: z.string().nullable().exactOptional(),
  line5: z.string().nullable().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  postcode: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  typeDescription: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type ContactInformation = z.infer<typeof ContactInformationSchema>

export const ContactInformationListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(ContactInformationSchema).nullable().exactOptional(),
})

export type ContactInformationListItem = z.infer<typeof ContactInformationListItemSchema>

export const DebateContributionSchema = z.strictObject({
  answerCount: z.int32().exactOptional(),
  debateId: z.int32().exactOptional(),
  debateTitle: z.string().nullable().exactOptional(),
  debateWebsiteId: z.string().nullable().exactOptional(),
  firstTimecode: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  house: z.string().nullable().exactOptional(),
  interventionCount: z.int32().exactOptional(),
  pointsOfOrderCount: z.int32().exactOptional(),
  questionCount: z.int32().exactOptional(),
  section: z.string().nullable().exactOptional(),
  sittingDate: z.iso.datetime({ offset: true }).exactOptional(),
  speechCount: z.int32().exactOptional(),
  statementsCount: z.int32().exactOptional(),
  supplementaryQuestionCount: z.int32().exactOptional(),
  totalContributions: z.int32().exactOptional(),
})

export type DebateContribution = z.infer<typeof DebateContributionSchema>

export const DebateContributionItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: DebateContributionSchema.exactOptional(),
})

export type DebateContributionItem = z.infer<typeof DebateContributionItemSchema>

export const DebateContributionMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(DebateContributionItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type DebateContributionMembersServiceSearchResult = z.infer<
  typeof DebateContributionMembersServiceSearchResultSchema
>

export const EarlyDayMotionSchema = z.strictObject({
  dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.int32().exactOptional(),
  isAmendment: z.boolean().exactOptional(),
  isPrayer: z.boolean().exactOptional(),
  number: z.string().nullable().exactOptional(),
  sponsorsCount: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type EarlyDayMotion = z.infer<typeof EarlyDayMotionSchema>

export const EarlyDayMotionItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: EarlyDayMotionSchema.exactOptional(),
})

export type EarlyDayMotionItem = z.infer<typeof EarlyDayMotionItemSchema>

export const EarlyDayMotionMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(EarlyDayMotionItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type EarlyDayMotionMembersServiceSearchResult = z.infer<
  typeof EarlyDayMotionMembersServiceSearchResultSchema
>

export const ElectionCandidateSchema = z.strictObject({
  memberId: z.int32().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  party: PartySchema.exactOptional(),
  rankOrder: z.int32().nullable().exactOptional(),
  resultChange: z.string().nullable().exactOptional(),
  voteShare: z.number().nullable().exactOptional(),
  votes: z.int32().exactOptional(),
})

export type ElectionCandidate = z.infer<typeof ElectionCandidateSchema>

export const ElectionResultSchema = z.strictObject({
  candidates: z.array(ElectionCandidateSchema).nullable().exactOptional(),
  constituencyName: z.string().nullable().exactOptional(),
  electionDate: z.iso.datetime({ offset: true }).exactOptional(),
  electionId: z.int32().exactOptional(),
  electionTitle: z.string().nullable().exactOptional(),
  electorate: z.int32().exactOptional(),
  isGeneralElection: z.boolean().exactOptional(),
  isNotional: z.boolean().exactOptional(),
  majority: z.int32().exactOptional(),
  result: z.string().nullable().exactOptional(),
  turnout: z.int32().exactOptional(),
  winningParty: PartySchema.exactOptional(),
})

export type ElectionResult = z.infer<typeof ElectionResultSchema>

export const ElectionResultItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: ElectionResultSchema.exactOptional(),
})

export type ElectionResultItem = z.infer<typeof ElectionResultItemSchema>

export const ElectionResultListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(ElectionResultSchema).nullable().exactOptional(),
})

export type ElectionResultListItem = z.infer<typeof ElectionResultListItemSchema>

export const GenericReferenceDataSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
})

export type GenericReferenceData = z.infer<typeof GenericReferenceDataSchema>

export const GovernmentOppositionPostHolderSchema = z.strictObject({
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  isPaid: z.boolean().exactOptional(),
  layingMinisterName: z.string().nullable().exactOptional(),
  member: MemberItemSchema.exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type GovernmentOppositionPostHolder = z.infer<typeof GovernmentOppositionPostHolderSchema>

export const PostTypeSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type PostType = z.infer<typeof PostTypeSchema>

export const GovernmentOppositionPostSchema = z.strictObject({
  createdWhen: z.iso.datetime({ offset: true }).exactOptional(),
  governmentDepartments: z.array(GovernmentDepartmentSchema).nullable().exactOptional(),
  hansardName: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  postHolders: z.array(GovernmentOppositionPostHolderSchema).nullable().exactOptional(),
  type: PostTypeSchema.exactOptional(),
})

export type GovernmentOppositionPost = z.infer<typeof GovernmentOppositionPostSchema>

export const GovernmentOppositionPostItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: GovernmentOppositionPostSchema.exactOptional(),
})

export type GovernmentOppositionPostItem = z.infer<typeof GovernmentOppositionPostItemSchema>

export const GroupedQuestionSchema = z.strictObject({
  dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  questionUin: z.string().nullable().exactOptional(),
})

export type GroupedQuestion = z.infer<typeof GroupedQuestionSchema>

export const LocationTypeSchema = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])

export type LocationType = z.infer<typeof LocationTypeSchema>

export const LocationContextSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  type: LocationTypeSchema.exactOptional(),
  typeName: z.string().nullable().exactOptional(),
})

export type LocationContext = z.infer<typeof LocationContextSchema>

export const PartySeatCountSchema = z.strictObject({
  female: z.int32().nullable().exactOptional(),
  male: z.int32().nullable().exactOptional(),
  nonBinary: z.int32().nullable().exactOptional(),
  party: PartySchema.exactOptional(),
  total: z.int32().exactOptional(),
})

export type PartySeatCount = z.infer<typeof PartySeatCountSchema>

export const LocationSchema = z.strictObject({
  childContexts: z.array(LocationContextSchema).nullable().exactOptional(),
  context: LocationContextSchema.exactOptional(),
  parentContext: LocationContextSchema.exactOptional(),
  stateOfTheParties: z.array(PartySeatCountSchema).nullable().exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const LocationItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: LocationSchema.exactOptional(),
})

export type LocationItem = z.infer<typeof LocationItemSchema>

export const LordsByTypeSchema = z.strictObject({
  bishop: z.int32().exactOptional(),
  hereditary: z.int32().exactOptional(),
  life: z.int32().exactOptional(),
  party: PartySchema.exactOptional(),
  total: z.int32().exactOptional(),
})

export type LordsByType = z.infer<typeof LordsByTypeSchema>

export const LordsByTypeItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: LordsByTypeSchema.exactOptional(),
})

export type LordsByTypeItem = z.infer<typeof LordsByTypeItemSchema>

export const LordsByTypeMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(LordsByTypeItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type LordsByTypeMembersServiceSearchResult = z.infer<
  typeof LordsByTypeMembersServiceSearchResultSchema
>

export const MemberBiographySchema = z.strictObject({
  committeeMemberships: z.array(BiographyItemSchema).nullable().exactOptional(),
  electionsContested: z.array(BiographyItemSchema).nullable().exactOptional(),
  governmentPosts: z.array(BiographyItemSchema).nullable().exactOptional(),
  houseMemberships: z.array(BiographyItemSchema).nullable().exactOptional(),
  oppositionPosts: z.array(BiographyItemSchema).nullable().exactOptional(),
  otherPosts: z.array(BiographyItemSchema).nullable().exactOptional(),
  partyAffiliations: z.array(BiographyItemSchema).nullable().exactOptional(),
  representations: z.array(BiographyItemSchema).nullable().exactOptional(),
})

export type MemberBiography = z.infer<typeof MemberBiographySchema>

export const MemberBiographyItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MemberBiographySchema.exactOptional(),
})

export type MemberBiographyItem = z.infer<typeof MemberBiographyItemSchema>

export const MemberFocusSchema = z.strictObject({
  category: z.string().nullable().exactOptional(),
  focus: z.array(z.string()).nullable().exactOptional(),
})

export type MemberFocus = z.infer<typeof MemberFocusSchema>

export const MemberFocusListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(MemberFocusSchema).nullable().exactOptional(),
})

export type MemberFocusListItem = z.infer<typeof MemberFocusListItemSchema>

export const MemberNameSchema = z.strictObject({
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  nameAddressAs: z.string().nullable().exactOptional(),
  nameDisplayAs: z.string().nullable().exactOptional(),
  nameFullTitle: z.string().nullable().exactOptional(),
  nameListAs: z.string().nullable().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type MemberName = z.infer<typeof MemberNameSchema>

export const MemberPartySchema = z.strictObject({
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  party: PartySchema.exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type MemberParty = z.infer<typeof MemberPartySchema>

export const MemberHistorySchema = z.strictObject({
  houseMembershipHistory: z.array(HouseMembershipSchema).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  nameHistory: z.array(MemberNameSchema).nullable().exactOptional(),
  partyHistory: z.array(MemberPartySchema).nullable().exactOptional(),
  thumbnailUrl: z.string().nullable().exactOptional(),
})

export type MemberHistory = z.infer<typeof MemberHistorySchema>

export const MemberHistoryItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MemberHistorySchema.exactOptional(),
})

export type MemberHistoryItem = z.infer<typeof MemberHistoryItemSchema>

export const MemberMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(MemberItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type MemberMembersServiceSearchResult = z.infer<
  typeof MemberMembersServiceSearchResultSchema
>

type RegisteredInterestType = {
  childInterests?: RegisteredInterestType[] | null
  createdWhen?: string | null
  deletedWhen?: string | null
  id?: number
  interest?: string | null
  isCorrection?: boolean
  lastAmendedWhen?: string | null
}

export const RegisteredInterestSchema: z.ZodType<RegisteredInterestType> = z.strictObject({
  childInterests: z
    .array(z.lazy(() => RegisteredInterestSchema))
    .nullable()
    .exactOptional(),
  createdWhen: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  deletedWhen: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  interest: z.string().nullable().exactOptional(),
  isCorrection: z.boolean().exactOptional(),
  lastAmendedWhen: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type RegisteredInterest = z.infer<typeof RegisteredInterestSchema>

export const RegisteredInterestCategorySchema = z.strictObject({
  id: z.int32().exactOptional(),
  interests: z.array(RegisteredInterestSchema).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  sortOrder: z.int32().exactOptional(),
})

export type RegisteredInterestCategory = z.infer<typeof RegisteredInterestCategorySchema>

export const MembersInterestsSchema = z.strictObject({
  interestCategories: z.array(RegisteredInterestCategorySchema).nullable().exactOptional(),
  member: MemberSchema.exactOptional(),
})

export type MembersInterests = z.infer<typeof MembersInterestsSchema>

export const MembersInterestsItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MembersInterestsSchema.exactOptional(),
})

export type MembersInterestsItem = z.infer<typeof MembersInterestsItemSchema>

export const MembersInterestsMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(MembersInterestsItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type MembersInterestsMembersServiceSearchResult = z.infer<
  typeof MembersInterestsMembersServiceSearchResultSchema
>

export const StaffSchema = z.strictObject({
  details: z.string().nullable().exactOptional(),
  forename: z.string().nullable().exactOptional(),
  surname: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type Staff = z.infer<typeof StaffSchema>

export const MembersStaffSchema = z.strictObject({
  member: MemberSchema.exactOptional(),
  staff: z.array(StaffSchema).nullable().exactOptional(),
})

export type MembersStaff = z.infer<typeof MembersStaffSchema>

export const MembersStaffItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MembersStaffSchema.exactOptional(),
})

export type MembersStaffItem = z.infer<typeof MembersStaffItemSchema>

export const MembersStaffMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(MembersStaffItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type MembersStaffMembersServiceSearchResult = z.infer<
  typeof MembersStaffMembersServiceSearchResultSchema
>

export const PartyItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: PartySchema.exactOptional(),
})

export type PartyItem = z.infer<typeof PartyItemSchema>

export const PartyMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(PartyItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type PartyMembersServiceSearchResult = z.infer<typeof PartyMembersServiceSearchResultSchema>

export const PartySeatCountItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: PartySeatCountSchema.exactOptional(),
})

export type PartySeatCountItem = z.infer<typeof PartySeatCountItemSchema>

export const PartySeatCountMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(PartySeatCountItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type PartySeatCountMembersServiceSearchResult = z.infer<
  typeof PartySeatCountMembersServiceSearchResultSchema
>

export const PortraitCropEnumSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type PortraitCropEnum = z.infer<typeof PortraitCropEnumSchema>

export const RegisteredInterestCategoryListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(RegisteredInterestCategorySchema).nullable().exactOptional(),
})

export type RegisteredInterestCategoryListItem = z.infer<
  typeof RegisteredInterestCategoryListItemSchema
>

export const StaffListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(StaffSchema).nullable().exactOptional(),
})

export type StaffListItem = z.infer<typeof StaffListItemSchema>

export const StringItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type StringItem = z.infer<typeof StringItemSchema>

export const VoteSchema = z.strictObject({
  actedAsTeller: z.boolean().exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  divisionNumber: z.int32().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  inAffirmativeLobby: z.boolean().exactOptional(),
  numberAgainst: z.int32().exactOptional(),
  numberInFavour: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type Vote = z.infer<typeof VoteSchema>

export const VoteItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: VoteSchema.exactOptional(),
})

export type VoteItem = z.infer<typeof VoteItemSchema>

export const VoteMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(VoteItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type VoteMembersServiceSearchResult = z.infer<typeof VoteMembersServiceSearchResultSchema>

export const WrittenQuestionSchema = z.strictObject({
  answerIsCorrection: z.boolean().nullable().exactOptional(),
  answerIsHolding: z.boolean().nullable().exactOptional(),
  answerText: z.string().nullable().exactOptional(),
  answeringBody: AnsweringBodySchema.exactOptional(),
  answeringBodyId: z.int32().exactOptional(),
  answeringMember: MemberSchema.exactOptional(),
  answeringMemberId: z.int32().nullable().exactOptional(),
  askingMemberId: z.int32().exactOptional(),
  attachmentCount: z.int32().exactOptional(),
  correctingMember: MemberSchema.exactOptional(),
  correctingMemberId: z.int32().nullable().exactOptional(),
  dateAnswered: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  dateForAnswer: z.iso.datetime({ offset: true }).exactOptional(),
  dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  groupedQuestions: z.array(z.string()).nullable().exactOptional(),
  groupedQuestionsDates: z.array(GroupedQuestionSchema).nullable().exactOptional(),
  heading: z.string().nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  isNamedDay: z.boolean().exactOptional(),
  isWithdrawn: z.boolean().exactOptional(),
  memberHasInterest: z.boolean().exactOptional(),
  questionText: z.string().nullable().exactOptional(),
  uin: z.string().nullable().exactOptional(),
})

export type WrittenQuestion = z.infer<typeof WrittenQuestionSchema>

export const WrittenQuestionItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: WrittenQuestionSchema.exactOptional(),
})

export type WrittenQuestionItem = z.infer<typeof WrittenQuestionItemSchema>

export const WrittenQuestionMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(WrittenQuestionItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type WrittenQuestionMembersServiceSearchResult = z.infer<
  typeof WrittenQuestionMembersServiceSearchResultSchema
>

export const getApiLocationBrowseLocationTypeLocationNameHandler = defineHandler({
  param: z.object({
    locationType: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
    ),
    locationName: z.string(),
  }),
  response: LocationItemSchema,
})

export const getApiLocationConstituencySearchHandler = defineHandler({
  query: z.object({
    searchText: z.string().exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: ConstituencyMembersServiceSearchResultSchema,
})

export const getApiLocationConstituencyIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConstituencyItemSchema,
})

export const getApiLocationConstituencyIdElectionResultLatestHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ElectionResultItemSchema,
})

export const getApiLocationConstituencyIdElectionResultElectionIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    electionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ElectionResultItemSchema,
})

export const getApiLocationConstituencyIdElectionResultsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ElectionResultListItemSchema,
})

export const getApiLocationConstituencyIdGeometryHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: StringItemSchema,
})

export const getApiLocationConstituencyIdRepresentationsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConstituencyRepresentationListItemSchema,
})

export const getApiLocationConstituencyIdSynopsisHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: StringItemSchema,
})

export const getApiLordsInterestsRegisterHandler = defineHandler({
  query: z.object({
    searchTerm: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
  }),
  response: MembersInterestsMembersServiceSearchResultSchema,
})

export const getApiLordsInterestsStaffHandler = defineHandler({
  query: z.object({
    searchTerm: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: MembersStaffMembersServiceSearchResultSchema,
})

export const getApiMembersHistoryHandler = defineHandler({
  query: z.object({
    ids: z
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
  }),
  response: z.array(MemberHistoryItemSchema),
})

export const getApiMembersSearchHandler = defineHandler({
  query: z.object({
    Name: z.string().exactOptional(),
    Location: z.string().exactOptional(),
    PostTitle: z.string().exactOptional(),
    PartyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    House: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      )
      .exactOptional(),
    ConstituencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    NameStartsWith: z.string().exactOptional(),
    Gender: z.string().exactOptional(),
    MembershipStartedSince: z.iso.datetime({ offset: true }).exactOptional(),
    'MembershipEnded.MembershipEndedSince': z.iso.datetime({ offset: true }).exactOptional(),
    'MembershipEnded.MembershipEndReasonIds': z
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
    'MembershipInDateRange.WasMemberOnOrAfter': z.iso.datetime({ offset: true }).exactOptional(),
    'MembershipInDateRange.WasMemberOnOrBefore': z.iso.datetime({ offset: true }).exactOptional(),
    'MembershipInDateRange.WasMemberOfHouse': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      )
      .exactOptional(),
    IsEligible: z.stringbool().exactOptional(),
    IsCurrentMember: z.stringbool().exactOptional(),
    PolicyInterestId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Experience: z.string().exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: MemberMembersServiceSearchResultSchema,
})

export const getApiMembersSearchHistoricalHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    dateToSearchFor: z.iso.datetime({ offset: true }).exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: MemberMembersServiceSearchResultSchema,
})

export const getApiMembersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ detailsForDate: z.iso.datetime({ offset: true }).exactOptional() }),
  response: MemberItemSchema,
})

export const getApiMembersIdBiographyHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: MemberBiographyItemSchema,
})

export const getApiMembersIdContactHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ContactInformationListItemSchema,
})

export const getApiMembersIdContributionSummaryHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: DebateContributionMembersServiceSearchResultSchema,
})

export const getApiMembersIdEdmsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: EarlyDayMotionMembersServiceSearchResultSchema,
})

export const getApiMembersIdExperienceHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BiographyExperienceListItemSchema,
})

export const getApiMembersIdFocusHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: MemberFocusListItemSchema,
})

export const getApiMembersIdLatestElectionResultHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ElectionResultItemSchema,
})

export const getApiMembersIdPortraitHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    cropType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
      )
      .exactOptional(),
    webVersion: z.stringbool().default(true).exactOptional(),
  }),
})

export const getApiMembersIdPortraitUrlHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: StringItemSchema,
})

export const getApiMembersIdRegisteredInterestsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    house: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      )
      .exactOptional(),
  }),
  response: RegisteredInterestCategoryListItemSchema,
})

export const getApiMembersIdStaffHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: StaffListItemSchema,
})

export const getApiMembersIdSynopsisHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: StringItemSchema,
})

export const getApiMembersIdThumbnailHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiMembersIdThumbnailUrlHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: StringItemSchema,
})

export const getApiMembersIdVotingHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    house: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(1), z.literal(2)]),
    ),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: VoteMembersServiceSearchResultSchema,
})

export const getApiMembersIdWrittenQuestionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: WrittenQuestionMembersServiceSearchResultSchema,
})

export const getApiPartiesGetActiveHouseHandler = defineHandler({
  param: z.object({
    house: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(1), z.literal(2)]),
    ),
  }),
  response: PartyMembersServiceSearchResultSchema,
})

export const getApiPartiesLordsByTypeForDateHandler = defineHandler({
  param: z.object({ forDate: z.iso.datetime({ offset: true }) }),
  response: LordsByTypeMembersServiceSearchResultSchema,
})

export const getApiPartiesStateOfThePartiesHouseForDateHandler = defineHandler({
  param: z.object({
    house: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(1), z.literal(2)]),
    ),
    forDate: z.iso.datetime({ offset: true }),
  }),
  response: PartySeatCountMembersServiceSearchResultSchema,
})

export const getApiPostsDepartmentsTypeHandler = defineHandler({
  param: z.object({
    type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2)]),
    ),
  }),
  response: z.array(GovernmentDepartmentSchema),
})

export const getApiPostsGovernmentPostsHandler = defineHandler({
  query: z.object({
    departmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(GovernmentOppositionPostItemSchema),
})

export const getApiPostsOppositionPostsHandler = defineHandler({
  query: z.object({
    departmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(GovernmentOppositionPostItemSchema),
})

export const getApiPostsSpeakerAndDeputiesForDateHandler = defineHandler({
  param: z.object({ forDate: z.iso.datetime({ offset: true }) }),
  response: z.array(MemberItemSchema),
})

export const getApiPostsSpokespersonsHandler = defineHandler({
  query: z.object({
    partyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(GovernmentOppositionPostItemSchema),
})

export const getApiReferenceAnsweringBodiesHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nameContains: z.string().exactOptional(),
  }),
  response: z.array(AnsweringBodySchema),
})

export const getApiReferenceDepartmentsHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nameContains: z.string().exactOptional(),
  }),
  response: z.array(GovernmentDepartmentSchema),
})

export const getApiReferenceDepartmentsIdLogoHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiReferencePolicyInterestsHandler = defineHandler({
  response: z.array(GenericReferenceDataSchema),
})
