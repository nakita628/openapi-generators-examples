import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const starsDeleteHandler = new Hono().post(
  '/stars.delete',
  sValidator('json', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
