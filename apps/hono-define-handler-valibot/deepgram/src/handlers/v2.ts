import { Hono } from 'hono'
import { postV2SpeakHandler } from '../routes'

export const v2Handler = new Hono().post(
  '/v2/speak',
  postV2SpeakHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
