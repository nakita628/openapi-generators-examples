import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateAccountHolderRequestSchema } from '../components'

export const updateAccountHolderHandler = new Hono().post(
  '/updateAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(UpdateAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
