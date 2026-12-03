import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const starsUpdateHandler = new Hono().post(
  '/stars.update',
  sValidator('json', type({ id: 'string.uuid', index: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
