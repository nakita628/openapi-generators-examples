import { Schema } from 'effect'

export const GovernmentDepartmentSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'imageUrl', 'name', 'url'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GovernmentDepartment' })

export type GovernmentDepartment = Schema.Schema.Type<typeof GovernmentDepartmentSchema>

export const AnsweringBodySchema = Schema.StructWithRest(
  Schema.Struct({
    department: Schema.optionalKey(GovernmentDepartmentSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    shortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    target: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['department', 'id', 'name', 'shortName', 'target'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AnsweringBody' })

export type AnsweringBody = Schema.Schema.Type<typeof AnsweringBodySchema>

export const BiographyExperienceSchema = Schema.StructWithRest(
  Schema.Struct({
    endMonth: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    endYear: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    organisation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startMonth: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    startYear: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'endMonth',
          'endYear',
          'id',
          'organisation',
          'startMonth',
          'startYear',
          'title',
          'type',
          'typeId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BiographyExperience' })

export type BiographyExperience = Schema.Schema.Type<typeof BiographyExperienceSchema>

export const LinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.NullOr(Schema.String)),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['href', 'method', 'rel'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const BiographyExperienceListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyExperienceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BiographyExperienceListItem' })

export type BiographyExperienceListItem = Schema.Schema.Type<
  typeof BiographyExperienceListItemSchema
>

export const HouseSchema = Schema.Literals([1, 2]).annotate({ identifier: 'House' })

export type House = Schema.Schema.Type<typeof HouseSchema>

export const BiographyItemSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalInfo: Schema.optionalKey(Schema.NullOr(Schema.String)),
    additionalInfoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalInfo',
          'additionalInfoLink',
          'endDate',
          'house',
          'id',
          'name',
          'startDate',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BiographyItem' })

export type BiographyItem = Schema.Schema.Type<typeof BiographyItemSchema>

export const MemberStatusSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  identifier: 'MemberStatus',
})

export type MemberStatus = Schema.Schema.Type<typeof MemberStatusSchema>

export const HouseMembershipStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(MemberStatusSchema),
    statusDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statusId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    statusIsActive: Schema.optionalKey(Schema.Boolean),
    statusNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statusStartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'status',
          'statusDescription',
          'statusId',
          'statusIsActive',
          'statusNotes',
          'statusStartDate',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HouseMembershipStatus' })

export type HouseMembershipStatus = Schema.Schema.Type<typeof HouseMembershipStatusSchema>

export const HouseMembershipSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    membershipEndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    membershipEndReason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    membershipEndReasonId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    membershipEndReasonNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    membershipFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
    membershipFromId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    membershipStartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    membershipStatus: Schema.optionalKey(HouseMembershipStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'house',
          'membershipEndDate',
          'membershipEndReason',
          'membershipEndReasonId',
          'membershipEndReasonNotes',
          'membershipFrom',
          'membershipFromId',
          'membershipStartDate',
          'membershipStatus',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HouseMembership' })

export type HouseMembership = Schema.Schema.Type<typeof HouseMembershipSchema>

export const GovernmentTypeSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  identifier: 'GovernmentType',
})

export type GovernmentType = Schema.Schema.Type<typeof GovernmentTypeSchema>

export const PartySchema = Schema.StructWithRest(
  Schema.Struct({
    abbreviation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backgroundColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
    foregroundColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
    governmentType: Schema.optionalKey(GovernmentTypeSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isIndependentParty: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isLordsMainParty: Schema.optionalKey(Schema.Boolean),
    isLordsSpiritualParty: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'abbreviation',
          'backgroundColour',
          'foregroundColour',
          'governmentType',
          'id',
          'isIndependentParty',
          'isLordsMainParty',
          'isLordsSpiritualParty',
          'name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Party' })

export type Party = Schema.Schema.Type<typeof PartySchema>

export const MemberSchema = Schema.StructWithRest(
  Schema.Struct({
    gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    latestHouseMembership: Schema.optionalKey(HouseMembershipSchema),
    latestParty: Schema.optionalKey(PartySchema),
    nameAddressAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameDisplayAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameFullTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameListAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumbnailUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'gender',
          'id',
          'latestHouseMembership',
          'latestParty',
          'nameAddressAs',
          'nameDisplayAs',
          'nameFullTitle',
          'nameListAs',
          'thumbnailUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Member' })

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MemberItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(MemberSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MemberItem' })

export type MemberItem = Schema.Schema.Type<typeof MemberItemSchema>

export const ConstituencyRepresentationSchema = Schema.StructWithRest(
  Schema.Struct({
    member: Schema.optionalKey(MemberItemSchema),
    representation: Schema.optionalKey(HouseMembershipSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['member', 'representation'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConstituencyRepresentation' })

export type ConstituencyRepresentation = Schema.Schema.Type<typeof ConstituencyRepresentationSchema>

export const ConstituencySchema = Schema.StructWithRest(
  Schema.Struct({
    currentRepresentation: Schema.optionalKey(ConstituencyRepresentationSchema),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['currentRepresentation', 'endDate', 'id', 'name', 'startDate'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Constituency' })

export type Constituency = Schema.Schema.Type<typeof ConstituencySchema>

export const ConstituencyItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(ConstituencySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConstituencyItem' })

export type ConstituencyItem = Schema.Schema.Type<typeof ConstituencyItemSchema>

export const ConstituencyMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ConstituencyItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ConstituencyMembersServiceSearchResult' })

export type ConstituencyMembersServiceSearchResult = Schema.Schema.Type<
  typeof ConstituencyMembersServiceSearchResultSchema
>

export const ConstituencyRepresentationListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(Schema.NullOr(Schema.Array(ConstituencyRepresentationSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConstituencyRepresentationListItem' })

export type ConstituencyRepresentationListItem = Schema.Schema.Type<
  typeof ConstituencyRepresentationListItemSchema
>

export const ContactInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isPreferred: Schema.optionalKey(Schema.Boolean),
    isWebAddress: Schema.optionalKey(Schema.Boolean),
    line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    line3: Schema.optionalKey(Schema.NullOr(Schema.String)),
    line4: Schema.optionalKey(Schema.NullOr(Schema.String)),
    line5: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    postcode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    typeDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'email',
          'fax',
          'isPreferred',
          'isWebAddress',
          'line1',
          'line2',
          'line3',
          'line4',
          'line5',
          'notes',
          'phone',
          'postcode',
          'type',
          'typeDescription',
          'typeId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ContactInformation' })

export type ContactInformation = Schema.Schema.Type<typeof ContactInformationSchema>

export const ContactInformationListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(Schema.NullOr(Schema.Array(ContactInformationSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ContactInformationListItem' })

export type ContactInformationListItem = Schema.Schema.Type<typeof ContactInformationListItemSchema>

export const DebateContributionSchema = Schema.StructWithRest(
  Schema.Struct({
    answerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    debateId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    debateTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    debateWebsiteId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    firstTimecode: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    house: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interventionCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pointsOfOrderCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    questionCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    section: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sittingDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    speechCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    statementsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    supplementaryQuestionCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalContributions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'answerCount',
          'debateId',
          'debateTitle',
          'debateWebsiteId',
          'firstTimecode',
          'house',
          'interventionCount',
          'pointsOfOrderCount',
          'questionCount',
          'section',
          'sittingDate',
          'speechCount',
          'statementsCount',
          'supplementaryQuestionCount',
          'totalContributions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DebateContribution' })

export type DebateContribution = Schema.Schema.Type<typeof DebateContributionSchema>

export const DebateContributionItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(DebateContributionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DebateContributionItem' })

export type DebateContributionItem = Schema.Schema.Type<typeof DebateContributionItemSchema>

export const DebateContributionMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(DebateContributionItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DebateContributionMembersServiceSearchResult' })

export type DebateContributionMembersServiceSearchResult = Schema.Schema.Type<
  typeof DebateContributionMembersServiceSearchResultSchema
>

export const EarlyDayMotionSchema = Schema.StructWithRest(
  Schema.Struct({
    dateTabled: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isAmendment: Schema.optionalKey(Schema.Boolean),
    isPrayer: Schema.optionalKey(Schema.Boolean),
    number: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sponsorsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dateTabled',
          'id',
          'isAmendment',
          'isPrayer',
          'number',
          'sponsorsCount',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EarlyDayMotion' })

export type EarlyDayMotion = Schema.Schema.Type<typeof EarlyDayMotionSchema>

export const EarlyDayMotionItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(EarlyDayMotionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EarlyDayMotionItem' })

export type EarlyDayMotionItem = Schema.Schema.Type<typeof EarlyDayMotionItemSchema>

export const EarlyDayMotionMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(EarlyDayMotionItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EarlyDayMotionMembersServiceSearchResult' })

export type EarlyDayMotionMembersServiceSearchResult = Schema.Schema.Type<
  typeof EarlyDayMotionMembersServiceSearchResultSchema
>

export const ElectionCandidateSchema = Schema.StructWithRest(
  Schema.Struct({
    memberId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    party: Schema.optionalKey(PartySchema),
    rankOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    resultChange: Schema.optionalKey(Schema.NullOr(Schema.String)),
    voteShare: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    votes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['memberId', 'name', 'party', 'rankOrder', 'resultChange', 'voteShare', 'votes'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ElectionCandidate' })

export type ElectionCandidate = Schema.Schema.Type<typeof ElectionCandidateSchema>

export const ElectionResultSchema = Schema.StructWithRest(
  Schema.Struct({
    candidates: Schema.optionalKey(Schema.NullOr(Schema.Array(ElectionCandidateSchema))),
    constituencyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    electionDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    electionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    electionTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    electorate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isGeneralElection: Schema.optionalKey(Schema.Boolean),
    isNotional: Schema.optionalKey(Schema.Boolean),
    majority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    result: Schema.optionalKey(Schema.NullOr(Schema.String)),
    turnout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    winningParty: Schema.optionalKey(PartySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'candidates',
          'constituencyName',
          'electionDate',
          'electionId',
          'electionTitle',
          'electorate',
          'isGeneralElection',
          'isNotional',
          'majority',
          'result',
          'turnout',
          'winningParty',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ElectionResult' })

export type ElectionResult = Schema.Schema.Type<typeof ElectionResultSchema>

export const ElectionResultItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(ElectionResultSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ElectionResultItem' })

export type ElectionResultItem = Schema.Schema.Type<typeof ElectionResultItemSchema>

export const ElectionResultListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(Schema.NullOr(Schema.Array(ElectionResultSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ElectionResultListItem' })

export type ElectionResultListItem = Schema.Schema.Type<typeof ElectionResultListItemSchema>

export const GenericReferenceDataSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GenericReferenceData' })

export type GenericReferenceData = Schema.Schema.Type<typeof GenericReferenceDataSchema>

export const GovernmentOppositionPostHolderSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    isPaid: Schema.optionalKey(Schema.Boolean),
    layingMinisterName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    member: Schema.optionalKey(MemberItemSchema),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endDate', 'isPaid', 'layingMinisterName', 'member', 'startDate'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GovernmentOppositionPostHolder' })

export type GovernmentOppositionPostHolder = Schema.Schema.Type<
  typeof GovernmentOppositionPostHolderSchema
>

export const PostTypeSchema = Schema.Literals([0, 1, 2]).annotate({ identifier: 'PostType' })

export type PostType = Schema.Schema.Type<typeof PostTypeSchema>

export const GovernmentOppositionPostSchema = Schema.StructWithRest(
  Schema.Struct({
    createdWhen: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    governmentDepartments: Schema.optionalKey(
      Schema.NullOr(Schema.Array(GovernmentDepartmentSchema)),
    ),
    hansardName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    postHolders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(GovernmentOppositionPostHolderSchema)),
    ),
    type: Schema.optionalKey(PostTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdWhen',
          'governmentDepartments',
          'hansardName',
          'id',
          'name',
          'order',
          'postHolders',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GovernmentOppositionPost' })

export type GovernmentOppositionPost = Schema.Schema.Type<typeof GovernmentOppositionPostSchema>

export const GovernmentOppositionPostItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(GovernmentOppositionPostSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GovernmentOppositionPostItem' })

export type GovernmentOppositionPostItem = Schema.Schema.Type<
  typeof GovernmentOppositionPostItemSchema
>

export const GroupedQuestionSchema = Schema.StructWithRest(
  Schema.Struct({
    dateTabled: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    questionUin: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['dateTabled', 'questionUin'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GroupedQuestion' })

export type GroupedQuestion = Schema.Schema.Type<typeof GroupedQuestionSchema>

export const LocationTypeSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  identifier: 'LocationType',
})

export type LocationType = Schema.Schema.Type<typeof LocationTypeSchema>

export const LocationContextSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(LocationTypeSchema),
    typeName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'type', 'typeName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LocationContext' })

export type LocationContext = Schema.Schema.Type<typeof LocationContextSchema>

export const PartySeatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    female: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    male: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    nonBinary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    party: Schema.optionalKey(PartySchema),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['female', 'male', 'nonBinary', 'party', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PartySeatCount' })

export type PartySeatCount = Schema.Schema.Type<typeof PartySeatCountSchema>

export const LocationSchema = Schema.StructWithRest(
  Schema.Struct({
    childContexts: Schema.optionalKey(Schema.NullOr(Schema.Array(LocationContextSchema))),
    context: Schema.optionalKey(LocationContextSchema),
    parentContext: Schema.optionalKey(LocationContextSchema),
    stateOfTheParties: Schema.optionalKey(Schema.NullOr(Schema.Array(PartySeatCountSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['childContexts', 'context', 'parentContext', 'stateOfTheParties'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const LocationItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(LocationSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LocationItem' })

export type LocationItem = Schema.Schema.Type<typeof LocationItemSchema>

export const LordsByTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    bishop: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hereditary: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    life: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    party: Schema.optionalKey(PartySchema),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['bishop', 'hereditary', 'life', 'party', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LordsByType' })

export type LordsByType = Schema.Schema.Type<typeof LordsByTypeSchema>

export const LordsByTypeItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(LordsByTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LordsByTypeItem' })

export type LordsByTypeItem = Schema.Schema.Type<typeof LordsByTypeItemSchema>

export const LordsByTypeMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(LordsByTypeItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LordsByTypeMembersServiceSearchResult' })

export type LordsByTypeMembersServiceSearchResult = Schema.Schema.Type<
  typeof LordsByTypeMembersServiceSearchResultSchema
>

export const MemberBiographySchema = Schema.StructWithRest(
  Schema.Struct({
    committeeMemberships: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyItemSchema))),
    electionsContested: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyItemSchema))),
    governmentPosts: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyItemSchema))),
    houseMemberships: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyItemSchema))),
    oppositionPosts: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyItemSchema))),
    otherPosts: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyItemSchema))),
    partyAffiliations: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyItemSchema))),
    representations: Schema.optionalKey(Schema.NullOr(Schema.Array(BiographyItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'committeeMemberships',
          'electionsContested',
          'governmentPosts',
          'houseMemberships',
          'oppositionPosts',
          'otherPosts',
          'partyAffiliations',
          'representations',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MemberBiography' })

export type MemberBiography = Schema.Schema.Type<typeof MemberBiographySchema>

export const MemberBiographyItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(MemberBiographySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MemberBiographyItem' })

export type MemberBiographyItem = Schema.Schema.Type<typeof MemberBiographyItemSchema>

export const MemberFocusSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.NullOr(Schema.String)),
    focus: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['category', 'focus'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MemberFocus' })

export type MemberFocus = Schema.Schema.Type<typeof MemberFocusSchema>

export const MemberFocusListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberFocusSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MemberFocusListItem' })

export type MemberFocusListItem = Schema.Schema.Type<typeof MemberFocusListItemSchema>

export const MemberNameSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    nameAddressAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameDisplayAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameFullTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameListAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'endDate',
          'nameAddressAs',
          'nameDisplayAs',
          'nameFullTitle',
          'nameListAs',
          'startDate',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MemberName' })

export type MemberName = Schema.Schema.Type<typeof MemberNameSchema>

export const MemberPartySchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    party: Schema.optionalKey(PartySchema),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['endDate', 'party', 'startDate'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MemberParty' })

export type MemberParty = Schema.Schema.Type<typeof MemberPartySchema>

export const MemberHistorySchema = Schema.StructWithRest(
  Schema.Struct({
    houseMembershipHistory: Schema.optionalKey(Schema.NullOr(Schema.Array(HouseMembershipSchema))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    nameHistory: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberNameSchema))),
    partyHistory: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberPartySchema))),
    thumbnailUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['houseMembershipHistory', 'id', 'nameHistory', 'partyHistory', 'thumbnailUrl'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'MemberHistory' })

export type MemberHistory = Schema.Schema.Type<typeof MemberHistorySchema>

export const MemberHistoryItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(MemberHistorySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MemberHistoryItem' })

export type MemberHistoryItem = Schema.Schema.Type<typeof MemberHistoryItemSchema>

export const MemberMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MemberMembersServiceSearchResult' })

export type MemberMembersServiceSearchResult = Schema.Schema.Type<
  typeof MemberMembersServiceSearchResultSchema
>

type RegisteredInterestType = {
  childInterests?: readonly RegisteredInterestType[] | null
  createdWhen?: string | null
  deletedWhen?: string | null
  id?: number
  interest?: string | null
  isCorrection?: boolean
  lastAmendedWhen?: string | null
}

export const RegisteredInterestSchema: Schema.Codec<RegisteredInterestType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      childInterests: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => RegisteredInterestSchema))),
      ),
      createdWhen: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      deletedWhen: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      interest: Schema.optionalKey(Schema.NullOr(Schema.String)),
      isCorrection: Schema.optionalKey(Schema.Boolean),
      lastAmendedWhen: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'childInterests',
            'createdWhen',
            'deletedWhen',
            'id',
            'interest',
            'isCorrection',
            'lastAmendedWhen',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'RegisteredInterest' })

export type RegisteredInterest = Schema.Schema.Type<typeof RegisteredInterestSchema>

export const RegisteredInterestCategorySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    interests: Schema.optionalKey(Schema.NullOr(Schema.Array(RegisteredInterestSchema))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'interests', 'name', 'sortOrder'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RegisteredInterestCategory' })

export type RegisteredInterestCategory = Schema.Schema.Type<typeof RegisteredInterestCategorySchema>

export const MembersInterestsSchema = Schema.StructWithRest(
  Schema.Struct({
    interestCategories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RegisteredInterestCategorySchema)),
    ),
    member: Schema.optionalKey(MemberSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['interestCategories', 'member'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MembersInterests' })

export type MembersInterests = Schema.Schema.Type<typeof MembersInterestsSchema>

export const MembersInterestsItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(MembersInterestsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MembersInterestsItem' })

export type MembersInterestsItem = Schema.Schema.Type<typeof MembersInterestsItemSchema>

export const MembersInterestsMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(MembersInterestsItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MembersInterestsMembersServiceSearchResult' })

export type MembersInterestsMembersServiceSearchResult = Schema.Schema.Type<
  typeof MembersInterestsMembersServiceSearchResultSchema
>

export const StaffSchema = Schema.StructWithRest(
  Schema.Struct({
    details: Schema.optionalKey(Schema.NullOr(Schema.String)),
    forename: Schema.optionalKey(Schema.NullOr(Schema.String)),
    surname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['details', 'forename', 'surname', 'title'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Staff' })

export type Staff = Schema.Schema.Type<typeof StaffSchema>

export const MembersStaffSchema = Schema.StructWithRest(
  Schema.Struct({
    member: Schema.optionalKey(MemberSchema),
    staff: Schema.optionalKey(Schema.NullOr(Schema.Array(StaffSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['member', 'staff'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MembersStaff' })

export type MembersStaff = Schema.Schema.Type<typeof MembersStaffSchema>

export const MembersStaffItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(MembersStaffSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MembersStaffItem' })

export type MembersStaffItem = Schema.Schema.Type<typeof MembersStaffItemSchema>

export const MembersStaffMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(MembersStaffItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MembersStaffMembersServiceSearchResult' })

export type MembersStaffMembersServiceSearchResult = Schema.Schema.Type<
  typeof MembersStaffMembersServiceSearchResultSchema
>

export const PartyItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(PartySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PartyItem' })

export type PartyItem = Schema.Schema.Type<typeof PartyItemSchema>

export const PartyMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(PartyItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PartyMembersServiceSearchResult' })

export type PartyMembersServiceSearchResult = Schema.Schema.Type<
  typeof PartyMembersServiceSearchResultSchema
>

export const PartySeatCountItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(PartySeatCountSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PartySeatCountItem' })

export type PartySeatCountItem = Schema.Schema.Type<typeof PartySeatCountItemSchema>

export const PartySeatCountMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(PartySeatCountItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PartySeatCountMembersServiceSearchResult' })

export type PartySeatCountMembersServiceSearchResult = Schema.Schema.Type<
  typeof PartySeatCountMembersServiceSearchResultSchema
>

export const PortraitCropEnumSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  identifier: 'PortraitCropEnum',
})

export type PortraitCropEnum = Schema.Schema.Type<typeof PortraitCropEnumSchema>

export const RegisteredInterestCategoryListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(Schema.NullOr(Schema.Array(RegisteredInterestCategorySchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RegisteredInterestCategoryListItem' })

export type RegisteredInterestCategoryListItem = Schema.Schema.Type<
  typeof RegisteredInterestCategoryListItemSchema
>

export const StaffListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(Schema.NullOr(Schema.Array(StaffSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'StaffListItem' })

export type StaffListItem = Schema.Schema.Type<typeof StaffListItemSchema>

export const StringItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'StringItem' })

export type StringItem = Schema.Schema.Type<typeof StringItemSchema>

export const VoteSchema = Schema.StructWithRest(
  Schema.Struct({
    actedAsTeller: Schema.optionalKey(Schema.Boolean),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    divisionNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    inAffirmativeLobby: Schema.optionalKey(Schema.Boolean),
    numberAgainst: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberInFavour: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'actedAsTeller',
          'date',
          'divisionNumber',
          'house',
          'id',
          'inAffirmativeLobby',
          'numberAgainst',
          'numberInFavour',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Vote' })

export type Vote = Schema.Schema.Type<typeof VoteSchema>

export const VoteItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(VoteSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VoteItem' })

export type VoteItem = Schema.Schema.Type<typeof VoteItemSchema>

export const VoteMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(VoteItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'VoteMembersServiceSearchResult' })

export type VoteMembersServiceSearchResult = Schema.Schema.Type<
  typeof VoteMembersServiceSearchResultSchema
>

export const WrittenQuestionSchema = Schema.StructWithRest(
  Schema.Struct({
    answerIsCorrection: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    answerIsHolding: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    answerText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    answeringBody: Schema.optionalKey(AnsweringBodySchema),
    answeringBodyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    answeringMember: Schema.optionalKey(MemberSchema),
    answeringMemberId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    askingMemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    attachmentCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    correctingMember: Schema.optionalKey(MemberSchema),
    correctingMemberId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    dateAnswered: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    dateForAnswer: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateTabled: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    groupedQuestions: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    groupedQuestionsDates: Schema.optionalKey(Schema.NullOr(Schema.Array(GroupedQuestionSchema))),
    heading: Schema.optionalKey(Schema.NullOr(Schema.String)),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isNamedDay: Schema.optionalKey(Schema.Boolean),
    isWithdrawn: Schema.optionalKey(Schema.Boolean),
    memberHasInterest: Schema.optionalKey(Schema.Boolean),
    questionText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uin: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'answerIsCorrection',
          'answerIsHolding',
          'answerText',
          'answeringBody',
          'answeringBodyId',
          'answeringMember',
          'answeringMemberId',
          'askingMemberId',
          'attachmentCount',
          'correctingMember',
          'correctingMemberId',
          'dateAnswered',
          'dateForAnswer',
          'dateTabled',
          'groupedQuestions',
          'groupedQuestionsDates',
          'heading',
          'house',
          'id',
          'isNamedDay',
          'isWithdrawn',
          'memberHasInterest',
          'questionText',
          'uin',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'WrittenQuestion' })

export type WrittenQuestion = Schema.Schema.Type<typeof WrittenQuestionSchema>

export const WrittenQuestionItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(WrittenQuestionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'WrittenQuestionItem' })

export type WrittenQuestionItem = Schema.Schema.Type<typeof WrittenQuestionItemSchema>

export const WrittenQuestionMembersServiceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(WrittenQuestionItemSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    resultContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'links', 'resultContext', 'skip', 'take', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'WrittenQuestionMembersServiceSearchResult' })

export type WrittenQuestionMembersServiceSearchResult = Schema.Schema.Type<
  typeof WrittenQuestionMembersServiceSearchResultSchema
>
