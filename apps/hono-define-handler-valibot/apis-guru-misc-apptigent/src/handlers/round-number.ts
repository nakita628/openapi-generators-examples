import { Hono } from 'hono'
import { postRoundNumberHandler } from '../routes'

export const roundNumberHandler = new Hono().post(
  '/RoundNumber',
  postRoundNumberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
