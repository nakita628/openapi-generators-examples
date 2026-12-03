import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PerformVerificationRequestSchema } from '../components'

export const checkAccountHolderHandler = new Hono().post(
  '/checkAccountHolder',
  sValidator('json', Schema.toStandardSchemaV1(PerformVerificationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
