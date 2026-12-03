import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ComparatorsSchema,
  DivisionGroupByPartyViewModelSchema,
  DivisionViewModelSchema,
  MemberVotingRecordViewModelSchema,
} from '../components'

export const dataHandler = new Hono()
  .get(
    '/data/Divisions/groupedbyparty',
    describeRoute({
      description: 'Get a list of Divisions which contain grouped by party',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DivisionGroupByPartyViewModelSchema) },
            'text/json': { schema: resolver(DivisionGroupByPartyViewModelSchema) },
            'text/plain': { schema: resolver(DivisionGroupByPartyViewModelSchema) },
          },
          description: 'List of divisions with votes grouped by party',
        },
        '400': { description: 'A parameter was not valid' },
      },
      summary: 'Return Divisions results grouped by party',
      tags: ['Divisions'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/Divisions/membervoting',
    describeRoute({
      description: 'Get a list of voting records for a Member.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MemberVotingRecordViewModelSchema) },
            'text/json': { schema: resolver(MemberVotingRecordViewModelSchema) },
            'text/plain': { schema: resolver(MemberVotingRecordViewModelSchema) },
          },
          description: 'List of voting records for a member',
        },
        '400': { description: 'A parameter was not valid' },
        '503': { description: 'Temporary error occured when trying to get division' },
      },
      summary: 'Return voting records for a Member',
      tags: ['Divisions'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/Divisions/search',
    describeRoute({
      description: 'Get a list of Divisions which meet the specified criteria.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DivisionViewModelSchema).array()) },
            'text/json': { schema: resolver(type(DivisionViewModelSchema).array()) },
            'text/plain': { schema: resolver(type(DivisionViewModelSchema).array()) },
          },
          description: 'List of divisions matching specified parameters',
        },
        '400': { description: 'A parameter was not valid' },
        '503': { description: 'Temporary error occured when trying to get division' },
      },
      summary: 'Return a list of Divisions',
      tags: ['Divisions'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/Divisions/searchTotalResults',
    describeRoute({
      description:
        'Get total count of Divisions meeting the specified query, useful for paging lists etc...',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/plain': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'Division with id matching given divisionId',
        },
        '400': { description: 'divisionId was not valid' },
      },
      summary: 'Return total results count',
      tags: ['Divisions'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/Divisions/:divisionId',
    describeRoute({
      description: 'Get a single Division which has the Id specified.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DivisionViewModelSchema) },
            'text/json': { schema: resolver(DivisionViewModelSchema) },
            'text/plain': { schema: resolver(DivisionViewModelSchema) },
          },
          description: 'Division with id matching given divisionId',
        },
        '400': { description: 'divisionId was not valid' },
        '404': { description: 'Division with given divisionId was not found' },
        '503': { description: 'Temporary error occured when trying to get division' },
      },
      summary: 'Return a Division',
      tags: ['Divisions'],
    }),
    validator(
      'param',
      type({
        divisionId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Division with ID specified'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
