import { Hono } from 'hono'
import { postUsersSetPhotoHandler } from '../routes'

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  postUsersSetPhotoHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
