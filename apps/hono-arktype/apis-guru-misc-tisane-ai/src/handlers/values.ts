import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const valuesHandler = new Hono().get(
  '/values',
  sValidator('query', type({ 'language?': 'string', 'type?': 'string', 'description?': 'string' })),
  sValidator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
