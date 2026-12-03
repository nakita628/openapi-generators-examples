import { Hono } from 'hono'
import { postUsersSuspendHandler } from '../routes'

export const usersSuspendHandler = new Hono().post(
  '/users.suspend',
  postUsersSuspendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
