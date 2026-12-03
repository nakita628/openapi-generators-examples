import { Hono } from 'hono'
import { postUserHandler, getUserUsernameHandler, getUserUsernameTokenKindHandler } from '../routes'

export const userHandler = new Hono()
  .post(
    '/user',
    postUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:username',
    getUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:username/token/:kind',
    getUserUsernameTokenKindHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
