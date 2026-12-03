import { Hono } from 'hono'
import { getBase64ValueHandler } from '../routes'

export const base64Handler = new Hono().get(
  '/base64/:value',
  getBase64ValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
