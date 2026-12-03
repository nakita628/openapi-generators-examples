import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EventTypesListSchema } from '../components'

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

export const eventTypesHandler = new Hono().get(
  '/event_types',
  describeRoute({
    description: 'Returns list of event types in the category hierarchy',
    operationId: 'list_event_types',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EventTypesListSchema)) },
        },
        description: 'List of event types',
      },
    },
    summary: 'List Event Types',
    tags: ['Events'],
  }),
  (c) => { throw new Error('Not implemented') },
)
