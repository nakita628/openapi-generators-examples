import { Hono } from 'hono'
import { postMoraDataHandler } from '../routes'

export const moraDataHandler = new Hono().post(
  '/mora_data',
  postMoraDataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
