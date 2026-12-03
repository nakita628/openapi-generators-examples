import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rdwservicesHandler = new Hono().get(
  '/rdwservices/additionaltaxliability',
  tbValidator('query', Type.Object({ licensePlateNumber: Type.String() })),
  tbValidator(
    'header',
    Type.Object({
      authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
      accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
