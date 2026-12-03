import { Hono } from 'hono'
import { getIsInitializedSpeakerHandler } from '../routes'

export const isInitializedSpeakerHandler = new Hono().get(
  '/is_initialized_speaker',
  getIsInitializedSpeakerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
