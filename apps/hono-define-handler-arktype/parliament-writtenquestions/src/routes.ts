import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AnsweredSchema = type("'Any' | 'Answered' | 'Unanswered'")

export type Answered = typeof AnsweredSchema.infer

export const AttachmentViewModelSchema = type({
  'fileSizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fileType?': 'string | null',
  'title?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type AttachmentViewModel = typeof AttachmentViewModelSchema.infer

export const HouseEnumSchema = type("'Bicameral' | 'Commons' | 'Lords'")

export type HouseEnum = typeof HouseEnumSchema.infer

export const DailyReportViewModelSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileSizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'house?': HouseEnumSchema,
  'url?': 'string | null',
  '+': 'reject',
})

export type DailyReportViewModel = typeof DailyReportViewModelSchema.infer

export const LinkSchema = type({
  'href?': 'string | null',
  'method?': 'string | null',
  'rel?': 'string | null',
  '+': 'reject',
})

export type Link = typeof LinkSchema.infer

export const DailyReportViewModelItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': DailyReportViewModelSchema,
  '+': 'reject',
})

export type DailyReportViewModelItem = typeof DailyReportViewModelItemSchema.infer

export const DailyReportViewModelSearchResultSchema = type({
  'results?': type(type(DailyReportViewModelItemSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DailyReportViewModelSearchResult = typeof DailyReportViewModelSearchResultSchema.infer

export const GroupedQuestionViewModelSchema = type({
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'questionUin?': 'string | null',
  '+': 'reject',
})

export type GroupedQuestionViewModel = typeof GroupedQuestionViewModelSchema.infer

export const StatementLinkTypeEnumSchema = type(
  "'CorrectedStatement' | 'CorrectedAnswer' | 'JointStatement'",
)

export type StatementLinkTypeEnum = typeof StatementLinkTypeEnumSchema.infer

export const LinkedStatementsSchema = type({
  'linkDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'linkType?': StatementLinkTypeEnumSchema,
  'linkedStatementId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type LinkedStatements = typeof LinkedStatementsSchema.infer

export const MemberViewModelSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'listAs?': 'string | null',
  'memberFrom?': 'string | null',
  'name?': 'string | null',
  'party?': 'string | null',
  'partyAbbreviation?': 'string | null',
  'partyColour?': 'string | null',
  'thumbnailUrl?': 'string | null',
  '+': 'reject',
})

export type MemberViewModel = typeof MemberViewModelSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string | null',
  'instance?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
      type({ '+': 'reject' }).allows(value),
  ),
)

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const QuestionStatusEnumSchema = type("'NotAnswered' | 'AnsweredOnly' | 'AllQuestions'")

export type QuestionStatusEnum = typeof QuestionStatusEnumSchema.infer

export const QuestionsViewModelSchema = type({
  'answerIsCorrection?': 'boolean | null',
  'answerIsHolding?': 'boolean | null',
  'answerText?': 'string | null',
  'answeringBodyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'answeringBodyName?': 'string | null',
  'answeringMember?': MemberViewModelSchema,
  'answeringMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'askingMember?': MemberViewModelSchema,
  'askingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'attachmentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'attachments?': type(type(AttachmentViewModelSchema).array()).or('null'),
  'comparableAnswerText?': 'string | null',
  'correctingMember?': MemberViewModelSchema,
  'correctingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'dateAnswerCorrected?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dateAnswered?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dateForAnswer?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateHoldingAnswer?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'groupedQuestions?': 'string[] | null',
  'groupedQuestionsDates?': type(type(GroupedQuestionViewModelSchema).array()).or('null'),
  'heading?': 'string | null',
  'house?': HouseEnumSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isNamedDay?': 'boolean',
  'isWithdrawn?': 'boolean',
  'memberHasInterest?': 'boolean',
  'originalAnswerText?': 'string | null',
  'questionText?': 'string | null',
  'uin?': 'string | null',
  '+': 'reject',
})

export type QuestionsViewModel = typeof QuestionsViewModelSchema.infer

export const QuestionsViewModelItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': QuestionsViewModelSchema,
  '+': 'reject',
})

export type QuestionsViewModelItem = typeof QuestionsViewModelItemSchema.infer

export const QuestionsViewModelSearchResultSchema = type({
  'results?': type(type(QuestionsViewModelItemSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type QuestionsViewModelSearchResult = typeof QuestionsViewModelSearchResultSchema.infer

export const StatementsViewModelSchema = type({
  'answeringBodyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'answeringBodyName?': 'string | null',
  'attachments?': type(type(AttachmentViewModelSchema).array()).or('null'),
  'dateMade?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasAttachments?': 'boolean',
  'hasLinkedStatements?': 'boolean',
  'house?': HouseEnumSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'linkedStatements?': type(type(LinkedStatementsSchema).array()).or('null'),
  'member?': MemberViewModelSchema,
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'memberRole?': 'string | null',
  'noticeNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string | null',
  'title?': 'string | null',
  'uin?': 'string | null',
  '+': 'reject',
})

export type StatementsViewModel = typeof StatementsViewModelSchema.infer

export const StatementsViewModelItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': StatementsViewModelSchema,
  '+': 'reject',
})

export type StatementsViewModelItem = typeof StatementsViewModelItemSchema.infer

export const StatementsViewModelSearchResultSchema = type({
  'results?': type(type(StatementsViewModelItemSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type StatementsViewModelSearchResult = typeof StatementsViewModelSearchResultSchema.infer

export const getApiDailyreportsDailyreportsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': DailyReportViewModelSearchResultSchema['~standard'] },
})

export const getApiWrittenquestionsQuestionsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': QuestionsViewModelSearchResultSchema['~standard'] },
})

export const getApiWrittenquestionsQuestionsDateUinHandler = defineHandler({
  param: {
    '~standard': type({
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Written question on date specified'),
      uin: type('string | null').describe('Written question with uid specified'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Expand the details of Members in the results'),
    })['~standard'],
  },
  response: { '~standard': QuestionsViewModelItemSchema['~standard'] },
})

export const getApiWrittenquestionsQuestionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('written question with ID specified'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Expand the details of Members in the result'),
    })['~standard'],
  },
  response: { '~standard': QuestionsViewModelItemSchema['~standard'] },
})

export const getApiWrittenstatementsStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      'madeWhenFrom?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Written statements made on or after the date specified. Date format yyyy-mm-dd'),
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
    })['~standard'],
  },
  response: { '~standard': StatementsViewModelSearchResultSchema['~standard'] },
})

export const getApiWrittenstatementsStatementsDateUinHandler = defineHandler({
  param: {
    '~standard': type({
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Written statement on date specified'),
      uin: type('string | null').describe('Written statement with uid specified'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Expand the details of Members in the results'),
    })['~standard'],
  },
  response: { '~standard': StatementsViewModelItemSchema['~standard'] },
})

export const getApiWrittenstatementsStatementsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Written statement with ID specified'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Expand the details of Members in the results'),
    })['~standard'],
  },
  response: { '~standard': StatementsViewModelSearchResultSchema['~standard'] },
})
