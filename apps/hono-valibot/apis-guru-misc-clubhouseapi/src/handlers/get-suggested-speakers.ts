import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getSuggestedSpeakersHandler = new Hono().post(
  '/get_suggested_speakers',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
