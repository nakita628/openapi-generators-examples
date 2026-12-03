import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TransactionalMessageSchema } from '../components'

export const txHandler = new Hono().post(
  '/tx',
  sValidator('json', Schema.toStandardSchemaV1(TransactionalMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
