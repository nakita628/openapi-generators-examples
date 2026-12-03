import { Hono } from 'hono'
import { postDeleteAlertHandler } from '../routes'

export const deleteAlertHandler = new Hono().post(
  '/DeleteAlert',
  postDeleteAlertHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
