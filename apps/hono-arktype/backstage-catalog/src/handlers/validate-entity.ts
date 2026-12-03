import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  sValidator('json', type({ location: 'string', entity: type({ '[string]': 'unknown' }) })),
  (c) => { throw new Error('Not implemented') },
)
