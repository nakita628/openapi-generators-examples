import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const buscaautocompleteHandler = new Hono().get(
  '/buscaautocomplete',
  sValidator('query', type({ productNameContains: 'string' })),
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
