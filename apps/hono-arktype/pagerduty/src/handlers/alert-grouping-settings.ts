import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AlertGroupingSettingSchema } from '../components'

export const alertGroupingSettingsHandler = new Hono()
  .get(
    '/alert_grouping_settings',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'service_ids[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alert_grouping_settings',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ alert_grouping_setting: AlertGroupingSettingSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alert_grouping_settings/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/alert_grouping_settings/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ alert_grouping_setting: AlertGroupingSettingSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alert_grouping_settings/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
