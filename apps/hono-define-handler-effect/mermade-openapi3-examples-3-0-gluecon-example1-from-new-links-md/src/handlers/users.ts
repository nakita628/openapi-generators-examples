import { Hono } from 'hono'
import { getUsersUsernameHandler, getUsersUseridPhotoHandler } from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/:username',
    getUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userid/photo',
    getUsersUseridPhotoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
