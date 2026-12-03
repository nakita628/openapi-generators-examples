import { Hono } from 'hono'
import { postAudioQueryFromPresetHandler } from '../routes'

export const audioQueryFromPresetHandler = new Hono().post(
  '/audio_query_from_preset',
  postAudioQueryFromPresetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
