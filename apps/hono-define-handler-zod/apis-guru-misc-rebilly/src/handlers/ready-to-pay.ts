import { Hono } from 'hono'
import { postReadyToPayHandler } from '../routes'

export const readyToPayHandler = new Hono().post(
  '/ready-to-pay',
  postReadyToPayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
