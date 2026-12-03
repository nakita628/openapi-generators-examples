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
      operationId: 'get_file_version_retentions',
      summary: 'List file version retentions',
      description:
        'Retrieves all file version retentions for the given enterprise.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      responses: {
        '200': {
          description: 'Returns a list of all file version retentions for the enterprise.',
          content: { 'application/json': { schema: resolver(FileVersionRetentionsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
      operationId: 'get_file_version_retentions_id',
      summary: 'Get retention on file',
      description:
        'Returns information about a file version retention.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      responses: {
        '200': {
          description: 'Returns a file version retention object.',
          content: { 'application/json': { schema: resolver(FileVersionRetentionSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['File version retentions'],
    }),
    validator('param', z.object({ file_version_retention_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
