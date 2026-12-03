import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DashboardSettingsModelPatchSchema, ReviewSettingsModelPatchSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/dashboard',
    sValidator(
      'query',
      type({
        'scope?': 'string',
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/dashboard',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', DashboardSettingsModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/review',
    sValidator(
      'query',
      type({
        'scope?': 'string',
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/review',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', ReviewSettingsModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
