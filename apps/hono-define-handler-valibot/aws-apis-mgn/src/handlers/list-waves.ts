import { Hono } from 'hono'
import { postListWavesHandler } from '../routes'

export const listWavesHandler = new Hono().post(
  '/ListWaves',
  postListWavesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
