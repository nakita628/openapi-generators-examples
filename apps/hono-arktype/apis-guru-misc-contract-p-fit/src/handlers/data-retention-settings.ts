import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DataRetentionModelPatchSchema } from '../components'

export const dataRetentionSettingsHandler = new Hono()
  .get('/data_retention_settings', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/data_retention_settings/:level/:id',
    sValidator('param', type({ level: 'string', id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data_retention_settings/:level/:id',
    sValidator('param', type({ level: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_retention_settings/:level/:id',
    sValidator('param', type({ level: 'string', id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', DataRetentionModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
