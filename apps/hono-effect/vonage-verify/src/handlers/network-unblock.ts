import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NetworkUnblockSchema } from '../components'

export const networkUnblockHandler = new Hono().post(
  '/network-unblock',
  sValidator('json', Schema.toStandardSchemaV1(NetworkUnblockSchema)),
  (c) => { throw new Error('Not implemented') },
)
