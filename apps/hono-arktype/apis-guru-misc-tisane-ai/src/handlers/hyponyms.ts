import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hyponymsHandler = new Hono().get(
  '/hyponyms',
  sValidator('query', type({ 'family?': 'string', 'maxLevel?': 'string' })),
  sValidator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
