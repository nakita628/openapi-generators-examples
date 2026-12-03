import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sensesHandler = new Hono().get(
  '/senses',
  sValidator('query', type({ 'language?': 'string', 'word?': 'string' })),
  sValidator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
