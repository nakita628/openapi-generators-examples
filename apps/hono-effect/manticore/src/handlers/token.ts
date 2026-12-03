import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  sValidator('json', Schema.toStandardSchemaV1(TokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
