import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAccountHolderRequestSchema } from '../components'

export const createAccountHolderHandler = new Hono().post(
  '/createAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(CreateAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
