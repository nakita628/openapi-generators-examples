import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AdvancedRequestValueSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator('json', z.record(z.string(), AdvancedRequestValueSchema)),
  (c) => { throw new Error('Not implemented') },
)
