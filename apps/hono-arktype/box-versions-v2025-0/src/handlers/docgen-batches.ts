import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DocGenBatchCreateRequestSchema } from '../components'

export const docgenBatchesHandler = new Hono().post(
  '/docgen_batches',
  sValidator('header', type({ 'box-version': "'2025.0'" })),
  sValidator('json', DocGenBatchCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
