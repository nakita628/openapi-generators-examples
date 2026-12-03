import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SiteSetupSchema,
  AccountAddMemberSetupSchema,
  AccountUpdateMemberSetupSchema,
} from '../components'

export const accountSlugHandler = new Hono()
  .get(
    '/:account_slug/sites',
    sValidator('param', z.object({ account_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/sites',
    sValidator('param', z.object({ account_slug: z.string() })),
    sValidator('query', z.object({ configure_dns: z.stringbool().exactOptional() })),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members',
    sValidator('param', z.object({ account_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/members',
    sValidator('param', z.object({ account_slug: z.string() })),
    sValidator('json', AccountAddMemberSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members/:member_id',
    sValidator('param', z.object({ account_slug: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:account_slug/members/:member_id',
    sValidator('param', z.object({ account_slug: z.string(), member_id: z.string() })),
    sValidator('json', AccountUpdateMemberSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:account_slug/members/:member_id',
    sValidator('param', z.object({ account_slug: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
