import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    sValidator(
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
    sValidator('param', type({ file_version_retention_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
