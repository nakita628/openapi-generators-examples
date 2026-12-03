import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SuspendAccountHolderRequestSchema } from '../components'

export const suspendAccountHolderHandler = new Hono().post(
  '/suspendAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(SuspendAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
