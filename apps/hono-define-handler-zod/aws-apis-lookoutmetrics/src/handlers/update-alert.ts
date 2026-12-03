import { Hono } from 'hono'
import { postUpdateAlertHandler } from '../routes'

export const updateAlertHandler = new Hono().post(
  '/UpdateAlert',
  postUpdateAlertHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
