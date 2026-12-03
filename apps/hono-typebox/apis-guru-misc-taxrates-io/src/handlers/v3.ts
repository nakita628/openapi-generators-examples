import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v3Handler = new Hono().get(
  '/v3/tax/rates',
  tbValidator(
    'query',
    Type.Object({
      domain: Type.Optional(Type.String({ examples: ['<string>'] })),
      filter: Type.Optional(Type.String({ examples: [''] })),
      cursor: Type.Optional(Type.String({ examples: [''] })),
      Product_code: Type.Optional(Type.String({ examples: ['C012'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
