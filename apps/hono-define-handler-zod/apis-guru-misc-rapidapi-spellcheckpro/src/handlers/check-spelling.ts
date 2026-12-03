import { Hono } from 'hono'
import { postCheckSpellingHandler } from '../routes'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  postCheckSpellingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
