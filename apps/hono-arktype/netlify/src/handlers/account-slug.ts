import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SiteSetupSchema,
  AccountAddMemberSetupSchema,
  AccountUpdateMemberSetupSchema,
} from '../components'

export const accountSlugHandler = new Hono()
  .get(
    '/:account_slug/sites',
    sValidator('param', type({ account_slug: 'string' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/sites',
    sValidator('param', type({ account_slug: 'string' })),
    sValidator(
      'query',
      type({
        'configure_dns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:account_slug/members', sValidator('param', type({ account_slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:account_slug/members',
    sValidator('param', type({ account_slug: 'string' })),
    sValidator('json', AccountAddMemberSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members/:member_id',
    sValidator('param', type({ account_slug: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:account_slug/members/:member_id',
    sValidator('param', type({ account_slug: 'string', member_id: 'string' })),
    sValidator('json', AccountUpdateMemberSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:account_slug/members/:member_id',
    sValidator('param', type({ account_slug: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
