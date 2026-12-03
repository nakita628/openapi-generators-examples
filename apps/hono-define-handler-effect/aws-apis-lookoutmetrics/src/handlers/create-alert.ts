import { Hono } from 'hono'
import { postCreateAlertHandler } from '../routes'

export const createAlertHandler = new Hono().post(
  '/CreateAlert',
  postCreateAlertHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
