import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetOnboardingUrlRequestSchema } from '../components'

export const getOnboardingUrlHandler = new Hono().post(
  '/getOnboardingUrl',
  tbValidator('json', GetOnboardingUrlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
