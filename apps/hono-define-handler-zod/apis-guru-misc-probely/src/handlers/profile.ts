import { Hono } from 'hono'
import { getProfileIndexHandler, postProfileChangePasswordIndexHandler } from '../routes'

export const profileHandler = new Hono()
  .get(
    '/profile/',
    getProfileIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/profile/change_password/',
    postProfileChangePasswordIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
