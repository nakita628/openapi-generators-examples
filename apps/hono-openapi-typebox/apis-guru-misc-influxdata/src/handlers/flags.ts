import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, FlagsSchema } from '../components'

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

export const flagsHandler = new Hono().get(
  '/flags',
  describeRoute({
    operationId: 'GetFlags',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(FlagsSchema)) } },
        description: 'Feature flags for the currently authenticated user',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Return the feature flags for the currently authenticated user',
    tags: ['Users'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
