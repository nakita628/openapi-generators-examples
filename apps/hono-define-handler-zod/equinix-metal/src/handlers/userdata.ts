import { Hono } from 'hono'
import { postUserdataValidateHandler } from '../routes'

export const userdataHandler = new Hono().post(
  '/userdata/validate',
  postUserdataValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
