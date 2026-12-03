import * as v from 'valibot'

export const GovernmentDepartmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      imageUrl: v.nullable(v.string()),
      name: v.nullable(v.string()),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'GovernmentDepartment' }),
)

export type GovernmentDepartment = v.InferOutput<typeof GovernmentDepartmentSchema>

export const AnsweringBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      department: GovernmentDepartmentSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      shortName: v.nullable(v.string()),
      target: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AnsweringBody' }),
)

export type AnsweringBody = v.InferOutput<typeof AnsweringBodySchema>

export const BiographyExperienceSchema = v.pipe(
  v.partial(
    v.strictObject({
      endMonth: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      endYear: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      organisation: v.nullable(v.string()),
      startMonth: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      startYear: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      title: v.nullable(v.string()),
      type: v.nullable(v.string()),
      typeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'BiographyExperience' }),
)

export type BiographyExperience = v.InferOutput<typeof BiographyExperienceSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.strictObject({
      href: v.nullable(v.string()),
      method: v.nullable(v.string()),
      rel: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const BiographyExperienceListItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: v.nullable(v.array(BiographyExperienceSchema)),
    }),
  ),
  v.metadata({ ref: 'BiographyExperienceListItem' }),
)

export type BiographyExperienceListItem = v.InferOutput<typeof BiographyExperienceListItemSchema>

export const HouseSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'House' }),
)

export type House = v.InferOutput<typeof HouseSchema>

export const BiographyItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalInfo: v.nullable(v.string()),
      additionalInfoLink: v.nullable(v.string()),
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      house: HouseSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BiographyItem' }),
)

export type BiographyItem = v.InferOutput<typeof BiographyItemSchema>

export const MemberStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.metadata({ ref: 'MemberStatus' }),
)

export type MemberStatus = v.InferOutput<typeof MemberStatusSchema>

export const HouseMembershipStatusSchema = v.pipe(
  v.partial(
    v.strictObject({
      status: MemberStatusSchema,
      statusDescription: v.nullable(v.string()),
      statusId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      statusIsActive: v.boolean(),
      statusNotes: v.nullable(v.string()),
      statusStartDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'HouseMembershipStatus' }),
)

export type HouseMembershipStatus = v.InferOutput<typeof HouseMembershipStatusSchema>

export const HouseMembershipSchema = v.pipe(
  v.partial(
    v.strictObject({
      house: HouseSchema,
      membershipEndDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      membershipEndReason: v.nullable(v.string()),
      membershipEndReasonId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      membershipEndReasonNotes: v.nullable(v.string()),
      membershipFrom: v.nullable(v.string()),
      membershipFromId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      membershipStartDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      membershipStatus: HouseMembershipStatusSchema,
    }),
  ),
  v.metadata({ ref: 'HouseMembership' }),
)

export type HouseMembership = v.InferOutput<typeof HouseMembershipSchema>

export const GovernmentTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.metadata({ ref: 'GovernmentType' }),
)

export type GovernmentType = v.InferOutput<typeof GovernmentTypeSchema>

