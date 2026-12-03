import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const buscaautocompleteHandler = new Hono().get(
  '/buscaautocomplete',
  sValidator('query', z.object({ productNameContains: z.string().meta({ examples: ['jeans'] }) })),
  sValidator(
    'header',
    z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      accept: z.string().meta({ examples: ['application/json'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
