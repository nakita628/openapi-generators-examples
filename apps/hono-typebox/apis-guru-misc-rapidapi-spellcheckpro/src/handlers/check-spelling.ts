import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  tbValidator(
    'header',
    Type.Object({ 'x-rapidapi-key': Type.Optional(Type.String({ examples: [''] })) }),
  ),
  tbValidator(
    'json',
    Type.Object({
      lang_code: Type.Optional(Type.String({ examples: ['ru'] })),
      text: Type.Optional(Type.String({ examples: ['Добрый вее!'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