export const PartySchema = v.pipe(
  v.partial(
    v.strictObject({
      abbreviation: v.nullable(v.string()),
      backgroundColour: v.nullable(v.string()),
      foregroundColour: v.nullable(v.string()),
      governmentType: GovernmentTypeSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isIndependentParty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      isLordsMainParty: v.boolean(),
      isLordsSpiritualParty: v.boolean(),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Party' }),
)

export type Party = v.InferOutput<typeof PartySchema>

export const MemberSchema = v.pipe(
  v.partial(
    v.strictObject({
      gender: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      latestHouseMembership: HouseMembershipSchema,
      latestParty: PartySchema,
      nameAddressAs: v.nullable(v.string()),
      nameDisplayAs: v.nullable(v.string()),
      nameFullTitle: v.nullable(v.string()),
      nameListAs: v.nullable(v.string()),
      thumbnailUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MemberItemSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MemberSchema })),
  v.metadata({ ref: 'MemberItem' }),
)

export type MemberItem = v.InferOutput<typeof MemberItemSchema>

export const ConstituencyRepresentationSchema = v.pipe(
  v.partial(v.strictObject({ member: MemberItemSchema, representation: HouseMembershipSchema })),
  v.metadata({ ref: 'ConstituencyRepresentation' }),
)

export type ConstituencyRepresentation = v.InferOutput<typeof ConstituencyRepresentationSchema>

export const ConstituencySchema = v.pipe(
  v.partial(
    v.strictObject({
      currentRepresentation: ConstituencyRepresentationSchema,
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Constituency' }),
)

export type Constituency = v.InferOutput<typeof ConstituencySchema>

export const ConstituencyItemSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: ConstituencySchema })),
  v.metadata({ ref: 'ConstituencyItem' }),
)

export type ConstituencyItem = v.InferOutput<typeof ConstituencyItemSchema>

export const ConstituencyMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(ConstituencyItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'ConstituencyMembersServiceSearchResult' }),
)

export type ConstituencyMembersServiceSearchResult = v.InferOutput<
  typeof ConstituencyMembersServiceSearchResultSchema
>

export const ConstituencyRepresentationListItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: v.nullable(v.array(ConstituencyRepresentationSchema)),
    }),
  ),
  v.metadata({ ref: 'ConstituencyRepresentationListItem' }),
)

export type ConstituencyRepresentationListItem = v.InferOutput<
  typeof ConstituencyRepresentationListItemSchema
>

export const ContactInformationSchema = v.pipe(
  v.partial(
    v.strictObject({
      email: v.nullable(v.string()),
      fax: v.nullable(v.string()),
      isPreferred: v.boolean(),
      isWebAddress: v.boolean(),
      line1: v.nullable(v.string()),
      line2: v.nullable(v.string()),
      line3: v.nullable(v.string()),
      line4: v.nullable(v.string()),
      line5: v.nullable(v.string()),
      notes: v.nullable(v.string()),
      phone: v.nullable(v.string()),
      postcode: v.nullable(v.string()),
      type: v.nullable(v.string()),
      typeDescription: v.nullable(v.string()),
      typeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ContactInformation' }),
)

export type ContactInformation = v.InferOutput<typeof ContactInformationSchema>

export const ContactInformationListItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: v.nullable(v.array(ContactInformationSchema)),
    }),
  ),
  v.metadata({ ref: 'ContactInformationListItem' }),
)

export type ContactInformationListItem = v.InferOutput<typeof ContactInformationListItemSchema>

export const DebateContributionSchema = v.pipe(
  v.partial(
    v.strictObject({
      answerCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      debateId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      debateTitle: v.nullable(v.string()),
      debateWebsiteId: v.nullable(v.string()),
      firstTimecode: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      house: v.nullable(v.string()),
      interventionCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pointsOfOrderCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      questionCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      section: v.nullable(v.string()),
      sittingDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      speechCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      statementsCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      supplementaryQuestionCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalContributions: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'DebateContribution' }),
)

export type DebateContribution = v.InferOutput<typeof DebateContributionSchema>

export const DebateContributionItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: DebateContributionSchema }),
  ),
  v.metadata({ ref: 'DebateContributionItem' }),
)

export type DebateContributionItem = v.InferOutput<typeof DebateContributionItemSchema>

export const DebateContributionMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(DebateContributionItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'DebateContributionMembersServiceSearchResult' }),
)

export type DebateContributionMembersServiceSearchResult = v.InferOutput<
  typeof DebateContributionMembersServiceSearchResultSchema
>

export const EarlyDayMotionSchema = v.pipe(
  v.partial(
    v.strictObject({
      dateTabled: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isAmendment: v.boolean(),
      isPrayer: v.boolean(),
      number: v.nullable(v.string()),
      sponsorsCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EarlyDayMotion' }),
)

export type EarlyDayMotion = v.InferOutput<typeof EarlyDayMotionSchema>

export const EarlyDayMotionItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: EarlyDayMotionSchema }),
  ),
  v.metadata({ ref: 'EarlyDayMotionItem' }),
)

