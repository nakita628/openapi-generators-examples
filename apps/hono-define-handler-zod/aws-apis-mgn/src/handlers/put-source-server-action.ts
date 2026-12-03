import { Hono } from 'hono'
import { postPutSourceServerActionHandler } from '../routes'

export const putSourceServerActionHandler = new Hono().post(
  '/PutSourceServerAction',
  postPutSourceServerActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
