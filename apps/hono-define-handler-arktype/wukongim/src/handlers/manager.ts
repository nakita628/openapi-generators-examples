import { Hono } from 'hono'
import { postManagerLoginHandler } from '../routes'

export const managerHandler = new Hono().post(
  '/manager/login',
  postManagerLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
