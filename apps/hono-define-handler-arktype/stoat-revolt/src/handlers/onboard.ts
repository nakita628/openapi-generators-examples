import { Hono } from 'hono'
import { getOnboardHelloHandler, postOnboardCompleteHandler } from '../routes'

export const onboardHandler = new Hono()
  .get(
    '/onboard/hello',
    getOnboardHelloHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/onboard/complete',
    postOnboardCompleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
