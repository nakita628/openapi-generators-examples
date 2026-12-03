import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComparatorsSchema,
  DivisionGroupByPartyViewModelSchema,
  DivisionViewModelSchema,
  MemberVotingRecordViewModelSchema,
} from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataDivisionsGroupedbyparty: t.procedure
    .input(
      type({
        'SearchTerm?': type('string | null').describe(
          'Divisions containing search term within title or number',
        ),
        'MemberId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Divisions returning Member with Member ID voting records'),
        'IncludeWhenMemberWasTeller?': type('boolean | null').describe(
          'Divisions where member was a teller as well as if they actually voted',
        ),
        'StartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          ),
        'EndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          ),
        'DivisionNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        ),
        'TotalVotesCast.Comparator?': ComparatorsSchema,
        'TotalVotesCast.ValueToCompare?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('value to compare to with the operator provided'),
        'Majority.Comparator?': ComparatorsSchema,
        'Majority.ValueToCompare?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('value to compare to with the operator provided'),
      }),
    )
    .output(DivisionGroupByPartyViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsMembervoting: t.procedure
    .input(
      type({
        MemberId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('Id number of a Member whose voting records are to be returned'),
        'SearchTerm?': type('string | null').describe(
          'Divisions containing search term within title or number',
        ),
        'IncludeWhenMemberWasTeller?': type('boolean | null').describe(
          'Divisions where member was a teller as well as if they actually voted',
        ),
        'StartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          ),
        'EndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          ),
        'DivisionNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        ),
        'TotalVotesCast.Comparator?': ComparatorsSchema,
        'TotalVotesCast.ValueToCompare?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('value to compare to with the operator provided'),
        'Majority.Comparator?': ComparatorsSchema,
        'Majority.ValueToCompare?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('value to compare to with the operator provided'),
        'skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of records to skip. Must be a positive integer. Default is 0',
        ),
        'take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of records to return per page. Must be more than 0. Default is 25',
        ),
      }),
    )
    .output(MemberVotingRecordViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsSearch: t.procedure
    .input(
      type({
        'SearchTerm?': type('string | null').describe(
          'Divisions containing search term within title or number',
        ),
        'MemberId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Divisions returning Member with Member ID voting records'),
        'IncludeWhenMemberWasTeller?': type('boolean | null').describe(
          'Divisions where member was a teller as well as if they actually voted',
        ),
        'StartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          ),
        'EndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          ),
        'DivisionNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        ),
        'TotalVotesCast.Comparator?': ComparatorsSchema,
        'TotalVotesCast.ValueToCompare?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('value to compare to with the operator provided'),
        'Majority.Comparator?': ComparatorsSchema,
        'Majority.ValueToCompare?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('value to compare to with the operator provided'),
        'skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of records to skip. Must be a positive integer. Default is 0',
        ),
        'take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of records to return per page. Must be more than 0. Default is 25',
        ),
      }),
    )
    .output(type(DivisionViewModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsSearchTotalResults: t.procedure
    .input(
      type({
        'SearchTerm?': type('string | null').describe(
          'Divisions containing search term within title or number',
        ),
        'MemberId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Divisions returning Member with Member ID voting records'),
        'IncludeWhenMemberWasTeller?': type('boolean | null').describe(
          'Divisions where member was a teller as well as if they actually voted',
        ),
        'StartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
          ),
        'EndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
          ),
        'DivisionNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        ),
        'TotalVotesCast.Comparator?': ComparatorsSchema,
        'TotalVotesCast.ValueToCompare?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('value to compare to with the operator provided'),
        'Majority.Comparator?': ComparatorsSchema,
        'Majority.ValueToCompare?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('value to compare to with the operator provided'),
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsDivisionId: t.procedure
    .input(
      type({
        divisionId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Division with ID specified',
        ),
      }),
    )
    .output(DivisionViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
