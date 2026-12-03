import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateAccountHolderStateRequestSchema } from '../components'

export const updateAccountHolderStateHandler = new Hono().post(
  '/updateAccountHolderState',
  sValidator('json', Schema.toStandardSchemaV1(UpdateAccountHolderStateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
