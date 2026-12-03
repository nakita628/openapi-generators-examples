import { Hono } from 'hono'
import { postServerErrorHandler } from '../routes'

export const serverErrorHandler = new Hono().post(
  '/server-error',
  postServerErrorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
