import { Hono } from 'hono'
import { postAvatarHandler, getAvatarItemIdHandler } from '../routes'

export const avatarHandler = new Hono()
  .post(
    '/avatar',
    postAvatarHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/avatar/:itemId',
    getAvatarItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