export type EarlyDayMotionItem = v.InferOutput<typeof EarlyDayMotionItemSchema>

export const EarlyDayMotionMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(EarlyDayMotionItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'EarlyDayMotionMembersServiceSearchResult' }),
)

export type EarlyDayMotionMembersServiceSearchResult = v.InferOutput<
  typeof EarlyDayMotionMembersServiceSearchResultSchema
>

export const ElectionCandidateSchema = v.pipe(
  v.partial(
    v.strictObject({
      memberId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.nullable(v.string()),
      party: PartySchema,
      rankOrder: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      resultChange: v.nullable(v.string()),
      voteShare: v.nullable(v.number()),
      votes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ElectionCandidate' }),
)

export type ElectionCandidate = v.InferOutput<typeof ElectionCandidateSchema>

export const ElectionResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      candidates: v.nullable(v.array(ElectionCandidateSchema)),
      constituencyName: v.nullable(v.string()),
      electionDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      electionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      electionTitle: v.nullable(v.string()),
      electorate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isGeneralElection: v.boolean(),
      isNotional: v.boolean(),
      majority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      result: v.nullable(v.string()),
      turnout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      winningParty: PartySchema,
    }),
  ),
  v.metadata({ ref: 'ElectionResult' }),
)

export type ElectionResult = v.InferOutput<typeof ElectionResultSchema>

export const ElectionResultItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: ElectionResultSchema }),
  ),
  v.metadata({ ref: 'ElectionResultItem' }),
)

export type ElectionResultItem = v.InferOutput<typeof ElectionResultItemSchema>

export const ElectionResultListItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: v.nullable(v.array(ElectionResultSchema)),
    }),
  ),
  v.metadata({ ref: 'ElectionResultListItem' }),
)

export type ElectionResultListItem = v.InferOutput<typeof ElectionResultListItemSchema>

export const GenericReferenceDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'GenericReferenceData' }),
)

export type GenericReferenceData = v.InferOutput<typeof GenericReferenceDataSchema>

export const GovernmentOppositionPostHolderSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      isPaid: v.boolean(),
      layingMinisterName: v.nullable(v.string()),
      member: MemberItemSchema,
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GovernmentOppositionPostHolder' }),
)

export type GovernmentOppositionPostHolder = v.InferOutput<
  typeof GovernmentOppositionPostHolderSchema
>

export const PostTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'PostType' }),
)

export type PostType = v.InferOutput<typeof PostTypeSchema>

export const GovernmentOppositionPostSchema = v.pipe(
  v.partial(
    v.strictObject({
      createdWhen: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      governmentDepartments: v.nullable(v.array(GovernmentDepartmentSchema)),
      hansardName: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      postHolders: v.nullable(v.array(GovernmentOppositionPostHolderSchema)),
      type: PostTypeSchema,
    }),
  ),
  v.metadata({ ref: 'GovernmentOppositionPost' }),
)

export type GovernmentOppositionPost = v.InferOutput<typeof GovernmentOppositionPostSchema>

export const GovernmentOppositionPostItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: GovernmentOppositionPostSchema,
    }),
  ),
  v.metadata({ ref: 'GovernmentOppositionPostItem' }),
)

export type GovernmentOppositionPostItem = v.InferOutput<typeof GovernmentOppositionPostItemSchema>

export const GroupedQuestionSchema = v.pipe(
  v.partial(
    v.strictObject({
      dateTabled: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      questionUin: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'GroupedQuestion' }),
)

export type GroupedQuestion = v.InferOutput<typeof GroupedQuestionSchema>

export const LocationTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.metadata({ ref: 'LocationType' }),
)

export type LocationType = v.InferOutput<typeof LocationTypeSchema>

export const LocationContextSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      type: LocationTypeSchema,
      typeName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'LocationContext' }),
)

