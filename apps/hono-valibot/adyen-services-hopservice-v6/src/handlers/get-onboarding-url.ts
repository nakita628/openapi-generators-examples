import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetOnboardingUrlRequestSchema } from '../components'

export const getOnboardingUrlHandler = new Hono().post(
  '/getOnboardingUrl',
  sValidator('json', GetOnboardingUrlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
