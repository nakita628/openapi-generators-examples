import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateVerifiableCredentialRequestBodySchema } from '../components'

export const credentialsHandler = new Hono().post(
  '/credentials',
  sValidator('json', Schema.toStandardSchemaV1(CreateVerifiableCredentialRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
