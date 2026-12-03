import * as z from 'zod'

export const ComparatorsSchema = z
  .enum(['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan'])
  .meta({ ref: 'Comparators' })

export type Comparators = z.infer<typeof ComparatorsSchema>

export const PartyVoteResultViewModelSchema = z
  .strictObject({
    partyName: z.string().nullable().exactOptional(),
    voteCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'PartyVoteResultViewModel' })

export type PartyVoteResultViewModel = z.infer<typeof PartyVoteResultViewModelSchema>

export const DivisionGroupByPartyViewModelSchema = z
  .strictObject({
    content: z.array(PartyVoteResultViewModelSchema).nullable().exactOptional(),
    contentCount: z.int32().meta({ readOnly: true }).exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    divisionId: z.int32().exactOptional(),
    notContent: z.array(PartyVoteResultViewModelSchema).nullable().exactOptional(),
    notContentCount: z.int32().meta({ readOnly: true }).exactOptional(),
    number: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DivisionGroupByPartyViewModel' })

export type DivisionGroupByPartyViewModel = z.infer<typeof DivisionGroupByPartyViewModelSchema>

export const MemberViewModelSchema = z
  .strictObject({
    listAs: z.string().nullable().exactOptional(),
    memberFrom: z.string().nullable().exactOptional(),
    memberId: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    party: z.string().nullable().exactOptional(),
    partyAbbreviation: z.string().nullable().exactOptional(),
    partyColour: z.string().nullable().exactOptional(),
    partyIsMainParty: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MemberViewModel' })

export type MemberViewModel = z.infer<typeof MemberViewModelSchema>

export const DivisionViewModelSchema = z
  .strictObject({
    amendmentMotionNotes: z.string().nullable().exactOptional(),
    authoritativeContentCount: z
      .int32()
      .meta({
        description:
          'Authoritative content count is the official count. This is the teller content count when tellers are present, but member content count when there are no tellers.',
      })
      .exactOptional(),
    authoritativeNotContentCount: z
      .int32()
      .meta({
        description:
          'Authoritative not content count is the official count. This is the teller not content count when tellers are present, but member not content count when there are no tellers.',
      })
      .exactOptional(),
    contentTellers: z.array(MemberViewModelSchema).nullable().exactOptional(),
    contents: z.array(MemberViewModelSchema).nullable().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    divisionHadTellers: z
      .boolean()
      .meta({ description: 'Whether the division had tellers or not' })
      .exactOptional(),
    divisionId: z.int32().exactOptional(),
    divisionWasExclusivelyRemote: z.boolean().exactOptional(),
    isGovernmentContent: z.boolean().exactOptional(),
    isGovernmentWin: z.boolean().nullable().exactOptional(),
    isHouse: z.boolean().nullable().exactOptional(),
    isWhipped: z.boolean().exactOptional(),
    memberContentCount: z
      .int32()
      .meta({
        description: 'Member content count is the total tally of all members that voted content',
      })
      .exactOptional(),
    memberNotContentCount: z
      .int32()
      .meta({
        description:
          'Member not content count is the total tally of all members that voted not content',
      })
      .exactOptional(),
    notContentTellers: z.array(MemberViewModelSchema).nullable().exactOptional(),
    notContents: z.array(MemberViewModelSchema).nullable().exactOptional(),
    notes: z.string().nullable().exactOptional(),
    number: z.int32().exactOptional(),
    remoteVotingEnd: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    remoteVotingStart: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    sponsoringMemberId: z.int32().nullable().exactOptional(),
    tellerContentCount: z
      .int32()
      .meta({ description: 'Content count is count recorded by the tellers' })
      .exactOptional(),
    tellerNotContentCount: z
      .int32()
      .meta({ description: 'Not Content count recorded by the tellers' })
      .exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DivisionViewModel' })

export type DivisionViewModel = z.infer<typeof DivisionViewModelSchema>

export const MemberVotingRecordViewModelSchema = z
  .strictObject({
    memberId: z.int32().exactOptional(),
    memberWasContent: z.boolean().exactOptional(),
    memberWasTeller: z.boolean().exactOptional(),
    publishedDivision: DivisionViewModelSchema.exactOptional(),
  })
  .meta({ ref: 'MemberVotingRecordViewModel' })

export type MemberVotingRecordViewModel = z.infer<typeof MemberVotingRecordViewModelSchema>
