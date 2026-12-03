import { Hono } from 'hono'
import { getPlaybackBitrateTestHandler } from '../routes'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  getPlaybackBitrateTestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
