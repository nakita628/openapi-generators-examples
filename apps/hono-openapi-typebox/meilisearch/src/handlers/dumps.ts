import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResponseErrorSchema, SummarizedTaskViewSchema } from '../components'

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

export const dumpsHandler = new Hono().post(
  '/dumps',
  describeRoute({
    tags: ['Dumps'],
    summary: 'Create a dump',
    description:
      'Triggers a dump creation process. Once the process is complete, a dump is created in the\n[dump directory](https://www.meilisearch.com/docs/learn/self_hosted/configure_meilisearch_at_launch#dump-directory).\nIf the dump directory does not exist yet, it will be created.',
    operationId: 'create_dump',
    responses: {
      '202': {
        description: 'Dump is being created',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SummarizedTaskViewSchema)),
            example: {
              taskUid: 0,
              indexUid: null,
              status: 'enqueued',
              type: 'DumpCreation',
              enqueuedAt: '2021-01-01T09:39:00.000000Z',
            },
          },
        },
      },
      '401': {
        description: 'The authorization header is missing',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
            example: {
              message:
                'The Authorization header is missing. It must use the bearer authorization method.',
              code: 'missing_authorization_header',
              type: 'auth',
              link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
            },
          },
        },
      },
    },
    security: [{ Bearer: ['dumps.create', 'dumps.*', '*'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
