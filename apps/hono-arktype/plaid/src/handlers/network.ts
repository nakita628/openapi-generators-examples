import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NetworkStatusGetRequestSchema } from '../components'

export const networkHandler = new Hono().post(
  '/network/status/get',
  sValidator('json', NetworkStatusGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
