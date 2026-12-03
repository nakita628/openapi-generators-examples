import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StateSchema } from '../components'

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

export const jsonHandler = new Hono().get(
  '/json',
  describeRoute({
    summary: 'Get current status of all checks',
    responses: {
      '200': {
        description: 'Health status',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(StateSchema)) } },
      },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ namespace: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
