import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DocGenBatchCreateRequestSchema } from '../components'

export const docgenBatchesHandler = new Hono().post(
  '/docgen_batches',
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
  tbValidator('json', DocGenBatchCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
