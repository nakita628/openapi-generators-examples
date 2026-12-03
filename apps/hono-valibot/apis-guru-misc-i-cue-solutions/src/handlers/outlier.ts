import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OutliersRequestSchema } from '../components'

export const outlierHandler = new Hono().post(
  '/outlier',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator('json', OutliersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
