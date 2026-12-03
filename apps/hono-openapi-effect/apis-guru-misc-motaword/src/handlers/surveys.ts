import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SurveyQuestionsSchema)),
            },
          },
          description: 'Survey Questions',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'SurveyQuestionsNotFound',
        },
      },
      summary: 'Get survey questions in given scope and type',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String, type: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attach_answers_for_project: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Survey Answers',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'FailedToSubmitSurveyAnswers',
        },
      },
      summary: 'Post survey answers for scope and type',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String, type: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SurveyAnswersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
