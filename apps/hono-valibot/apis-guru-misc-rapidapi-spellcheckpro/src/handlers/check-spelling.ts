import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  sValidator(
    'header',
    v.partial(v.object({ 'x-rapidapi-key': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        lang_code: v.pipe(v.string(), v.metadata({ examples: ['ru'] })),
        text: v.pipe(v.string(), v.metadata({ examples: ['Добрый вее!'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
