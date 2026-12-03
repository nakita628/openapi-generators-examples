import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        dateFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        dateTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        house: HouseEnumSchema.exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to skip, default is 0' }),
          )
          .exactOptional(),
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to take, default is 20' }),
          )
          .exactOptional(),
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
      z.object({
        askingMemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Written questions asked by member with member ID specified' }),
          )
          .exactOptional(),
        answeringMemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1).max(2147483647),
              )
              .nullable()
              .meta({
                description: 'Written questions answered by member with member ID specified',
              }),
          )
          .exactOptional(),
        tabledWhenFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        tabledWhenTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        answered: AnsweredSchema.exactOptional(),
        answeredWhenFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        answeredWhenTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        questionStatus: QuestionStatusEnumSchema.exactOptional(),
        includeWithdrawn: z
          .stringbool()
          .meta({ description: 'Include written questions that have been withdrawn' })
          .exactOptional(),
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
        correctedWhenFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        correctedWhenTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({
            description:
              'Written questions / statements containing the search term specified, searches item content',
          })
          .exactOptional(),
        uIN: z
          .string()
          .nullable()
          .meta({ description: 'Written questions / statements with the uin specified' })
          .exactOptional(),
        answeringBodies: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Written questions / statements relating to the answering bodies with the IDs specified',
              }),
          )
          .exactOptional(),
        members: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Written questions / statements relating to the members with the IDs specified',
              }),
          )
          .exactOptional(),
        house: HouseEnumSchema.exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to skip, default is 0' }),
          )
          .exactOptional(),
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to take, default is 20' }),
          )
          .exactOptional(),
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
      z.object({
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Written question on date specified' }),
        uin: z.string().nullable().meta({ description: 'Written question with uid specified' }),
      }),
    ),
    validator(
      'query',
      z.object({
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'written question with ID specified' }),
      }),
    ),
    validator(
      'query',
      z.object({
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the result' })
          .exactOptional(),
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
      z.object({
        madeWhenFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written statements made on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        madeWhenTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written statements made on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({
            description:
              'Written questions / statements containing the search term specified, searches item content',
          })
          .exactOptional(),
        uIN: z
          .string()
          .nullable()
          .meta({ description: 'Written questions / statements with the uin specified' })
          .exactOptional(),
        answeringBodies: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Written questions / statements relating to the answering bodies with the IDs specified',
              }),
          )
          .exactOptional(),
        members: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Written questions / statements relating to the members with the IDs specified',
              }),
          )
          .exactOptional(),
        house: HouseEnumSchema.exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to skip, default is 0' }),
          )
          .exactOptional(),
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to take, default is 20' }),
          )
          .exactOptional(),
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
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
      z.object({
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Written statement on date specified' }),
        uin: z.string().nullable().meta({ description: 'Written statement with uid specified' }),
      }),
    ),
    validator(
      'query',
      z.object({
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Written statement with ID specified' }),
      }),
    ),
    validator(
      'query',
      z.object({
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
