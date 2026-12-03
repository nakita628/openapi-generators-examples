import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OnboardingRequestSchema } from '../components'

export const setupHandler = new Hono()
  .get(
    '/setup',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', OnboardingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/user', sValidator('json', OnboardingRequestSchema), (c) => { throw new Error('Not implemented') })
