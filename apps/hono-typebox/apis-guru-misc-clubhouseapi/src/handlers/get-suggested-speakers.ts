import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getSuggestedSpeakersHandler = new Hono().post(
  '/get_suggested_speakers',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
