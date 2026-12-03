import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DataRetentionModelPatchSchema } from '../components'

export const dataRetentionSettingsHandler = new Hono()
  .get(
    '/data_retention_settings',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_retention_settings/:level/:id',
    sValidator('param', v.object({ level: v.string(), id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data_retention_settings/:level/:id',
    sValidator('param', v.object({ level: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_retention_settings/:level/:id',
    sValidator('param', v.object({ level: v.string(), id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', DataRetentionModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
