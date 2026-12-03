import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TokenRequestSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/api/v1/token',
  sValidator('form', Schema.toStandardSchemaV1(TokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
