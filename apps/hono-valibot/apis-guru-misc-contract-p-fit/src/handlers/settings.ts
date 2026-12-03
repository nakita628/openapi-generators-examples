import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DashboardSettingsModelPatchSchema, ReviewSettingsModelPatchSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/dashboard',
    sValidator(
      'query',
      v.object({
        scope: v.optional(v.string()),
        full: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/dashboard',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', DashboardSettingsModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/review',
    sValidator(
      'query',
      v.object({
        scope: v.optional(v.string()),
        full: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/review',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', ReviewSettingsModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
