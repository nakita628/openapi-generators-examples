import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OnboardingRequestSchema } from '../components'

export const setupHandler = new Hono()
  .get(
    '/setup',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', OnboardingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/user', sValidator('json', OnboardingRequestSchema), (c) => { throw new Error('Not implemented') })
