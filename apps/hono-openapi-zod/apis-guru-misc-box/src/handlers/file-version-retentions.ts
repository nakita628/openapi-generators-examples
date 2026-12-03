import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        file_id: z.string().exactOptional(),
        file_version_id: z.string().exactOptional(),
        policy_id: z.string().exactOptional(),
        disposition_action: z.enum(['permanently_delete', 'remove_retention']).exactOptional(),
        disposition_before: z.string().exactOptional(),
        disposition_after: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        marker: z.string().exactOptional(),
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
    validator('param', z.object({ file_version_retention_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
