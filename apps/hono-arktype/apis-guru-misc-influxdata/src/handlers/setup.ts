import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OnboardingRequestSchema } from '../components'

export const setupHandler = new Hono()
  .get('/setup', sValidator('header', type({ 'zap-trace-span?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/setup',
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', OnboardingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
