import { Hono } from 'hono'
import { postChangeStatusHandler } from '../routes'

export const changeStatusHandler = new Hono().post(
  '/changeStatus',
  postChangeStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
