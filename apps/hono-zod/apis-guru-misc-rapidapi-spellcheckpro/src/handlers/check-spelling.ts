import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  sValidator(
    'header',
    z.object({
      'x-rapidapi-key': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      lang_code: z
        .string()
        .meta({ examples: ['ru'] })
        .exactOptional(),
      text: z
        .string()
        .meta({ examples: ['Добрый вее!'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
