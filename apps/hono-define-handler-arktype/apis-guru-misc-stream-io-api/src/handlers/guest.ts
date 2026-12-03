import { Hono } from 'hono'
import { postGuestHandler } from '../routes'

export const guestHandler = new Hono().post(
  '/guest',
  postGuestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
