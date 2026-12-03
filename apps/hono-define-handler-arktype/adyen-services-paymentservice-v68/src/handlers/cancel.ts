import { Hono } from 'hono'
import { postCancelHandler } from '../routes'

export const cancelHandler = new Hono().post(
  '/cancel',
  postCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
