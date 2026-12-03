import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LicenseSchema } from '../components'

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

export const licensesHandler = new Hono().get(
  '/licenses',
  describeRoute({
    description: 'Returns a list of public licenses',
    operationId: 'licenses_list',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(LicenseSchema))) },
        },
        description: 'OK. An array of licenses',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [],
    summary: 'Public Licenses',
    tags: ['other'],
  }),
  (c) => { throw new Error('Not implemented') },
)
