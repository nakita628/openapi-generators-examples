import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OutliersRequestSchema } from '../components'

export const outlierHandler = new Hono().post(
  '/outlier',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator('json', OutliersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
