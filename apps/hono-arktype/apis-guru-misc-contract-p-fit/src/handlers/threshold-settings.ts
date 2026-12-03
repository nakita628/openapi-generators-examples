import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SettingThresholdModelPatchSchema } from '../components'

export const thresholdSettingsHandler = new Hono()
  .get('/threshold_settings', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/threshold_settings/:scope',
    sValidator('param', type({ scope: 'string' })),
    sValidator(
      'query',
      type({
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/threshold_settings/:scope', sValidator('param', type({ scope: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/threshold_settings/:scope',
    sValidator('param', type({ scope: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', SettingThresholdModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
