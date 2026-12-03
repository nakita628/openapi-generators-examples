import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const buscaautocompleteHandler = new Hono().get(
  '/buscaautocomplete',
  tbValidator('query', Type.Object({ productNameContains: Type.String({ examples: ['jeans'] }) })),
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.String({ examples: ['application/json'] }),
      accept: Type.String({ examples: ['application/json'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
