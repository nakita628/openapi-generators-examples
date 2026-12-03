import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ComparatorsSchema = type(
  "'LessThan' | 'LessThanOrEqualTo' | 'EqualTo' | 'GreaterThanOrEqualTo' | 'GreaterThan'",
)

export type Comparators = typeof ComparatorsSchema.infer

export const PartyVoteResultViewModelSchema = type({
  'partyName?': 'string | null',
  'voteCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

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
})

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
})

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
})

export type DivisionViewModel = typeof DivisionViewModelSchema.infer

export const MemberVotingRecordViewModelSchema = type({
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'memberWasContent?': 'boolean',
  'memberWasTeller?': 'boolean',
  'publishedDivision?': DivisionViewModelSchema,
  '+': 'reject',
})

export type MemberVotingRecordViewModel = typeof MemberVotingRecordViewModelSchema.infer

export const getDataDivisionsGroupedbypartyHandler = defineHandler({
  query: {
    '~standard': type({
      'SearchTerm?': type('string | null').describe(
        'Divisions containing search term within title or number',
      ),
      'MemberId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Divisions returning Member with Member ID voting records'),
      ),
      'IncludeWhenMemberWasTeller?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Divisions where member was a teller as well as if they actually voted'),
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
      'DivisionNumber?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          ),
      ),
      'TotalVotesCast.Comparator?': ComparatorsSchema,
      'TotalVotesCast.ValueToCompare?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('value to compare to with the operator provided'),
      'Majority.Comparator?': ComparatorsSchema,
      'Majority.ValueToCompare?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('value to compare to with the operator provided'),
    })['~standard'],
  },
  response: { '~standard': DivisionGroupByPartyViewModelSchema['~standard'] },
})

export const getDataDivisionsMembervotingHandler = defineHandler({
  query: {
    '~standard': type({
      MemberId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        )
        .describe('Id number of a Member whose voting records are to be returned'),
      'SearchTerm?': type('string | null').describe(
        'Divisions containing search term within title or number',
      ),
      'IncludeWhenMemberWasTeller?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Divisions where member was a teller as well as if they actually voted'),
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
      'DivisionNumber?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          ),
      ),
      'TotalVotesCast.Comparator?': ComparatorsSchema,
      'TotalVotesCast.ValueToCompare?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('value to compare to with the operator provided'),
      'Majority.Comparator?': ComparatorsSchema,
      'Majority.ValueToCompare?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('value to compare to with the operator provided'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of records to skip. Must be a positive integer. Default is 0'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of records to return per page. Must be more than 0. Default is 25'),
    })['~standard'],
  },
  response: { '~standard': MemberVotingRecordViewModelSchema['~standard'] },
})

export const getDataDivisionsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'SearchTerm?': type('string | null').describe(
        'Divisions containing search term within title or number',
      ),
      'MemberId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Divisions returning Member with Member ID voting records'),
      ),
      'IncludeWhenMemberWasTeller?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Divisions where member was a teller as well as if they actually voted'),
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
      'DivisionNumber?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          ),
      ),
      'TotalVotesCast.Comparator?': ComparatorsSchema,
      'TotalVotesCast.ValueToCompare?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('value to compare to with the operator provided'),
      'Majority.Comparator?': ComparatorsSchema,
      'Majority.ValueToCompare?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('value to compare to with the operator provided'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of records to skip. Must be a positive integer. Default is 0'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of records to return per page. Must be more than 0. Default is 25'),
    })['~standard'],
  },
  response: { '~standard': type(DivisionViewModelSchema).array()['~standard'] },
})

export const getDataDivisionsSearchTotalResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'SearchTerm?': type('string | null').describe(
        'Divisions containing search term within title or number',
      ),
      'MemberId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Divisions returning Member with Member ID voting records'),
      ),
      'IncludeWhenMemberWasTeller?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Divisions where member was a teller as well as if they actually voted'),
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
      'DivisionNumber?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
          ),
      ),
      'TotalVotesCast.Comparator?': ComparatorsSchema,
      'TotalVotesCast.ValueToCompare?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('value to compare to with the operator provided'),
      'Majority.Comparator?': ComparatorsSchema,
      'Majority.ValueToCompare?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('value to compare to with the operator provided'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getDataDivisionsDivisionIdHandler = defineHandler({
  param: {
    '~standard': type({
      divisionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Division with ID specified'),
    })['~standard'],
  },
  response: { '~standard': DivisionViewModelSchema['~standard'] },
})
