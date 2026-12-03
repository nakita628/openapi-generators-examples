import { Hono } from 'hono'
import { postGetOnboardingUrlHandler } from '../routes'

export const getOnboardingUrlHandler = new Hono().post(
  '/getOnboardingUrl',
  postGetOnboardingUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
