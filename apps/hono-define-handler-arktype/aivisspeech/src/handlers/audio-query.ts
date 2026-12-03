import { Hono } from 'hono'
import { postAudioQueryHandler } from '../routes'

export const audioQueryHandler = new Hono().post(
  '/audio_query',
  postAudioQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
