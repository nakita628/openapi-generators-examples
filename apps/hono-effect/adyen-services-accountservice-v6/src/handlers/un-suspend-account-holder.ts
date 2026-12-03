import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UnSuspendAccountHolderRequestSchema } from '../components'

export const unSuspendAccountHolderHandler = new Hono().post(
  '/unSuspendAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(UnSuspendAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
