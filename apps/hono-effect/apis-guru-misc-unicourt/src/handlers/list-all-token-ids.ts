import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccessTokenRequestSchema } from '../components'

export const listAllTokenIdsHandler = new Hono().put(
  '/listAllTokenIds',
  sValidator('json', Schema.toStandardSchemaV1(AccessTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
