import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          file_id: v.string(),
          file_version_id: v.string(),
          policy_id: v.string(),
          disposition_action: v.picklist(['permanently_delete', 'remove_retention']),
          disposition_before: v.string(),
          disposition_after: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          marker: v.string(),
        }),
      ),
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
    validator('param', v.object({ file_version_retention_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
