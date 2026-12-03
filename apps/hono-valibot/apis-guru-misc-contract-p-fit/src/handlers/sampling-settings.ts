import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SamplingModelPatchSchema } from '../components'

export const samplingSettingsHandler = new Hono()
  .get(
    '/sampling_settings',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sampling_settings/:scope',
    sValidator('param', v.object({ scope: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sampling_settings/:scope',
    sValidator('param', v.object({ scope: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sampling_settings/:scope',
    sValidator('param', v.object({ scope: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', SamplingModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
