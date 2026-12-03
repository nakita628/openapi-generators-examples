import { t } from 'elysia'

export const ComparatorsSchema = t.UnionEnum(
  ['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'],
  { default: undefined },
)

export const PartyVoteResultViewModelSchema = t.Object(
  {
    partyName: t.Optional(t.Union([t.String(), t.Null()])),
    voteCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DivisionGroupByPartyViewModelSchema = t.Object(
  {
    content: t.Optional(t.Union([t.Array(PartyVoteResultViewModelSchema), t.Null()])),
    contentCount: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    date: t.Optional(t.Date()),
    divisionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    notContent: t.Optional(t.Union([t.Array(PartyVoteResultViewModelSchema), t.Null()])),
    notContentCount: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberViewModelSchema = t.Object(
  {
    listAs: t.Optional(t.Union([t.String(), t.Null()])),
    memberFrom: t.Optional(t.Union([t.String(), t.Null()])),
    memberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    party: t.Optional(t.Union([t.String(), t.Null()])),
    partyAbbreviation: t.Optional(t.Union([t.String(), t.Null()])),
    partyColour: t.Optional(t.Union([t.String(), t.Null()])),
    partyIsMainParty: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const DivisionViewModelSchema = t.Object(
  {
    amendmentMotionNotes: t.Optional(t.Union([t.String(), t.Null()])),
    authoritativeContentCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Authoritative content count is the official count. This is the teller content count when tellers are present, but member content count when there are no tellers.',
      }),
    ),
    authoritativeNotContentCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Authoritative not content count is the official count. This is the teller not content count when tellers are present, but member not content count when there are no tellers.',
      }),
    ),
    contentTellers: t.Optional(t.Union([t.Array(MemberViewModelSchema), t.Null()])),
    contents: t.Optional(t.Union([t.Array(MemberViewModelSchema), t.Null()])),
    date: t.Optional(t.Date()),
    divisionHadTellers: t.Optional(
      t.Boolean({ description: 'Whether the division had tellers or not' }),
    ),
    divisionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    divisionWasExclusivelyRemote: t.Optional(t.Boolean()),
    isGovernmentContent: t.Optional(t.Boolean()),
    isGovernmentWin: t.Optional(t.Union([t.Boolean(), t.Null()])),
    isHouse: t.Optional(t.Union([t.Boolean(), t.Null()])),
    isWhipped: t.Optional(t.Boolean()),
    memberContentCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Member content count is the total tally of all members that voted content',
      }),
    ),
    memberNotContentCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Member not content count is the total tally of all members that voted not content',
      }),
    ),
    notContentTellers: t.Optional(t.Union([t.Array(MemberViewModelSchema), t.Null()])),
    notContents: t.Optional(t.Union([t.Array(MemberViewModelSchema), t.Null()])),
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    remoteVotingEnd: t.Optional(t.Union([t.Date(), t.Null()])),
    remoteVotingStart: t.Optional(t.Union([t.Date(), t.Null()])),
    sponsoringMemberId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    tellerContentCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Content count is count recorded by the tellers',
      }),
    ),
    tellerNotContentCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Not Content count recorded by the tellers',
      }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberVotingRecordViewModelSchema = t.Object(
  {
    memberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    memberWasContent: t.Optional(t.Boolean()),
    memberWasTeller: t.Optional(t.Boolean()),
    publishedDivision: t.Optional(DivisionViewModelSchema),
  },
  { additionalProperties: false },
)
