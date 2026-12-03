import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnsweredSchema,
  DailyReportViewModelSearchResultSchema,
  HouseEnumSchema,
  QuestionStatusEnumSchema,
  QuestionsViewModelItemSchema,
  QuestionsViewModelSearchResultSchema,
  StatementsViewModelItemSchema,
  StatementsViewModelSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiDailyreportsDailyreports: t.procedure
    .input(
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
        'skip?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Number of records to skip, default is 0'),
        'take?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Number of records to take, default is 20'),
      }),
    )
    .output(DailyReportViewModelSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenquestionsQuestions: t.procedure
    .input(
      type({
        'askingMemberId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
        ).describe('Written questions asked by member with member ID specified'),
        'answeringMemberId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
        ).describe('Written questions answered by member with member ID specified'),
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
        'includeWithdrawn?': type('boolean').describe(
          'Include written questions that have been withdrawn',
        ),
        'expandMember?': type('boolean').describe('Expand the details of Members in the results'),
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
        'answeringBodies?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        )
          .or('null')
          .describe(
            'Written questions / statements relating to the answering bodies with the IDs specified',
          ),
        'members?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        )
          .or('null')
          .describe(
            'Written questions / statements relating to the members with the IDs specified',
          ),
        'house?': HouseEnumSchema,
        'skip?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Number of records to skip, default is 0'),
        'take?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Number of records to take, default is 20'),
      }),
    )
    .output(QuestionsViewModelSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenquestionsQuestionsDateUin: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Written question on date specified'),
        uin: type('string | null').describe('Written question with uid specified'),
        'expandMember?': type('boolean').describe('Expand the details of Members in the results'),
      }),
    )
    .output(QuestionsViewModelItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenquestionsQuestionsId: t.procedure
    .input(
      type({
        id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'written question with ID specified',
        ),
        'expandMember?': type('boolean').describe('Expand the details of Members in the result'),
      }),
    )
    .output(QuestionsViewModelItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenstatementsStatements: t.procedure
    .input(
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
        'answeringBodies?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        )
          .or('null')
          .describe(
            'Written questions / statements relating to the answering bodies with the IDs specified',
          ),
        'members?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        )
          .or('null')
          .describe(
            'Written questions / statements relating to the members with the IDs specified',
          ),
        'house?': HouseEnumSchema,
        'skip?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Number of records to skip, default is 0'),
        'take?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Number of records to take, default is 20'),
        'expandMember?': type('boolean').describe('Expand the details of Members in the results'),
      }),
    )
    .output(StatementsViewModelSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenstatementsStatementsDateUin: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Written statement on date specified'),
        uin: type('string | null').describe('Written statement with uid specified'),
        'expandMember?': type('boolean').describe('Expand the details of Members in the results'),
      }),
    )
    .output(StatementsViewModelItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenstatementsStatementsId: t.procedure
    .input(
      type({
        id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Written statement with ID specified',
        ),
        'expandMember?': type('boolean').describe('Expand the details of Members in the results'),
      }),
    )
    .output(StatementsViewModelSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
