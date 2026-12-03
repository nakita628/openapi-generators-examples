import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LicenseRequestSchema, PatchedLicenseRequestSchema } from '../components'

export const enterpriseHandler = new Hono()
  .get(
    '/enterprise/license/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/enterprise/license/', sValidator('json', LicenseRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/enterprise/license/:license_uuid/',
    sValidator('param', type({ license_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprise/license/:license_uuid/',
    sValidator('param', type({ license_uuid: 'string.uuid' })),
    sValidator('json', LicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprise/license/:license_uuid/',
    sValidator('param', type({ license_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/enterprise/license/:license_uuid/',
    sValidator('param', type({ license_uuid: 'string.uuid' })),
    sValidator('json', PatchedLicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/:license_uuid/used_by/',
    sValidator('param', type({ license_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/enterprise/license/install_id/', (c) => { throw new Error('Not implemented') })
  .get(
    '/enterprise/license/summary/',
    sValidator(
      'query',
      type({
        'cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/user_counts/',
    sValidator(
      'query',
      type({
        'count_steps?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ).array(),
          ).and(type('unknown[] <= 20')),
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
