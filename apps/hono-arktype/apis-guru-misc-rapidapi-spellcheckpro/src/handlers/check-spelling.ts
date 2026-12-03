import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  sValidator('header', type({ 'x-rapidapi-key?': 'string' })),
  sValidator('json', type({ 'lang_code?': 'string', 'text?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
