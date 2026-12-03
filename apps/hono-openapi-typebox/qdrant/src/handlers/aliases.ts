import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, CollectionsAliasesResponseSchema, UsageSchema } from '../components'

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

export const aliasesHandler = new Hono().get(
  '/aliases',
  describeRoute({
    tags: ['Aliases'],
    summary: 'List collections aliases',
    description: 'Get list of all existing collections aliases',
    operationId: 'get_collections_aliases',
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
                  result: Type.Optional(CollectionsAliasesResponseSchema),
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
