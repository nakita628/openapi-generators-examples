import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  OperationStatusSchema,
  SurveyAnswersSchema,
  SurveyQuestionsSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const surveysHandler = new Hono()
  .get(
    '/surveys/:scope/:type',
    describeRoute({
      description: 'Get survey questions in given scope and type',
      operationId: 'getQuestions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SurveyQuestionsSchema)) },
          },
          description: 'Survey Questions',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'SurveyQuestionsNotFound',
        },
      },
      summary: 'Get survey questions in given scope and type',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ scope: Type.String(), type: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          attach_answers_for_project: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Survey Answers',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'FailedToSubmitSurveyAnswers',
        },
      },
      summary: 'Post survey answers for scope and type',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ scope: Type.String(), type: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SurveyAnswersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
