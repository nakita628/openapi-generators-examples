import { Hono } from 'hono'
import { getProductEpidHandler } from '../routes'

export const productHandler = new Hono().get(
  '/product/:epid',
  getProductEpidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
