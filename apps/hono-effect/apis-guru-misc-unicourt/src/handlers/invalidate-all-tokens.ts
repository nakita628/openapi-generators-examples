import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccessTokenRequestSchema } from '../components'

export const invalidateAllTokensHandler = new Hono().put(
  '/invalidateAllTokens',
  sValidator('json', Schema.toStandardSchemaV1(AccessTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
