import { Hono } from 'hono'
import { getV2Handler } from '../routes'

export const v2Handler = new Hono().get(
  '/v2',
  getV2Handler(async (c) => { throw new Error('Not implemented') }),
)
