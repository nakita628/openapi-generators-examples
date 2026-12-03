import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocGenBatchCreateRequestSchema } from '../components'

export const docgenBatchesHandler = new Hono().post(
  '/docgen_batches',
  sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
  sValidator('json', DocGenBatchCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
