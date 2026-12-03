import { Hono } from 'hono'
import { postGetSuggestedSpeakersHandler } from '../routes'

export const getSuggestedSpeakersHandler = new Hono().post(
  '/get_suggested_speakers',
  postGetSuggestedSpeakersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