export type LocationContext = v.InferOutput<typeof LocationContextSchema>

export const PartySeatCountSchema = v.pipe(
  v.partial(
    v.strictObject({
      female: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      male: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      nonBinary: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      party: PartySchema,
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'PartySeatCount' }),
)

export type PartySeatCount = v.InferOutput<typeof PartySeatCountSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.strictObject({
      childContexts: v.nullable(v.array(LocationContextSchema)),
      context: LocationContextSchema,
      parentContext: LocationContextSchema,
      stateOfTheParties: v.nullable(v.array(PartySeatCountSchema)),
    }),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const LocationItemSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: LocationSchema })),
  v.metadata({ ref: 'LocationItem' }),
)

export type LocationItem = v.InferOutput<typeof LocationItemSchema>

export const LordsByTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      bishop: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      hereditary: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      life: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      party: PartySchema,
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'LordsByType' }),
)

export type LordsByType = v.InferOutput<typeof LordsByTypeSchema>

export const LordsByTypeItemSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: LordsByTypeSchema })),
  v.metadata({ ref: 'LordsByTypeItem' }),
)

export type LordsByTypeItem = v.InferOutput<typeof LordsByTypeItemSchema>

export const LordsByTypeMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(LordsByTypeItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'LordsByTypeMembersServiceSearchResult' }),
)

export type LordsByTypeMembersServiceSearchResult = v.InferOutput<
  typeof LordsByTypeMembersServiceSearchResultSchema
>

export const MemberBiographySchema = v.pipe(
  v.partial(
    v.strictObject({
      committeeMemberships: v.nullable(v.array(BiographyItemSchema)),
      electionsContested: v.nullable(v.array(BiographyItemSchema)),
      governmentPosts: v.nullable(v.array(BiographyItemSchema)),
      houseMemberships: v.nullable(v.array(BiographyItemSchema)),
      oppositionPosts: v.nullable(v.array(BiographyItemSchema)),
      otherPosts: v.nullable(v.array(BiographyItemSchema)),
      partyAffiliations: v.nullable(v.array(BiographyItemSchema)),
      representations: v.nullable(v.array(BiographyItemSchema)),
    }),
  ),
  v.metadata({ ref: 'MemberBiography' }),
)

export type MemberBiography = v.InferOutput<typeof MemberBiographySchema>

export const MemberBiographyItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MemberBiographySchema }),
  ),
  v.metadata({ ref: 'MemberBiographyItem' }),
)

export type MemberBiographyItem = v.InferOutput<typeof MemberBiographyItemSchema>

export const MemberFocusSchema = v.pipe(
  v.partial(
    v.strictObject({ category: v.nullable(v.string()), focus: v.nullable(v.array(v.string())) }),
  ),
  v.metadata({ ref: 'MemberFocus' }),
)

export type MemberFocus = v.InferOutput<typeof MemberFocusSchema>

export const MemberFocusListItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: v.nullable(v.array(MemberFocusSchema)),
    }),
  ),
  v.metadata({ ref: 'MemberFocusListItem' }),
)

export type MemberFocusListItem = v.InferOutput<typeof MemberFocusListItemSchema>

export const MemberNameSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      nameAddressAs: v.nullable(v.string()),
      nameDisplayAs: v.nullable(v.string()),
      nameFullTitle: v.nullable(v.string()),
      nameListAs: v.nullable(v.string()),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MemberName' }),
)

export type MemberName = v.InferOutput<typeof MemberNameSchema>

export const MemberPartySchema = v.pipe(
  v.partial(
    v.strictObject({
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      party: PartySchema,
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MemberParty' }),
)

export type MemberParty = v.InferOutput<typeof MemberPartySchema>

export const MemberHistorySchema = v.pipe(
  v.partial(
    v.strictObject({
      houseMembershipHistory: v.nullable(v.array(HouseMembershipSchema)),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      nameHistory: v.nullable(v.array(MemberNameSchema)),
      partyHistory: v.nullable(v.array(MemberPartySchema)),
      thumbnailUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'MemberHistory' }),
)

export type MemberHistory = v.InferOutput<typeof MemberHistorySchema>

export const MemberHistoryItemSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MemberHistorySchema })),
  v.metadata({ ref: 'MemberHistoryItem' }),
)

