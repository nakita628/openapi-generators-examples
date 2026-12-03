import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const GovernmentDepartmentSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imageUrl?': 'string | null',
  'name?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type GovernmentDepartment = typeof GovernmentDepartmentSchema.infer

export const AnsweringBodySchema = type({
  'department?': GovernmentDepartmentSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'shortName?': 'string | null',
  'target?': 'string | null',
  '+': 'reject',
})

export type AnsweringBody = typeof AnsweringBodySchema.infer

export const BiographyExperienceSchema = type({
  'endMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'endYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'organisation?': 'string | null',
  'startMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'startYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
  'typeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BiographyExperience = typeof BiographyExperienceSchema.infer

export const LinkSchema = type({
  'href?': 'string | null',
  'method?': 'string | null',
  'rel?': 'string | null',
  '+': 'reject',
})

export type Link = typeof LinkSchema.infer

export const BiographyExperienceListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(BiographyExperienceSchema).array()).or('null'),
  '+': 'reject',
})

export type BiographyExperienceListItem = typeof BiographyExperienceListItemSchema.infer

export const HouseSchema = type('1 | 2')

export type House = typeof HouseSchema.infer

export const BiographyItemSchema = type({
  'additionalInfo?': 'string | null',
  'additionalInfoLink?': 'string | null',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type BiographyItem = typeof BiographyItemSchema.infer

export const MemberStatusSchema = type('0 | 1 | 2 | 3')

export type MemberStatus = typeof MemberStatusSchema.infer

export const HouseMembershipStatusSchema = type({
  'status?': MemberStatusSchema,
  'statusDescription?': 'string | null',
  'statusId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'statusIsActive?': 'boolean',
  'statusNotes?': 'string | null',
  'statusStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type HouseMembershipStatus = typeof HouseMembershipStatusSchema.infer

export const HouseMembershipSchema = type({
  'house?': HouseSchema,
  'membershipEndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'membershipEndReason?': 'string | null',
  'membershipEndReasonId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'membershipEndReasonNotes?': 'string | null',
  'membershipFrom?': 'string | null',
  'membershipFromId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'membershipStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'membershipStatus?': HouseMembershipStatusSchema,
  '+': 'reject',
})

export type HouseMembership = typeof HouseMembershipSchema.infer

export const GovernmentTypeSchema = type('0 | 1 | 2 | 3')

export type GovernmentType = typeof GovernmentTypeSchema.infer

export const PartySchema = type({
  'abbreviation?': 'string | null',
  'backgroundColour?': 'string | null',
  'foregroundColour?': 'string | null',
  'governmentType?': GovernmentTypeSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isIndependentParty?': 'boolean',
  'isLordsMainParty?': 'boolean',
  'isLordsSpiritualParty?': 'boolean',
  'name?': 'string | null',
  '+': 'reject',
})

export type Party = typeof PartySchema.infer

export const MemberSchema = type({
  'gender?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latestHouseMembership?': HouseMembershipSchema,
  'latestParty?': PartySchema,
  'nameAddressAs?': 'string | null',
  'nameDisplayAs?': 'string | null',
  'nameFullTitle?': 'string | null',
  'nameListAs?': 'string | null',
  'thumbnailUrl?': 'string | null',
  '+': 'reject',
})

export type Member = typeof MemberSchema.infer

export const MemberItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MemberSchema,
  '+': 'reject',
})

export type MemberItem = typeof MemberItemSchema.infer

export const ConstituencyRepresentationSchema = type({
  'member?': MemberItemSchema,
  'representation?': HouseMembershipSchema,
  '+': 'reject',
})

export type ConstituencyRepresentation = typeof ConstituencyRepresentationSchema.infer

export const ConstituencySchema = type({
  'currentRepresentation?': ConstituencyRepresentationSchema,
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type Constituency = typeof ConstituencySchema.infer

export const ConstituencyItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': ConstituencySchema,
  '+': 'reject',
})

export type ConstituencyItem = typeof ConstituencyItemSchema.infer

export const ConstituencyMembersServiceSearchResultSchema = type({
  'items?': type(type(ConstituencyItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ConstituencyMembersServiceSearchResult =
  typeof ConstituencyMembersServiceSearchResultSchema.infer

export const ConstituencyRepresentationListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(ConstituencyRepresentationSchema).array()).or('null'),
  '+': 'reject',
})

export type ConstituencyRepresentationListItem =
  typeof ConstituencyRepresentationListItemSchema.infer

export const ContactInformationSchema = type({
  'email?': 'string | null',
  'fax?': 'string | null',
  'isPreferred?': 'boolean',
  'isWebAddress?': 'boolean',
  'line1?': 'string | null',
  'line2?': 'string | null',
  'line3?': 'string | null',
  'line4?': 'string | null',
  'line5?': 'string | null',
  'notes?': 'string | null',
  'phone?': 'string | null',
  'postcode?': 'string | null',
  'type?': 'string | null',
  'typeDescription?': 'string | null',
  'typeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ContactInformation = typeof ContactInformationSchema.infer

export const ContactInformationListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(ContactInformationSchema).array()).or('null'),
  '+': 'reject',
})

export type ContactInformationListItem = typeof ContactInformationListItemSchema.infer

export const DebateContributionSchema = type({
  'answerCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'debateId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'debateTitle?': 'string | null',
  'debateWebsiteId?': 'string | null',
  'firstTimecode?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'house?': 'string | null',
  'interventionCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pointsOfOrderCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'questionCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'section?': 'string | null',
  'sittingDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'speechCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'statementsCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'supplementaryQuestionCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalContributions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DebateContribution = typeof DebateContributionSchema.infer

export const DebateContributionItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': DebateContributionSchema,
  '+': 'reject',
})

export type DebateContributionItem = typeof DebateContributionItemSchema.infer

export const DebateContributionMembersServiceSearchResultSchema = type({
  'items?': type(type(DebateContributionItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DebateContributionMembersServiceSearchResult =
  typeof DebateContributionMembersServiceSearchResultSchema.infer

export const EarlyDayMotionSchema = type({
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isAmendment?': 'boolean',
  'isPrayer?': 'boolean',
  'number?': 'string | null',
  'sponsorsCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
})

export type EarlyDayMotion = typeof EarlyDayMotionSchema.infer

export const EarlyDayMotionItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': EarlyDayMotionSchema,
  '+': 'reject',
})

export type EarlyDayMotionItem = typeof EarlyDayMotionItemSchema.infer

export const EarlyDayMotionMembersServiceSearchResultSchema = type({
  'items?': type(type(EarlyDayMotionItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EarlyDayMotionMembersServiceSearchResult =
  typeof EarlyDayMotionMembersServiceSearchResultSchema.infer

export const ElectionCandidateSchema = type({
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'name?': 'string | null',
  'party?': PartySchema,
  'rankOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'resultChange?': 'string | null',
  'voteShare?': 'number | null',
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ElectionCandidate = typeof ElectionCandidateSchema.infer

export const ElectionResultSchema = type({
  'candidates?': type(type(ElectionCandidateSchema).array()).or('null'),
  'constituencyName?': 'string | null',
  'electionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'electionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'electionTitle?': 'string | null',
  'electorate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isGeneralElection?': 'boolean',
  'isNotional?': 'boolean',
  'majority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'result?': 'string | null',
  'turnout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'winningParty?': PartySchema,
  '+': 'reject',
})

export type ElectionResult = typeof ElectionResultSchema.infer

export const ElectionResultItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': ElectionResultSchema,
  '+': 'reject',
})

export type ElectionResultItem = typeof ElectionResultItemSchema.infer

export const ElectionResultListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(ElectionResultSchema).array()).or('null'),
  '+': 'reject',
})

export type ElectionResultListItem = typeof ElectionResultListItemSchema.infer

export const GenericReferenceDataSchema = type({
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type GenericReferenceData = typeof GenericReferenceDataSchema.infer

export const GovernmentOppositionPostHolderSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'isPaid?': 'boolean',
  'layingMinisterName?': 'string | null',
  'member?': MemberItemSchema,
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type GovernmentOppositionPostHolder = typeof GovernmentOppositionPostHolderSchema.infer

export const PostTypeSchema = type('0 | 1 | 2')

export type PostType = typeof PostTypeSchema.infer

export const GovernmentOppositionPostSchema = type({
  'createdWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'governmentDepartments?': type(type(GovernmentDepartmentSchema).array()).or('null'),
  'hansardName?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'postHolders?': type(type(GovernmentOppositionPostHolderSchema).array()).or('null'),
  'type?': PostTypeSchema,
  '+': 'reject',
})

export type GovernmentOppositionPost = typeof GovernmentOppositionPostSchema.infer

export const GovernmentOppositionPostItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': GovernmentOppositionPostSchema,
  '+': 'reject',
})

export type GovernmentOppositionPostItem = typeof GovernmentOppositionPostItemSchema.infer

export const GroupedQuestionSchema = type({
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'questionUin?': 'string | null',
  '+': 'reject',
})

export type GroupedQuestion = typeof GroupedQuestionSchema.infer

export const LocationTypeSchema = type('0 | 1 | 2 | 3')

export type LocationType = typeof LocationTypeSchema.infer

export const LocationContextSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'type?': LocationTypeSchema,
  'typeName?': 'string | null',
  '+': 'reject',
})

export type LocationContext = typeof LocationContextSchema.infer

export const PartySeatCountSchema = type({
  'female?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'male?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'nonBinary?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'party?': PartySchema,
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PartySeatCount = typeof PartySeatCountSchema.infer

export const LocationSchema = type({
  'childContexts?': type(type(LocationContextSchema).array()).or('null'),
  'context?': LocationContextSchema,
  'parentContext?': LocationContextSchema,
  'stateOfTheParties?': type(type(PartySeatCountSchema).array()).or('null'),
  '+': 'reject',
})

export type Location = typeof LocationSchema.infer

export const LocationItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': LocationSchema,
  '+': 'reject',
})

export type LocationItem = typeof LocationItemSchema.infer

export const LordsByTypeSchema = type({
  'bishop?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hereditary?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'life?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'party?': PartySchema,
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type LordsByType = typeof LordsByTypeSchema.infer

export const LordsByTypeItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': LordsByTypeSchema,
  '+': 'reject',
})

export type LordsByTypeItem = typeof LordsByTypeItemSchema.infer

export const LordsByTypeMembersServiceSearchResultSchema = type({
  'items?': type(type(LordsByTypeItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type LordsByTypeMembersServiceSearchResult =
  typeof LordsByTypeMembersServiceSearchResultSchema.infer

export const MemberBiographySchema = type({
  'committeeMemberships?': type(type(BiographyItemSchema).array()).or('null'),
  'electionsContested?': type(type(BiographyItemSchema).array()).or('null'),
  'governmentPosts?': type(type(BiographyItemSchema).array()).or('null'),
  'houseMemberships?': type(type(BiographyItemSchema).array()).or('null'),
  'oppositionPosts?': type(type(BiographyItemSchema).array()).or('null'),
  'otherPosts?': type(type(BiographyItemSchema).array()).or('null'),
  'partyAffiliations?': type(type(BiographyItemSchema).array()).or('null'),
  'representations?': type(type(BiographyItemSchema).array()).or('null'),
  '+': 'reject',
})

export type MemberBiography = typeof MemberBiographySchema.infer

export const MemberBiographyItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MemberBiographySchema,
  '+': 'reject',
})

export type MemberBiographyItem = typeof MemberBiographyItemSchema.infer

export const MemberFocusSchema = type({
  'category?': 'string | null',
  'focus?': 'string[] | null',
  '+': 'reject',
})

export type MemberFocus = typeof MemberFocusSchema.infer

export const MemberFocusListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(MemberFocusSchema).array()).or('null'),
  '+': 'reject',
})

export type MemberFocusListItem = typeof MemberFocusListItemSchema.infer

export const MemberNameSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'nameAddressAs?': 'string | null',
  'nameDisplayAs?': 'string | null',
  'nameFullTitle?': 'string | null',
  'nameListAs?': 'string | null',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type MemberName = typeof MemberNameSchema.infer

export const MemberPartySchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'party?': PartySchema,
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type MemberParty = typeof MemberPartySchema.infer

export const MemberHistorySchema = type({
  'houseMembershipHistory?': type(type(HouseMembershipSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'nameHistory?': type(type(MemberNameSchema).array()).or('null'),
  'partyHistory?': type(type(MemberPartySchema).array()).or('null'),
  'thumbnailUrl?': 'string | null',
  '+': 'reject',
})

export type MemberHistory = typeof MemberHistorySchema.infer

export const MemberHistoryItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MemberHistorySchema,
  '+': 'reject',
})

export type MemberHistoryItem = typeof MemberHistoryItemSchema.infer

export const MemberMembersServiceSearchResultSchema = type({
  'items?': type(type(MemberItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MemberMembersServiceSearchResult = typeof MemberMembersServiceSearchResultSchema.infer

export const RegisteredInterestSchema = scope({
  RegisteredInterestSchema: {
    'childInterests?': 'RegisteredInterestSchema[] | null',
    'createdWhen?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'deletedWhen?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'interest?': 'string | null',
    'isCorrection?': 'boolean',
    'lastAmendedWhen?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    '+': 'reject',
  },
}).export().RegisteredInterestSchema

export type RegisteredInterest = typeof RegisteredInterestSchema.infer

export const RegisteredInterestCategorySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'interests?': type(type(RegisteredInterestSchema).array()).or('null'),
  'name?': 'string | null',
  'sortOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type RegisteredInterestCategory = typeof RegisteredInterestCategorySchema.infer

export const MembersInterestsSchema = type({
  'interestCategories?': type(type(RegisteredInterestCategorySchema).array()).or('null'),
  'member?': MemberSchema,
  '+': 'reject',
})

export type MembersInterests = typeof MembersInterestsSchema.infer

export const MembersInterestsItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MembersInterestsSchema,
  '+': 'reject',
})

export type MembersInterestsItem = typeof MembersInterestsItemSchema.infer

export const MembersInterestsMembersServiceSearchResultSchema = type({
  'items?': type(type(MembersInterestsItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MembersInterestsMembersServiceSearchResult =
  typeof MembersInterestsMembersServiceSearchResultSchema.infer

export const StaffSchema = type({
  'details?': 'string | null',
  'forename?': 'string | null',
  'surname?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type Staff = typeof StaffSchema.infer

export const MembersStaffSchema = type({
  'member?': MemberSchema,
  'staff?': type(type(StaffSchema).array()).or('null'),
  '+': 'reject',
})

export type MembersStaff = typeof MembersStaffSchema.infer

export const MembersStaffItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MembersStaffSchema,
  '+': 'reject',
})

export type MembersStaffItem = typeof MembersStaffItemSchema.infer

export const MembersStaffMembersServiceSearchResultSchema = type({
  'items?': type(type(MembersStaffItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MembersStaffMembersServiceSearchResult =
  typeof MembersStaffMembersServiceSearchResultSchema.infer

export const PartyItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': PartySchema,
  '+': 'reject',
})

export type PartyItem = typeof PartyItemSchema.infer

export const PartyMembersServiceSearchResultSchema = type({
  'items?': type(type(PartyItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PartyMembersServiceSearchResult = typeof PartyMembersServiceSearchResultSchema.infer

export const PartySeatCountItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': PartySeatCountSchema,
  '+': 'reject',
})

export type PartySeatCountItem = typeof PartySeatCountItemSchema.infer

export const PartySeatCountMembersServiceSearchResultSchema = type({
  'items?': type(type(PartySeatCountItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PartySeatCountMembersServiceSearchResult =
  typeof PartySeatCountMembersServiceSearchResultSchema.infer

export const PortraitCropEnumSchema = type('0 | 1 | 2 | 3')

export type PortraitCropEnum = typeof PortraitCropEnumSchema.infer

export const RegisteredInterestCategoryListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(RegisteredInterestCategorySchema).array()).or('null'),
  '+': 'reject',
})

export type RegisteredInterestCategoryListItem =
  typeof RegisteredInterestCategoryListItemSchema.infer

export const StaffListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(StaffSchema).array()).or('null'),
  '+': 'reject',
})

export type StaffListItem = typeof StaffListItemSchema.infer

export const StringItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': 'string | null',
  '+': 'reject',
})

export type StringItem = typeof StringItemSchema.infer

export const VoteSchema = type({
  'actedAsTeller?': 'boolean',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'divisionNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inAffirmativeLobby?': 'boolean',
  'numberAgainst?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberInFavour?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
})

export type Vote = typeof VoteSchema.infer

export const VoteItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': VoteSchema,
  '+': 'reject',
})

export type VoteItem = typeof VoteItemSchema.infer

export const VoteMembersServiceSearchResultSchema = type({
  'items?': type(type(VoteItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type VoteMembersServiceSearchResult = typeof VoteMembersServiceSearchResultSchema.infer

export const WrittenQuestionSchema = type({
  'answerIsCorrection?': 'boolean | null',
  'answerIsHolding?': 'boolean | null',
  'answerText?': 'string | null',
  'answeringBody?': AnsweringBodySchema,
  'answeringBodyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'answeringMember?': MemberSchema,
  'answeringMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'askingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'attachmentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'correctingMember?': MemberSchema,
  'correctingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'dateAnswered?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dateForAnswer?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'groupedQuestions?': 'string[] | null',
  'groupedQuestionsDates?': type(type(GroupedQuestionSchema).array()).or('null'),
  'heading?': 'string | null',
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isNamedDay?': 'boolean',
  'isWithdrawn?': 'boolean',
  'memberHasInterest?': 'boolean',
  'questionText?': 'string | null',
  'uin?': 'string | null',
  '+': 'reject',
})

export type WrittenQuestion = typeof WrittenQuestionSchema.infer

export const WrittenQuestionItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': WrittenQuestionSchema,
  '+': 'reject',
})

export type WrittenQuestionItem = typeof WrittenQuestionItemSchema.infer

export const WrittenQuestionMembersServiceSearchResultSchema = type({
  'items?': type(type(WrittenQuestionItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type WrittenQuestionMembersServiceSearchResult =
  typeof WrittenQuestionMembersServiceSearchResultSchema.infer

export const getApiLocationBrowseLocationTypeLocationNameHandler = defineHandler({
  param: {
    '~standard': type({
      locationType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3'),
      locationName: 'string',
    })['~standard'],
  },
  response: { '~standard': LocationItemSchema['~standard'] },
})

export const getApiLocationConstituencySearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchText?': 'string',
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConstituencyMembersServiceSearchResultSchema['~standard'] },
})

export const getApiLocationConstituencyIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConstituencyItemSchema['~standard'] },
})

export const getApiLocationConstituencyIdElectionResultLatestHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ElectionResultItemSchema['~standard'] },
})

export const getApiLocationConstituencyIdElectionResultElectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      electionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ElectionResultItemSchema['~standard'] },
})

export const getApiLocationConstituencyIdElectionResultsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ElectionResultListItemSchema['~standard'] },
})

export const getApiLocationConstituencyIdGeometryHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': StringItemSchema['~standard'] },
})

export const getApiLocationConstituencyIdRepresentationsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConstituencyRepresentationListItemSchema['~standard'] },
})

export const getApiLocationConstituencyIdSynopsisHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': StringItemSchema['~standard'] },
})

export const getApiLordsInterestsRegisterHandler = defineHandler({
  query: {
    '~standard': type({
      'searchTerm?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MembersInterestsMembersServiceSearchResultSchema['~standard'] },
})

export const getApiLordsInterestsStaffHandler = defineHandler({
  query: {
    '~standard': type({
      'searchTerm?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MembersStaffMembersServiceSearchResultSchema['~standard'] },
})

export const getApiMembersHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(MemberHistoryItemSchema).array()['~standard'] },
})

export const getApiMembersSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'Name?': 'string',
      'Location?': 'string',
      'PostTitle?': 'string',
      'PartyId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'House?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      'ConstituencyId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'NameStartsWith?': 'string',
      'Gender?': 'string',
      'MembershipStartedSince?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MembershipEnded.MembershipEndedSince?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MembershipEnded.MembershipEndReasonIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'MembershipInDateRange.WasMemberOnOrAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MembershipInDateRange.WasMemberOnOrBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MembershipInDateRange.WasMemberOfHouse?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      'IsEligible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'IsCurrentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PolicyInterestId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Experience?': 'string',
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MemberMembersServiceSearchResultSchema['~standard'] },
})

export const getApiMembersSearchHistoricalHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'dateToSearchFor?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MemberMembersServiceSearchResultSchema['~standard'] },
})

export const getApiMembersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'detailsForDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': MemberItemSchema['~standard'] },
})

export const getApiMembersIdBiographyHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MemberBiographyItemSchema['~standard'] },
})

export const getApiMembersIdContactHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ContactInformationListItemSchema['~standard'] },
})

export const getApiMembersIdContributionSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DebateContributionMembersServiceSearchResultSchema['~standard'] },
})

export const getApiMembersIdEdmsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EarlyDayMotionMembersServiceSearchResultSchema['~standard'] },
})

export const getApiMembersIdExperienceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BiographyExperienceListItemSchema['~standard'] },
})

export const getApiMembersIdFocusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MemberFocusListItemSchema['~standard'] },
})

export const getApiMembersIdLatestElectionResultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ElectionResultItemSchema['~standard'] },
})

export const getApiMembersIdPortraitHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cropType?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3'),
      'webVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiMembersIdPortraitUrlHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': StringItemSchema['~standard'] },
})

export const getApiMembersIdRegisteredInterestsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'house?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
    })['~standard'],
  },
  response: { '~standard': RegisteredInterestCategoryListItemSchema['~standard'] },
})

export const getApiMembersIdStaffHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': StaffListItemSchema['~standard'] },
})

export const getApiMembersIdSynopsisHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': StringItemSchema['~standard'] },
})

export const getApiMembersIdThumbnailHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiMembersIdThumbnailUrlHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': StringItemSchema['~standard'] },
})

export const getApiMembersIdVotingHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      house: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': VoteMembersServiceSearchResultSchema['~standard'] },
})

export const getApiMembersIdWrittenQuestionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': WrittenQuestionMembersServiceSearchResultSchema['~standard'] },
})

export const getApiPartiesGetActiveHouseHandler = defineHandler({
  param: {
    '~standard': type({
      house: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
    })['~standard'],
  },
  response: { '~standard': PartyMembersServiceSearchResultSchema['~standard'] },
})

export const getApiPartiesLordsByTypeForDateHandler = defineHandler({
  param: {
    '~standard': type({
      forDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': LordsByTypeMembersServiceSearchResultSchema['~standard'] },
})

export const getApiPartiesStateOfThePartiesHouseForDateHandler = defineHandler({
  param: {
    '~standard': type({
      house: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      forDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PartySeatCountMembersServiceSearchResultSchema['~standard'] },
})

export const getApiPostsDepartmentsTypeHandler = defineHandler({
  param: {
    '~standard': type({
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
    })['~standard'],
  },
  response: { '~standard': type(GovernmentDepartmentSchema).array()['~standard'] },
})

export const getApiPostsGovernmentPostsHandler = defineHandler({
  query: {
    '~standard': type({
      'departmentId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GovernmentOppositionPostItemSchema).array()['~standard'] },
})

export const getApiPostsOppositionPostsHandler = defineHandler({
  query: {
    '~standard': type({
      'departmentId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GovernmentOppositionPostItemSchema).array()['~standard'] },
})

export const getApiPostsSpeakerAndDeputiesForDateHandler = defineHandler({
  param: {
    '~standard': type({
      forDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(MemberItemSchema).array()['~standard'] },
})

export const getApiPostsSpokespersonsHandler = defineHandler({
  query: {
    '~standard': type({
      'partyId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GovernmentOppositionPostItemSchema).array()['~standard'] },
})

export const getApiReferenceAnsweringBodiesHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nameContains?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AnsweringBodySchema).array()['~standard'] },
})

export const getApiReferenceDepartmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nameContains?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(GovernmentDepartmentSchema).array()['~standard'] },
})

export const getApiReferenceDepartmentsIdLogoHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiReferencePolicyInterestsHandler = defineHandler({
  response: { '~standard': type(GenericReferenceDataSchema).array()['~standard'] },
})
