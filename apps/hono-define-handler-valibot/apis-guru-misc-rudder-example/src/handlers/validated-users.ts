import { Hono } from 'hono'
import { postValidatedUsersHandler, deleteValidatedUsersUsernameHandler } from '../routes'

export const validatedUsersHandler = new Hono()
  .post(
    '/validatedUsers',
    postValidatedUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/validatedUsers/:username',
    deleteValidatedUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
