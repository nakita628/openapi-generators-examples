import { Hono } from 'hono'
import { getAvatarContactContactIdHandler } from '../routes'

export const avatarHandler = new Hono().get(
  '/avatar/contact/:contactId',
  getAvatarContactContactIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
