import { Hono } from 'hono'
import { postProfilePictureHandler } from '../routes'

export const profilePictureHandler = new Hono().post(
  '/profile-picture',
  postProfilePictureHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
