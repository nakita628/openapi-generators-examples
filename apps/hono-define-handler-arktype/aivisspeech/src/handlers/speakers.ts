import { Hono } from 'hono'
import { getSpeakersHandler } from '../routes'

export const speakersHandler = new Hono().get(
  '/speakers',
  getSpeakersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
