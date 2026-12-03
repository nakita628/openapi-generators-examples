import { Hono } from 'hono'
import { getV1IecIecHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  getV1IecIecHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
