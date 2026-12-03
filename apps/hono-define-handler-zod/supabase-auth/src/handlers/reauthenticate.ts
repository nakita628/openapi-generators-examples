import { Hono } from 'hono'
import { postReauthenticateHandler } from '../routes'

export const reauthenticateHandler = new Hono().post(
  '/reauthenticate',
  postReauthenticateHandler(async (c) => { throw new Error('Not implemented') }),
)
