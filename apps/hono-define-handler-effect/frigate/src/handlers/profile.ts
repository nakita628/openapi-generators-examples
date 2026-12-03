import { Hono } from 'hono'
import { getProfileHandler, getProfileActiveHandler } from '../routes'

export const profileHandler = new Hono()
  .get(
    '/profile',
    getProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/profile/active',
    getProfileActiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
