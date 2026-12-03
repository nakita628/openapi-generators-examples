import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getSuggestedSpeakersHandler = new Hono().post(
  '/get_suggested_speakers',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
