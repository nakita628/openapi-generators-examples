import { Hono } from 'hono'
import { getAuthFirstTimeLoginHandler, getAuthHandler } from '../routes'

export const authHandler = new Hono()
  .get(
    '/auth/first_time_login',
    getAuthFirstTimeLoginHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth',
    getAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
