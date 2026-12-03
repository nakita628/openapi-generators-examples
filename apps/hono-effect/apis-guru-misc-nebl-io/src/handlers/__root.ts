import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RpcRequestSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  sValidator('json', Schema.toStandardSchemaV1(RpcRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
