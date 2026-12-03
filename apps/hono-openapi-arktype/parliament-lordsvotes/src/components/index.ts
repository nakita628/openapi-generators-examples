import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ComparatorsSchema = type(
  "'LessThan' | 'LessThanOrEqualTo' | 'EqualTo' | 'GreaterThanOrEqualTo' | 'GreaterThan'",
).configure({ ref: 'Comparators' })

export type Comparators = typeof ComparatorsSchema.infer

export const PartyVoteResultViewModelSchema = type({
  'partyName?': 'string | null',
  'voteCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'PartyVoteResultViewModel' })

export type PartyVoteResultViewModel = typeof PartyVoteResultViewModelSchema.infer

export const DivisionGroupByPartyViewModelSchema = type({
  'content?': type(type(PartyVoteResultViewModelSchema).array()).or('null'),
  'contentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'divisionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'notContent?': type(type(PartyVoteResultViewModelSchema).array()).or('null'),
  'notContentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DivisionGroupByPartyViewModel' })

export type DivisionGroupByPartyViewModel = typeof DivisionGroupByPartyViewModelSchema.infer

export const MemberViewModelSchema = type({
  'listAs?': 'string | null',
  'memberFrom?': 'string | null',
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'party?': 'string | null',
  'partyAbbreviation?': 'string | null',
  'partyColour?': 'string | null',
  'partyIsMainParty?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MemberViewModel' })

export type MemberViewModel = typeof MemberViewModelSchema.infer

export const DivisionViewModelSchema = type({
  'amendmentMotionNotes?': 'string | null',
  'authoritativeContentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Authoritative content count is the official count. This is the teller content count when tellers are present, but member content count when there are no tellers.',
  ),
  'authoritativeNotContentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Authoritative not content count is the official count. This is the teller not content count when tellers are present, but member not content count when there are no tellers.',
  ),
  'contentTellers?': type(type(MemberViewModelSchema).array()).or('null'),
  'contents?': type(type(MemberViewModelSchema).array()).or('null'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'divisionHadTellers?': type('boolean').describe('Whether the division had tellers or not'),
  'divisionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'divisionWasExclusivelyRemote?': 'boolean',
  'isGovernmentContent?': 'boolean',
  'isGovernmentWin?': 'boolean | null',
  'isHouse?': 'boolean | null',
  'isWhipped?': 'boolean',
  'memberContentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Member content count is the total tally of all members that voted content'),
  'memberNotContentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Member not content count is the total tally of all members that voted not content'),
  'notContentTellers?': type(type(MemberViewModelSchema).array()).or('null'),
  'notContents?': type(type(MemberViewModelSchema).array()).or('null'),
  'notes?': 'string | null',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'remoteVotingEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'remoteVotingStart?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'sponsoringMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'tellerContentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Content count is count recorded by the tellers'),
  'tellerNotContentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Not Content count recorded by the tellers'),
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DivisionViewModel' })

export type DivisionViewModel = typeof DivisionViewModelSchema.infer

export const MemberVotingRecordViewModelSchema = type({
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'memberWasContent?': 'boolean',
  'memberWasTeller?': 'boolean',
  'publishedDivision?': DivisionViewModelSchema,
  '+': 'reject',
}).configure({ ref: 'MemberVotingRecordViewModel' })

export type MemberVotingRecordViewModel = typeof MemberVotingRecordViewModelSchema.infer
