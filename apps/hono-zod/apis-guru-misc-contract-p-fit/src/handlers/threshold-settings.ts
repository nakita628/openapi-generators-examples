import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SettingThresholdModelPatchSchema } from '../components'

export const thresholdSettingsHandler = new Hono()
  .get(
    '/threshold_settings',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/threshold_settings/:scope',
    sValidator('param', z.object({ scope: z.string() })),
    sValidator('query', z.object({ default: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/threshold_settings/:scope',
    sValidator('param', z.object({ scope: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/threshold_settings/:scope',
    sValidator('param', z.object({ scope: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', SettingThresholdModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