export type MemberHistoryItem = v.InferOutput<typeof MemberHistoryItemSchema>

export const MemberMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(MemberItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'MemberMembersServiceSearchResult' }),
)

export type MemberMembersServiceSearchResult = v.InferOutput<
  typeof MemberMembersServiceSearchResultSchema
>

type RegisteredInterestType = {
  childInterests?: (RegisteredInterestType[] | null) | undefined
  createdWhen?: (string | null) | undefined
  deletedWhen?: (string | null) | undefined
  id?: number | undefined
  interest?: (string | null) | undefined
  isCorrection?: boolean | undefined
  lastAmendedWhen?: (string | null) | undefined
}

export const RegisteredInterestSchema: v.GenericSchema<RegisteredInterestType> = v.pipe(
  v.partial(
    v.strictObject({
      childInterests: v.nullable(v.array(v.lazy(() => RegisteredInterestSchema))),
      createdWhen: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      deletedWhen: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      interest: v.nullable(v.string()),
      isCorrection: v.boolean(),
      lastAmendedWhen: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RegisteredInterest' }),
)

export type RegisteredInterest = v.InferOutput<typeof RegisteredInterestSchema>

export const RegisteredInterestCategorySchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      interests: v.nullable(v.array(RegisteredInterestSchema)),
      name: v.nullable(v.string()),
      sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'RegisteredInterestCategory' }),
)

export type RegisteredInterestCategory = v.InferOutput<typeof RegisteredInterestCategorySchema>

export const MembersInterestsSchema = v.pipe(
  v.partial(
    v.strictObject({
      interestCategories: v.nullable(v.array(RegisteredInterestCategorySchema)),
      member: MemberSchema,
    }),
  ),
  v.metadata({ ref: 'MembersInterests' }),
)

export type MembersInterests = v.InferOutput<typeof MembersInterestsSchema>

export const MembersInterestsItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MembersInterestsSchema }),
  ),
  v.metadata({ ref: 'MembersInterestsItem' }),
)

export type MembersInterestsItem = v.InferOutput<typeof MembersInterestsItemSchema>

export const MembersInterestsMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(MembersInterestsItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'MembersInterestsMembersServiceSearchResult' }),
)

export type MembersInterestsMembersServiceSearchResult = v.InferOutput<
  typeof MembersInterestsMembersServiceSearchResultSchema
>

export const StaffSchema = v.pipe(
  v.partial(
    v.strictObject({
      details: v.nullable(v.string()),
      forename: v.nullable(v.string()),
      surname: v.nullable(v.string()),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Staff' }),
)

export type Staff = v.InferOutput<typeof StaffSchema>

export const MembersStaffSchema = v.pipe(
  v.partial(v.strictObject({ member: MemberSchema, staff: v.nullable(v.array(StaffSchema)) })),
  v.metadata({ ref: 'MembersStaff' }),
)

export type MembersStaff = v.InferOutput<typeof MembersStaffSchema>

export const MembersStaffItemSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MembersStaffSchema })),
  v.metadata({ ref: 'MembersStaffItem' }),
)

export type MembersStaffItem = v.InferOutput<typeof MembersStaffItemSchema>

export const MembersStaffMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(MembersStaffItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'MembersStaffMembersServiceSearchResult' }),
)

export type MembersStaffMembersServiceSearchResult = v.InferOutput<
  typeof MembersStaffMembersServiceSearchResultSchema
>

export const PartyItemSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: PartySchema })),
  v.metadata({ ref: 'PartyItem' }),
)

export type PartyItem = v.InferOutput<typeof PartyItemSchema>

export const PartyMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(PartyItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'PartyMembersServiceSearchResult' }),
)

