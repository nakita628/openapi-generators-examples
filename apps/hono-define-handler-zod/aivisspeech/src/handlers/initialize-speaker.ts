import { Hono } from 'hono'
import { postInitializeSpeakerHandler } from '../routes'

export const initializeSpeakerHandler = new Hono().post(
  '/initialize_speaker',
  postInitializeSpeakerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
