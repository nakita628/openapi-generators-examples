import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiDailyreportsDailyreportsQuery: t.Object({
    dateFrom: t.Optional(
      t.Union([
        t.Date({
          description:
            'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    dateTo: t.Optional(
      t.Union([
        t.Date({
          description:
            'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    house: t.Optional(t.UnionEnum(['Bicameral', 'Commons', 'Lords'], { default: undefined })),
    skip: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                description: 'Number of records to skip, default is 0',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    take: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                description: 'Number of records to take, default is 20',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getApiWrittenquestionsQuestionsQuery: t.Object({
    askingMemberId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 1,
                maximum: 2147483647,
                description: 'Written questions asked by member with member ID specified',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    answeringMemberId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 1,
                maximum: 2147483647,
                description: 'Written questions answered by member with member ID specified',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    tabledWhenFrom: t.Optional(
      t.Union([
        t.Date({
          description:
            'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    tabledWhenTo: t.Optional(
      t.Union([
        t.Date({
          description:
            'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    answered: t.Optional(t.UnionEnum(['Any', 'Answered', 'Unanswered'], { default: undefined })),
    answeredWhenFrom: t.Optional(
      t.Union([
        t.Date({
          description:
            'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    answeredWhenTo: t.Optional(
      t.Union([
        t.Date({
          description:
            'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    questionStatus: t.Optional(
      t.UnionEnum(['NotAnswered', 'AnsweredOnly', 'AllQuestions'], { default: undefined }),
    ),
    includeWithdrawn: t.Optional(
      t.Boolean({ description: 'Include written questions that have been withdrawn' }),
    ),
    expandMember: t.Optional(
      t.Boolean({ description: 'Expand the details of Members in the results' }),
    ),
    correctedWhenFrom: t.Optional(
      t.Union([
        t.Date({
          description:
            'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    correctedWhenTo: t.Optional(
      t.Union([
        t.Date({
          description:
            'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    searchTerm: t.Optional(
      t.Union([
        t.String({
          description:
            'Written questions / statements containing the search term specified, searches item content',
        }),
        t.Null(),
      ]),
    ),
    uIN: t.Optional(
      t.Union([
        t.String({ description: 'Written questions / statements with the uin specified' }),
        t.Null(),
      ]),
    ),
    answeringBodies: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Written questions / statements relating to the answering bodies with the IDs specified',
        }),
        t.Null(),
      ]),
    ),
    members: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Written questions / statements relating to the members with the IDs specified',
        }),
        t.Null(),
      ]),
    ),
    house: t.Optional(t.UnionEnum(['Bicameral', 'Commons', 'Lords'], { default: undefined })),
    skip: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                description: 'Number of records to skip, default is 0',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    take: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                description: 'Number of records to take, default is 20',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getApiWrittenquestionsQuestionsByDateByUinParams: t.Object({
    date: t.Date({ description: 'Written question on date specified' }),
    uin: t.Union([t.String({ description: 'Written question with uid specified' }), t.Null()]),
  }),
  getApiWrittenquestionsQuestionsByDateByUinQuery: t.Object({
    expandMember: t.Optional(
      t.Boolean({ description: 'Expand the details of Members in the results' }),
    ),
  }),
  getApiWrittenquestionsQuestionsByDateParams: t.Object({
    date: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'written question with ID specified',
    }),
  }),
  getApiWrittenquestionsQuestionsByDateQuery: t.Object({
    expandMember: t.Optional(
      t.Boolean({ description: 'Expand the details of Members in the result' }),
    ),
  }),
  getApiWrittenstatementsStatementsQuery: t.Object({
    madeWhenFrom: t.Optional(
      t.Union([
        t.Date({
          description:
            'Written statements made on or after the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    madeWhenTo: t.Optional(
      t.Union([
        t.Date({
          description:
            'Written statements made on or before the date specified. Date format yyyy-mm-dd',
        }),
        t.Null(),
      ]),
    ),
    searchTerm: t.Optional(
      t.Union([
        t.String({
          description:
            'Written questions / statements containing the search term specified, searches item content',
        }),
        t.Null(),
      ]),
    ),
    uIN: t.Optional(
      t.Union([
        t.String({ description: 'Written questions / statements with the uin specified' }),
        t.Null(),
      ]),
    ),
    answeringBodies: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Written questions / statements relating to the answering bodies with the IDs specified',
        }),
        t.Null(),
      ]),
    ),
    members: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Written questions / statements relating to the members with the IDs specified',
        }),
        t.Null(),
      ]),
    ),
    house: t.Optional(t.UnionEnum(['Bicameral', 'Commons', 'Lords'], { default: undefined })),
    skip: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                description: 'Number of records to skip, default is 0',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    take: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 0,
                maximum: 2147483647,
                description: 'Number of records to take, default is 20',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    expandMember: t.Optional(
      t.Boolean({ description: 'Expand the details of Members in the results' }),
    ),
  }),
  getApiWrittenstatementsStatementsByDateByUinParams: t.Object({
    date: t.Date({ description: 'Written statement on date specified' }),
    uin: t.Union([t.String({ description: 'Written statement with uid specified' }), t.Null()]),
  }),
  getApiWrittenstatementsStatementsByDateByUinQuery: t.Object({
    expandMember: t.Optional(
      t.Boolean({ description: 'Expand the details of Members in the results' }),
    ),
  }),
  getApiWrittenstatementsStatementsByDateParams: t.Object({
    date: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Written statement with ID specified',
    }),
  }),
  getApiWrittenstatementsStatementsByDateQuery: t.Object({
    expandMember: t.Optional(
      t.Boolean({ description: 'Expand the details of Members in the results' }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
