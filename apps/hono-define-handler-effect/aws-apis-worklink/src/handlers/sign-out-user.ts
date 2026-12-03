import { Hono } from 'hono'
import { postSignOutUserHandler } from '../routes'

export const signOutUserHandler = new Hono().post(
  '/signOutUser',
  postSignOutUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
