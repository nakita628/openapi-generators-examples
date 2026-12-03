import { Hono } from 'hono'
import { postAccentPhrasesHandler } from '../routes'

export const accentPhrasesHandler = new Hono().post(
  '/accent_phrases',
  postAccentPhrasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
