import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const aowDateHandler = new Hono().get(
  '/aowDate',
  tbValidator('query', Type.Object({ dateOfBirth: Type.String({ format: 'date' }) })),
  tbValidator(
    'header',
    Type.Object({
      authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
