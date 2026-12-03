import { Hono } from 'hono'
import { postSingFrameAudioQueryHandler } from '../routes'

export const singFrameAudioQueryHandler = new Hono().post(
  '/sing_frame_audio_query',
  postSingFrameAudioQueryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
