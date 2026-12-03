import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SwapIndexesPayloadSchema } from '../components'

export const swapIndexesHandler = new Hono().post(
  '/swap-indexes',
  tbValidator('json', Type.Array(SwapIndexesPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
