import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const businessNamesHandler = new Hono().get(
  '/business-names',
  sValidator('header', type({ apikey: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
