import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GenerateTemporaryPathCredentialSchema } from '../components'

export const temporaryPathCredentialsHandler = new Hono().post(
  '/temporary-path-credentials',
  sValidator('json', Schema.toStandardSchemaV1(GenerateTemporaryPathCredentialSchema)),
  (c) => { throw new Error('Not implemented') },
)
