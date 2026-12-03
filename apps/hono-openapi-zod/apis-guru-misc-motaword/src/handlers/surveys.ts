import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ scope: z.string(), type: z.string() })),
    validator(
      'query',
      z.object({ attach_answers_for_project: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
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
    validator('param', z.object({ scope: z.string(), type: z.string() })),
    validator('json', SurveyAnswersSchema),
    (c) => { throw new Error('Not implemented') },
  )
