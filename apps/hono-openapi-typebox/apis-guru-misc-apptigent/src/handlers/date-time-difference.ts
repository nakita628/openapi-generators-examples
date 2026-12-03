import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InputDateTimeDifferenceSchema,
  OutputDateDifferenceSchema,
  OutputStringSchema,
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

export const dateTimeDifferenceHandler = new Hono().post(
  '/DateTimeDifference',
  describeRoute({
    description: 'Calculate the difference between two dates',
    operationId: 'DateTimeDifference',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OutputDateDifferenceSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'DateTime - DateTime difference',
    tags: ['DateTime'],
  }),
  validator('json', toStandardSchemaV1(InputDateTimeDifferenceSchema)),
  (c) => { throw new Error('Not implemented') },
)
