import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DocGenBatchCreateRequestSchema } from '../components'

export const docgenBatchesHandler = new Hono().post(
  '/docgen_batches',
  sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
  sValidator('json', DocGenBatchCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
