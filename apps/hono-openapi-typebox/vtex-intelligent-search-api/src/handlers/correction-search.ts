import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CorrectionSchema } from '../components'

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

export const correctionSearchHandler = new Hono().get(
  '/correction_search',
  describeRoute({
    description: 'Tries to correct a misspelled term from the search.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(CorrectionSchema)) } },
        description: 'OK',
      },
    },
    summary: 'Get attempt of correction of a misspelled term',
    tags: ['Product List Page'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        query: Type.Optional(Type.String()),
        locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
