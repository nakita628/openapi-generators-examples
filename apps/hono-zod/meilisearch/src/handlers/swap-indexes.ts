import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SwapIndexesPayloadSchema } from '../components'

export const swapIndexesHandler = new Hono().post(
  '/swap-indexes',
  sValidator('json', z.array(SwapIndexesPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
