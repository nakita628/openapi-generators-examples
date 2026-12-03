import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FederatedSearchSchema } from '../components'

export const multiSearchHandler = new Hono().post(
  '/multi-search',
  sValidator('json', Schema.toStandardSchemaV1(FederatedSearchSchema)),
  (c) => { throw new Error('Not implemented') },
)
