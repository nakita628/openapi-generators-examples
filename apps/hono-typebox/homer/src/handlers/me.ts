import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UserSettingUpsertSchema } from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .get('/me/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/me/settings/:category',
    tbValidator('param', Type.Object({ category: Type.String() })),
    tbValidator('json', UserSettingUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/settings/:category',
    tbValidator('param', Type.Object({ category: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/me/dashboards/reset', (c) => { throw new Error('Not implemented') })
