import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EventRecordSchema } from '../components'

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

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'By passing in the company, site or deal Id a set of user interaction event records is returned. For pagination of a large result set use queryexecutionid and nexttoken instead.\n',
    operationId: 'getEvents',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(EventRecordSchema))),
          },
        },
        description: 'analytics results matching criteria',
      },
      '400': { description: 'bad input parameter' },
    },
    summary: 'get events for analytics',
    tags: ['developers'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        company: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        deal: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('clicks'), Type.Literal('contacts')]),
        ),
        nexttoken: Type.Optional(Type.String()),
        queryexecutionid: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
