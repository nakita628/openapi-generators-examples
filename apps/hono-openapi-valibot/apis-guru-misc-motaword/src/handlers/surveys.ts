import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  OperationStatusSchema,
  SurveyAnswersSchema,
  SurveyQuestionsSchema,
} from '../components'

export const surveysHandler = new Hono()
  .get(
    '/surveys/:scope/:type',
    describeRoute({
      description: 'Get survey questions in given scope and type',
      operationId: 'getQuestions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SurveyQuestionsSchema) } },
          description: 'Survey Questions',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'SurveyQuestionsNotFound',
        },
      },
      summary: 'Get survey questions in given scope and type',
      tags: ['Surveys'],
    }),
    validator('param', v.object({ scope: v.string(), type: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          attach_answers_for_project: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/surveys/:scope/:type',
    describeRoute({
      description: 'Post survey answers for scope and type',
      operationId: 'submitAnswers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Survey Answers',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'FailedToSubmitSurveyAnswers',
        },
      },
      summary: 'Post survey answers for scope and type',
      tags: ['Surveys'],
    }),
    validator('param', v.object({ scope: v.string(), type: v.string() })),
    validator('json', SurveyAnswersSchema),
    (c) => { throw new Error('Not implemented') },
  )
