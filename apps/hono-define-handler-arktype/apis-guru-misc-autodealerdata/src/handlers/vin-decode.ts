import { Hono } from 'hono'
import { getVinDecodeHandler } from '../routes'

export const vinDecodeHandler = new Hono().get(
  '/vinDecode',
  getVinDecodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
