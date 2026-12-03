import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DashboardSettingsModelPatchSchema, ReviewSettingsModelPatchSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/dashboard',
    sValidator(
      'query',
      z.object({
        scope: z.string().exactOptional(),
        full: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/dashboard',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', DashboardSettingsModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/review',
    sValidator(
      'query',
      z.object({
        scope: z.string().exactOptional(),
        full: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/review',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', ReviewSettingsModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
