import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GenerateTemporaryModelVersionCredentialSchema } from '../components'

export const temporaryModelVersionCredentialsHandler = new Hono().post(
  '/temporary-model-version-credentials',
  sValidator('json', Schema.toStandardSchemaV1(GenerateTemporaryModelVersionCredentialSchema)),
  (c) => { throw new Error('Not implemented') },
)
