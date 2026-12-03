import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    sValidator(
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
    sValidator('param', z.object({ file_version_retention_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
