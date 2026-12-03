import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const versionHandler = new Hono().get(
  '/:version',
  sValidator('param', type({ version: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
