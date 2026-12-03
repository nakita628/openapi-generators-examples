import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ResponseErrorSchema, SummarizedTaskViewSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(SummarizedTaskViewSchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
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