export type PartyMembersServiceSearchResult = v.InferOutput<
  typeof PartyMembersServiceSearchResultSchema
>

export const PartySeatCountItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: PartySeatCountSchema }),
  ),
  v.metadata({ ref: 'PartySeatCountItem' }),
)

export type PartySeatCountItem = v.InferOutput<typeof PartySeatCountItemSchema>

export const PartySeatCountMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(PartySeatCountItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'PartySeatCountMembersServiceSearchResult' }),
)

export type PartySeatCountMembersServiceSearchResult = v.InferOutput<
  typeof PartySeatCountMembersServiceSearchResultSchema
>

export const PortraitCropEnumSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.metadata({ ref: 'PortraitCropEnum' }),
)

export type PortraitCropEnum = v.InferOutput<typeof PortraitCropEnumSchema>

export const RegisteredInterestCategoryListItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: v.nullable(v.array(RegisteredInterestCategorySchema)),
    }),
  ),
  v.metadata({ ref: 'RegisteredInterestCategoryListItem' }),
)

export type RegisteredInterestCategoryListItem = v.InferOutput<
  typeof RegisteredInterestCategoryListItemSchema
>

export const StaffListItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: v.nullable(v.array(StaffSchema)),
    }),
  ),
  v.metadata({ ref: 'StaffListItem' }),
)

export type StaffListItem = v.InferOutput<typeof StaffListItemSchema>

export const StringItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'StringItem' }),
)

export type StringItem = v.InferOutput<typeof StringItemSchema>

export const VoteSchema = v.pipe(
  v.partial(
    v.strictObject({
      actedAsTeller: v.boolean(),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      divisionNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      house: HouseSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      inAffirmativeLobby: v.boolean(),
      numberAgainst: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      numberInFavour: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Vote' }),
)

export type Vote = v.InferOutput<typeof VoteSchema>

export const VoteItemSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: VoteSchema })),
  v.metadata({ ref: 'VoteItem' }),
)

export type VoteItem = v.InferOutput<typeof VoteItemSchema>

export const VoteMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(VoteItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'VoteMembersServiceSearchResult' }),
)

export type VoteMembersServiceSearchResult = v.InferOutput<
  typeof VoteMembersServiceSearchResultSchema
>

export const WrittenQuestionSchema = v.pipe(
  v.partial(
    v.strictObject({
      answerIsCorrection: v.nullable(v.boolean()),
      answerIsHolding: v.nullable(v.boolean()),
      answerText: v.nullable(v.string()),
      answeringBody: AnsweringBodySchema,
      answeringBodyId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      answeringMember: MemberSchema,
      answeringMemberId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      askingMemberId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attachmentCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      correctingMember: MemberSchema,
      correctingMemberId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      dateAnswered: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dateForAnswer: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dateTabled: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      groupedQuestions: v.nullable(v.array(v.string())),
      groupedQuestionsDates: v.nullable(v.array(GroupedQuestionSchema)),
      heading: v.nullable(v.string()),
      house: HouseSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isNamedDay: v.boolean(),
      isWithdrawn: v.boolean(),
      memberHasInterest: v.boolean(),
      questionText: v.nullable(v.string()),
      uin: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'WrittenQuestion' }),
)

export type WrittenQuestion = v.InferOutput<typeof WrittenQuestionSchema>

export const WrittenQuestionItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: WrittenQuestionSchema }),
  ),
  v.metadata({ ref: 'WrittenQuestionItem' }),
)

export type WrittenQuestionItem = v.InferOutput<typeof WrittenQuestionItemSchema>

export const WrittenQuestionMembersServiceSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(WrittenQuestionItemSchema)),
      links: v.nullable(v.array(LinkSchema)),
      resultContext: v.nullable(v.string()),
      skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'WrittenQuestionMembersServiceSearchResult' }),
)

export type WrittenQuestionMembersServiceSearchResult = v.InferOutput<
  typeof WrittenQuestionMembersServiceSearchResultSchema
>
