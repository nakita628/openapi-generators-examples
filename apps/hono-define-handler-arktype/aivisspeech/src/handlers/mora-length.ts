import { Hono } from 'hono'
import { postMoraLengthHandler } from '../routes'

export const moraLengthHandler = new Hono().post(
  '/mora_length',
  postMoraLengthHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
