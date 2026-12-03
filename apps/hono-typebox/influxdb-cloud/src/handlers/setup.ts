import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OnboardingRequestSchema } from '../components'

export const setupHandler = new Hono()
  .get(
    '/setup',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', OnboardingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/user', tbValidator('json', OnboardingRequestSchema), (c) => { throw new Error('Not implemented') })
