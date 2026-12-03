import { Hono } from 'hono'
import { postSignup1DemoauthverifyHandler, postSignup2DemoauthHandler } from '../routes'

export const signupHandler = new Hono()
  .post(
    '/signup/1/demoauthverify',
    postSignup1DemoauthverifyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signup/2/demoauth',
    postSignup2DemoauthHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
