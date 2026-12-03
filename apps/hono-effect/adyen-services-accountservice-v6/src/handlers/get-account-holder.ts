import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetAccountHolderRequestSchema } from '../components'

export const getAccountHolderHandler = new Hono().post(
  '/getAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(GetAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
