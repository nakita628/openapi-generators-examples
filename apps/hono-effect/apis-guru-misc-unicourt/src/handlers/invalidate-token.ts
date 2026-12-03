import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InvalidateAccessTokenRequestSchema } from '../components'

export const invalidateTokenHandler = new Hono().put(
  '/invalidateToken',
  sValidator('json', Schema.toStandardSchemaV1(InvalidateAccessTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
