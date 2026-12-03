import { Hono } from 'hono'
import { postStartscanHandler } from '../routes'

export const startscanHandler = new Hono().post(
  '/startscan',
  postStartscanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
