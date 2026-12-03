import { Hono } from 'hono'
import { postRegisterResourceHandler } from '../routes'

export const registerResourceHandler = new Hono().post(
  '/RegisterResource',
  postRegisterResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
