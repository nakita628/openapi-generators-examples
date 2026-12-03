import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CloseAccountHolderRequestSchema } from '../components'

export const closeAccountHolderHandler = new Hono().post(
  '/closeAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(CloseAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
