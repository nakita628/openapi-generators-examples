import { Hono } from 'hono'
import { getRegistrationHandler, postRegistrationHandler } from '../routes'

export const registrationHandler = new Hono()
  .get(
    '/registration',
    getRegistrationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registration',
    postRegistrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
