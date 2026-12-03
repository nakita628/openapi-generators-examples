import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ToolClassSchema } from '../components'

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

export const toolClassesHandler = new Hono().get(
  '/toolClasses',
  describeRoute({
    summary: 'List all tool types',
    operationId: 'toolClassesGet',
    description: 'This endpoint returns all tool-classes available.\n',
    tags: ['GA4GH'],
    responses: {
      '200': {
        description: 'A list of potential tool classes.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ToolClassSchema))) },
        },
      },
    },
    security: [{ BEARER: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
