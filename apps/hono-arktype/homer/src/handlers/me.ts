import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserSettingUpsertSchema } from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .get('/me/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/me/settings/:category',
    sValidator('param', type({ category: 'string' })),
    sValidator('json', UserSettingUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/me/settings/:category', sValidator('param', type({ category: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/me/dashboards/reset', (c) => { throw new Error('Not implemented') })
