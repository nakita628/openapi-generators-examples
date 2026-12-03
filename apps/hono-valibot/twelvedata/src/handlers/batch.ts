import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AdvancedRequestValueSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator('json', v.record(v.string(), AdvancedRequestValueSchema)),
  (c) => { throw new Error('Not implemented') },
)
