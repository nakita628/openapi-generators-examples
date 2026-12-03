import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, UsageSchema } from '../components'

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

export const issuesHandler = new Hono()
  .get(
    '/issues',
    describeRoute({
      summary: 'Get issues',
      description: 'Get a report of performance issues and configuration suggestions',
      operationId: 'get_issues',
      tags: ['Beta'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '4XX': { description: 'error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issues',
    describeRoute({
      summary: 'Clear issues',
      description: 'Removes all issues reported so far',
      operationId: 'clear_issues',
      tags: ['Beta'],
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
