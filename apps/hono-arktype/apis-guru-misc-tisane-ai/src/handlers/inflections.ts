import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inflectionsHandler = new Hono().get(
  '/inflections',
  sValidator('query', type({ 'language?': 'string', 'lexeme?': 'string', 'family?': 'string' })),
  sValidator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
