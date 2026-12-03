import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SurveyResponseSchema } from '../components'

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

export const surveyDefinitionsHandler = new Hono().get(
  '/survey-definitions/:SurveyId',
  describeRoute({
    description: 'Gets a single Qualtrics survey speficied by its ID',
    operationId: 'GetSurvey',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SurveyResponseSchema)) },
        },
        description: 'Survey data',
        headers: {},
      },
      default: { description: 'Operation Failed.' },
    },
    summary: 'Get survey',
  }),
  validator('param', toStandardSchemaV1(Type.Object({ SurveyId: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
