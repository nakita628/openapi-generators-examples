import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SwapIndexesPayloadSchema } from '../components'

export const swapIndexesHandler = new Hono().post(
  '/swap-indexes',
  sValidator('json', type(SwapIndexesPayloadSchema).array()),
  (c) => { throw new Error('Not implemented') },
)
