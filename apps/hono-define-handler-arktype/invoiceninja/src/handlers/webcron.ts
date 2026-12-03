import { Hono } from 'hono'
import { getWebcronHandler } from '../routes'

export const webcronHandler = new Hono().get(
  '/webcron',
  getWebcronHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
