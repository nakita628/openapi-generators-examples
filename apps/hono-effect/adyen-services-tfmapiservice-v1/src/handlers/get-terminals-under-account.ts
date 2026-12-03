import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetTerminalsUnderAccountRequestSchema } from '../components'

export const getTerminalsUnderAccountHandler = new Hono().post(
  '/getTerminalsUnderAccount',
  sValidator('json', Schema.toStandardSchemaV1(GetTerminalsUnderAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
