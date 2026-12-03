import { Hono } from 'hono'
import { getSpeakerInfoHandler } from '../routes'

export const speakerInfoHandler = new Hono().get(
  '/speaker_info',
  getSpeakerInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
