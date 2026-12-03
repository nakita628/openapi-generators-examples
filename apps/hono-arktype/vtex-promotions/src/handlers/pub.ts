import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

export const pubHandler = new Hono().post(
  '/pub/bundles',
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  sValidator('json', CalculatediscountsandtaxesBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
