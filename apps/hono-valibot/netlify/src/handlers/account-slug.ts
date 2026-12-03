import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  SiteSetupSchema,
  AccountAddMemberSetupSchema,
  AccountUpdateMemberSetupSchema,
} from '../components'

export const accountSlugHandler = new Hono()
  .get(
    '/:account_slug/sites',
    sValidator('param', v.object({ account_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/sites',
    sValidator('param', v.object({ account_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          configure_dns: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members',
    sValidator('param', v.object({ account_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/members',
    sValidator('param', v.object({ account_slug: v.string() })),
    sValidator('json', AccountAddMemberSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members/:member_id',
    sValidator('param', v.object({ account_slug: v.string(), member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:account_slug/members/:member_id',
    sValidator('param', v.object({ account_slug: v.string(), member_id: v.string() })),
    sValidator('json', AccountUpdateMemberSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:account_slug/members/:member_id',
    sValidator('param', v.object({ account_slug: v.string(), member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
