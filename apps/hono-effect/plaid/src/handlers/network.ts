import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NetworkStatusGetRequestSchema } from '../components'

export const networkHandler = new Hono().post(
  '/network/status/get',
  sValidator('json', Schema.toStandardSchemaV1(NetworkStatusGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
