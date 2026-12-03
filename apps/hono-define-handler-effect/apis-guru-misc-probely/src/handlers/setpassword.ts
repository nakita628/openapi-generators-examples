import { Hono } from 'hono'
import { postSetpasswordIndexHandler } from '../routes'

export const setpasswordHandler = new Hono().post(
  '/setpassword/',
  postSetpasswordIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
