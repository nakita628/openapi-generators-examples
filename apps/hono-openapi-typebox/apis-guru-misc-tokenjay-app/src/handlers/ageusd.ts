import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AgeUsdInfoSchema } from '../components'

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

export const ageusdHandler = new Hono().get(
  '/ageusd/info',
  describeRoute({
    operationId: 'getAgeUsdInfo',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(AgeUsdInfoSchema)) } },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Bad Request',
      },
      '401': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Not Found',
      },
      '409': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Conflict',
      },
    },
    summary: 'Returns state of AgeUSD at this moment',
    tags: ['ageUsd'],
  }),
  (c) => { throw new Error('Not implemented') },
)
