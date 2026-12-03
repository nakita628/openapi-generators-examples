import { Hono } from 'hono'
import { postUsersDeletePhotoHandler } from '../routes'

export const usersDeletePhotoHandler = new Hono().post(
  '/users.deletePhoto',
  postUsersDeletePhotoHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
