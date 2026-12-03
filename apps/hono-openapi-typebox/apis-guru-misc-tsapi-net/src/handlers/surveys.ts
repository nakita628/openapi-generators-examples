import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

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
    '/Surveys',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SurveyDetailSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(SurveyDetailSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(SurveyDetailSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of available Surveys',
      tags: ['Surveys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Surveys/:surveyId/Interviews',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InterviewSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(InterviewSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(InterviewSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Fetches some interview records for a specific survey',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ surveyId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          maxLength: Type.Optional(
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
  .get(
    '/Surveys/:surveyId/Metadata',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SurveyMetadataSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SurveyMetadataSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SurveyMetadataSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Fetches the metadata for a specific survey',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ surveyId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
