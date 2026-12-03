import { Hono } from 'hono'
import { getRangeNumbytesHandler } from '../routes'

export const rangeHandler = new Hono().get(
  '/range/:numbytes',
  getRangeNumbytesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
