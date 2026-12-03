import { Hono } from 'hono'
import { getCancelbabelBoxIdHandler } from '../routes'

export const cancelbabelHandler = new Hono().get(
  '/cancelbabel/:boxId',
  getCancelbabelBoxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
