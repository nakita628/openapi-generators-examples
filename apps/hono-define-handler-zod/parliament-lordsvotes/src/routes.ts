import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ComparatorsSchema = z.enum([
  'LessThan',
  'LessThanOrEqualTo',
  'EqualTo',
  'GreaterThanOrEqualTo',
  'GreaterThan',
])

export type Comparators = z.infer<typeof ComparatorsSchema>

export const PartyVoteResultViewModelSchema = z.strictObject({
  partyName: z.string().nullable().exactOptional(),
  voteCount: z.int32().exactOptional(),
})

export type PartyVoteResultViewModel = z.infer<typeof PartyVoteResultViewModelSchema>

export const DivisionGroupByPartyViewModelSchema = z.strictObject({
  content: z.array(PartyVoteResultViewModelSchema).nullable().exactOptional(),
  contentCount: z.int32().meta({ readOnly: true }).exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  divisionId: z.int32().exactOptional(),
  notContent: z.array(PartyVoteResultViewModelSchema).nullable().exactOptional(),
  notContentCount: z.int32().meta({ readOnly: true }).exactOptional(),
  number: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type DivisionGroupByPartyViewModel = z.infer<typeof DivisionGroupByPartyViewModelSchema>

export const MemberViewModelSchema = z.strictObject({
  listAs: z.string().nullable().exactOptional(),
  memberFrom: z.string().nullable().exactOptional(),
  memberId: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  party: z.string().nullable().exactOptional(),
  partyAbbreviation: z.string().nullable().exactOptional(),
  partyColour: z.string().nullable().exactOptional(),
  partyIsMainParty: z.boolean().exactOptional(),
})

export type MemberViewModel = z.infer<typeof MemberViewModelSchema>

export const DivisionViewModelSchema = z.strictObject({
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

export type DivisionViewModel = z.infer<typeof DivisionViewModelSchema>

export const MemberVotingRecordViewModelSchema = z.strictObject({
  memberId: z.int32().exactOptional(),
  memberWasContent: z.boolean().exactOptional(),
  memberWasTeller: z.boolean().exactOptional(),
  publishedDivision: DivisionViewModelSchema.exactOptional(),
})

export type MemberVotingRecordViewModel = z.infer<typeof MemberVotingRecordViewModelSchema>

export const getDataDivisionsGroupedbypartyHandler = defineHandler({
  query: z.object({
    SearchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Divisions containing search term within title or number' })
      .exactOptional(),
    MemberId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Divisions returning Member with Member ID voting records' }),
      )
      .exactOptional(),
    IncludeWhenMemberWasTeller: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Divisions where member was a teller as well as if they actually voted',
          }),
      )
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
      })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
      })
      .exactOptional(),
    DivisionNumber: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          }),
      )
      .exactOptional(),
    'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
    'TotalVotesCast.ValueToCompare': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'value to compare to with the operator provided' })
      .exactOptional(),
    'Majority.Comparator': ComparatorsSchema.exactOptional(),
    'Majority.ValueToCompare': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'value to compare to with the operator provided' })
      .exactOptional(),
  }),
  response: DivisionGroupByPartyViewModelSchema,
})

export const getDataDivisionsMembervotingHandler = defineHandler({
  query: z.object({
    MemberId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(2147483647),
      )
      .meta({ description: 'Id number of a Member whose voting records are to be returned' }),
    SearchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Divisions containing search term within title or number' })
      .exactOptional(),
    IncludeWhenMemberWasTeller: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Divisions where member was a teller as well as if they actually voted',
          }),
      )
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
      })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
      })
      .exactOptional(),
    DivisionNumber: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          }),
      )
      .exactOptional(),
    'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
    'TotalVotesCast.ValueToCompare': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'value to compare to with the operator provided' })
      .exactOptional(),
    'Majority.Comparator': ComparatorsSchema.exactOptional(),
    'Majority.ValueToCompare': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'value to compare to with the operator provided' })
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .meta({
        description: 'The number of records to skip. Must be a positive integer. Default is 0',
      })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .meta({
        description: 'The number of records to return per page. Must be more than 0. Default is 25',
      })
      .exactOptional(),
  }),
  response: MemberVotingRecordViewModelSchema,
})

export const getDataDivisionsSearchHandler = defineHandler({
  query: z.object({
    SearchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Divisions containing search term within title or number' })
      .exactOptional(),
    MemberId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Divisions returning Member with Member ID voting records' }),
      )
      .exactOptional(),
    IncludeWhenMemberWasTeller: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Divisions where member was a teller as well as if they actually voted',
          }),
      )
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
      })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
      })
      .exactOptional(),
    DivisionNumber: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          }),
      )
      .exactOptional(),
    'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
    'TotalVotesCast.ValueToCompare': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'value to compare to with the operator provided' })
      .exactOptional(),
    'Majority.Comparator': ComparatorsSchema.exactOptional(),
    'Majority.ValueToCompare': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'value to compare to with the operator provided' })
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .meta({
        description: 'The number of records to skip. Must be a positive integer. Default is 0',
      })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .meta({
        description: 'The number of records to return per page. Must be more than 0. Default is 25',
      })
      .exactOptional(),
  }),
  response: z.array(DivisionViewModelSchema),
})

export const getDataDivisionsSearchTotalResultsHandler = defineHandler({
  query: z.object({
    SearchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Divisions containing search term within title or number' })
      .exactOptional(),
    MemberId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Divisions returning Member with Member ID voting records' }),
      )
      .exactOptional(),
    IncludeWhenMemberWasTeller: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Divisions where member was a teller as well as if they actually voted',
          }),
      )
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
      })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
      })
      .exactOptional(),
    DivisionNumber: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          }),
      )
      .exactOptional(),
    'TotalVotesCast.Comparator': ComparatorsSchema.exactOptional(),
    'TotalVotesCast.ValueToCompare': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'value to compare to with the operator provided' })
      .exactOptional(),
    'Majority.Comparator': ComparatorsSchema.exactOptional(),
    'Majority.ValueToCompare': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'value to compare to with the operator provided' })
      .exactOptional(),
  }),
  response: z.int32(),
})

export const getDataDivisionsDivisionIdHandler = defineHandler({
  param: z.object({
    divisionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Division with ID specified' }),
  }),
  response: DivisionViewModelSchema,
})
