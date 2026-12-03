import { Type, type Static } from 'typebox'

export const ComparatorsSchema = Type.Union(
  [
    Type.Literal('LessThan'),
    Type.Literal('LessThanOrEqualTo'),
    Type.Literal('EqualTo'),
    Type.Literal('GreaterThanOrEqualTo'),
    Type.Literal('GreaterThan'),
  ],
  { ref: 'Comparators' },
)

export type Comparators = Static<typeof ComparatorsSchema>

export const PartyVoteResultViewModelSchema = Type.Object(
  {
    partyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    voteCount: Type.Optional(Type.Integer()),
  },
  { ref: 'PartyVoteResultViewModel', additionalProperties: false },
)

export type PartyVoteResultViewModel = Static<typeof PartyVoteResultViewModelSchema>

export const DivisionGroupByPartyViewModelSchema = Type.Object(
  {
    content: Type.Optional(Type.Union([Type.Array(PartyVoteResultViewModelSchema), Type.Null()])),
    contentCount: Type.Optional(Type.Integer({ readOnly: true })),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    divisionId: Type.Optional(Type.Integer()),
    notContent: Type.Optional(
      Type.Union([Type.Array(PartyVoteResultViewModelSchema), Type.Null()]),
    ),
    notContentCount: Type.Optional(Type.Integer({ readOnly: true })),
    number: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DivisionGroupByPartyViewModel', additionalProperties: false },
)

export type DivisionGroupByPartyViewModel = Static<typeof DivisionGroupByPartyViewModelSchema>

export const MemberViewModelSchema = Type.Object(
  {
    listAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberFrom: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberId: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    party: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partyAbbreviation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partyColour: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partyIsMainParty: Type.Optional(Type.Boolean()),
  },
  { ref: 'MemberViewModel', additionalProperties: false },
)

export type MemberViewModel = Static<typeof MemberViewModelSchema>

export const DivisionViewModelSchema = Type.Object(
  {
    amendmentMotionNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authoritativeContentCount: Type.Optional(
      Type.Integer({
        description:
          'Authoritative content count is the official count. This is the teller content count when tellers are present, but member content count when there are no tellers.',
      }),
    ),
    authoritativeNotContentCount: Type.Optional(
      Type.Integer({
        description:
          'Authoritative not content count is the official count. This is the teller not content count when tellers are present, but member not content count when there are no tellers.',
      }),
    ),
    contentTellers: Type.Optional(Type.Union([Type.Array(MemberViewModelSchema), Type.Null()])),
    contents: Type.Optional(Type.Union([Type.Array(MemberViewModelSchema), Type.Null()])),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    divisionHadTellers: Type.Optional(
      Type.Boolean({ description: 'Whether the division had tellers or not' }),
    ),
    divisionId: Type.Optional(Type.Integer()),
    divisionWasExclusivelyRemote: Type.Optional(Type.Boolean()),
    isGovernmentContent: Type.Optional(Type.Boolean()),
    isGovernmentWin: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    isHouse: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    isWhipped: Type.Optional(Type.Boolean()),
    memberContentCount: Type.Optional(
      Type.Integer({
        description: 'Member content count is the total tally of all members that voted content',
      }),
    ),
    memberNotContentCount: Type.Optional(
      Type.Integer({
        description:
          'Member not content count is the total tally of all members that voted not content',
      }),
    ),
    notContentTellers: Type.Optional(Type.Union([Type.Array(MemberViewModelSchema), Type.Null()])),
    notContents: Type.Optional(Type.Union([Type.Array(MemberViewModelSchema), Type.Null()])),
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Integer()),
    remoteVotingEnd: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    remoteVotingStart: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    sponsoringMemberId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tellerContentCount: Type.Optional(
      Type.Integer({ description: 'Content count is count recorded by the tellers' }),
    ),
    tellerNotContentCount: Type.Optional(
      Type.Integer({ description: 'Not Content count recorded by the tellers' }),
    ),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DivisionViewModel', additionalProperties: false },
)

export type DivisionViewModel = Static<typeof DivisionViewModelSchema>

export const MemberVotingRecordViewModelSchema = Type.Object(
  {
    memberId: Type.Optional(Type.Integer()),
    memberWasContent: Type.Optional(Type.Boolean()),
    memberWasTeller: Type.Optional(Type.Boolean()),
    publishedDivision: Type.Optional(DivisionViewModelSchema),
  },
  { ref: 'MemberVotingRecordViewModel', additionalProperties: false },
)

export type MemberVotingRecordViewModel = Static<typeof MemberVotingRecordViewModelSchema>
