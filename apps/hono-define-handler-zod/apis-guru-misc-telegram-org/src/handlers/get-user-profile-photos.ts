import { Hono } from 'hono'
import { postGetUserProfilePhotosHandler } from '../routes'

export const getUserProfilePhotosHandler = new Hono().post(
  '/getUserProfilePhotos',
  postGetUserProfilePhotosHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
