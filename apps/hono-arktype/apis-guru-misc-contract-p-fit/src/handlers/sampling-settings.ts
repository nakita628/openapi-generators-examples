import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SamplingModelPatchSchema } from '../components'

export const samplingSettingsHandler = new Hono()
  .get('/sampling_settings', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sampling_settings/:scope',
    sValidator('param', type({ scope: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sampling_settings/:scope', sValidator('param', type({ scope: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sampling_settings/:scope',
    sValidator('param', type({ scope: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', SamplingModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
