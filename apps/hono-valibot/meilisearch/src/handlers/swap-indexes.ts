import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SwapIndexesPayloadSchema } from '../components'

export const swapIndexesHandler = new Hono().post(
  '/swap-indexes',
  sValidator('json', v.array(SwapIndexesPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
