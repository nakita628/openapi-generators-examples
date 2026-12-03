import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    sValidator(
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
    sValidator('param', v.object({ file_version_retention_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
