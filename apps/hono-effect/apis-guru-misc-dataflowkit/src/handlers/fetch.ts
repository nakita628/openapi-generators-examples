import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FetchrequestSchema } from '../components'

export const fetchHandler = new Hono().post(
  '/fetch',
  sValidator('json', Schema.toStandardSchemaV1(FetchrequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
