import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getSuggestedSpeakersHandler = new Hono().post(
  '/get_suggested_speakers',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
