import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  FileVersionRetentionSchema,
  FileVersionRetentionsSchema,
} from '../components'

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    describeRoute({
      description: 'Retrieves all file version retentions for the given enterprise.',
      operationId: 'get_file_version_retentions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileVersionRetentionsSchema) } },
          description: 'Returns a list of all file version retentions for the enterprise.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List file version retentions',
      tags: ['File version retentions'],
    }),
    validator(
      'query',
      type({
        'file_id?': 'string',
        'file_version_id?': 'string',
        'policy_id?': 'string',
        'disposition_action?': "'permanently_delete' | 'remove_retention'",
        'disposition_before?': 'string',
        'disposition_after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_retentions/:file_version_retention_id',
    describeRoute({
      description: 'Returns information about a file version retention.',
      operationId: 'get_file_version_retentions_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileVersionRetentionSchema) } },
          description: 'Returns a file version retention object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get retention on file',
      tags: ['File version retentions'],
    }),
    validator('param', type({ file_version_retention_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
