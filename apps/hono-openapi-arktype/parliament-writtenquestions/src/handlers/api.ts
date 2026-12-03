import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AnsweredSchema,
  DailyReportViewModelSearchResultSchema,
  HouseEnumSchema,
  ProblemDetailsSchema,
  QuestionStatusEnumSchema,
  QuestionsViewModelItemSchema,
  QuestionsViewModelSearchResultSchema,
  StatementsViewModelItemSchema,
  StatementsViewModelSearchResultSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/dailyreports/dailyreports',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DailyReportViewModelSearchResultSchema) },
            'text/json': { schema: resolver(DailyReportViewModelSearchResultSchema) },
            'text/plain': { schema: resolver(DailyReportViewModelSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of daily reports',
      tags: ['DailyReports'],
    }),
    validator(
      'query',
      type({
        'dateFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
          ),
        'dateTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
          ),
        'house?': HouseEnumSchema,
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to skip, default is 0'),
        ),
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to take, default is 20'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/writtenquestions/questions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuestionsViewModelSearchResultSchema) },
            'text/json': { schema: resolver(QuestionsViewModelSearchResultSchema) },
            'text/plain': { schema: resolver(QuestionsViewModelSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of written questions',
      tags: ['WrittenQuestions'],
    }),
    validator(
      'query',
      type({
        'askingMemberId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Written questions asked by member with member ID specified'),
        ),
        'answeringMemberId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Written questions answered by member with member ID specified'),
        ),
        'tabledWhenFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
          ),
        'tabledWhenTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
          ),
        'answered?': AnsweredSchema,
        'answeredWhenFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
          ),
        'answeredWhenTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
          ),
        'questionStatus?': QuestionStatusEnumSchema,
        'includeWithdrawn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Include written questions that have been withdrawn'),
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
        'correctedWhenFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
          ),
        'correctedWhenTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
          ),
        'searchTerm?': type('string | null').describe(
          'Written questions / statements containing the search term specified, searches item content',
        ),
        'uIN?': type('string | null').describe(
          'Written questions / statements with the uin specified',
        ),
        'answeringBodies?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'Written questions / statements relating to the answering bodies with the IDs specified',
            ),
        ),
        'members?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'Written questions / statements relating to the members with the IDs specified',
            ),
        ),
        'house?': HouseEnumSchema,
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to skip, default is 0'),
        ),
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to take, default is 20'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/writtenquestions/questions/:date/:uin',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuestionsViewModelItemSchema) },
            'text/json': { schema: resolver(QuestionsViewModelItemSchema) },
            'text/plain': { schema: resolver(QuestionsViewModelItemSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a written question',
      tags: ['WrittenQuestions'],
    }),
    validator(
      'param',
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Written question on date specified'),
        uin: type('string | null').describe('Written question with uid specified'),
      }),
    ),
    validator(
      'query',
      type({
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/writtenquestions/questions/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuestionsViewModelItemSchema) },
            'text/json': { schema: resolver(QuestionsViewModelItemSchema) },
            'text/plain': { schema: resolver(QuestionsViewModelItemSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a written question',
      tags: ['WrittenQuestions'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('written question with ID specified'),
      }),
    ),
    validator(
      'query',
      type({
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the result'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/writtenstatements/statements',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StatementsViewModelSearchResultSchema) },
            'text/json': { schema: resolver(StatementsViewModelSearchResultSchema) },
            'text/plain': { schema: resolver(StatementsViewModelSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of written statements',
      tags: ['WrittenStatements'],
    }),
    validator(
      'query',
      type({
        'madeWhenFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written statements made on or after the date specified. Date format yyyy-mm-dd',
          ),
        'madeWhenTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written statements made on or before the date specified. Date format yyyy-mm-dd',
          ),
        'searchTerm?': type('string | null').describe(
          'Written questions / statements containing the search term specified, searches item content',
        ),
        'uIN?': type('string | null').describe(
          'Written questions / statements with the uin specified',
        ),
        'answeringBodies?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'Written questions / statements relating to the answering bodies with the IDs specified',
            ),
        ),
        'members?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'Written questions / statements relating to the members with the IDs specified',
            ),
        ),
        'house?': HouseEnumSchema,
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to skip, default is 0'),
        ),
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to take, default is 20'),
        ),
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/writtenstatements/statements/:date/:uin',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StatementsViewModelItemSchema) },
            'text/json': { schema: resolver(StatementsViewModelItemSchema) },
            'text/plain': { schema: resolver(StatementsViewModelItemSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a written statemnet',
      tags: ['WrittenStatements'],
    }),
    validator(
      'param',
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Written statement on date specified'),
        uin: type('string | null').describe('Written statement with uid specified'),
      }),
    ),
    validator(
      'query',
      type({
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/writtenstatements/statements/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StatementsViewModelSearchResultSchema) },
            'text/json': { schema: resolver(StatementsViewModelSearchResultSchema) },
            'text/plain': { schema: resolver(StatementsViewModelSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a written statement',
      tags: ['WrittenStatements'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Written statement with ID specified'),
      }),
    ),
    validator(
      'query',
      type({
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
