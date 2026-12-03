import { Hono } from 'hono'
import { postRegistrationHandler, getRegistrationVerifyHandler } from '../routes'

export const registrationHandler = new Hono()
  .post(
    '/registration',
    postRegistrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registration/verify',
    getRegistrationVerifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
