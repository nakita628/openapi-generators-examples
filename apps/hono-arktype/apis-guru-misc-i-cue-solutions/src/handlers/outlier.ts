import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OutliersRequestSchema } from '../components'

export const outlierHandler = new Hono().post(
  '/outlier',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator('json', OutliersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
