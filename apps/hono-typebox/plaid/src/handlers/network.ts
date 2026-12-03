import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NetworkStatusGetRequestSchema } from '../components'

export const networkHandler = new Hono().post(
  '/network/status/get',
  tbValidator('json', NetworkStatusGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
