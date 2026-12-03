import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GenerateTemporaryTableCredentialSchema } from '../components'

export const temporaryTableCredentialsHandler = new Hono().post(
  '/temporary-table-credentials',
  sValidator('json', Schema.toStandardSchemaV1(GenerateTemporaryTableCredentialSchema)),
  (c) => { throw new Error('Not implemented') },
)
