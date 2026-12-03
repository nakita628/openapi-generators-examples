import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GenerateTemporaryVolumeCredentialSchema } from '../components'

export const temporaryVolumeCredentialsHandler = new Hono().post(
  '/temporary-volume-credentials',
  sValidator('json', Schema.toStandardSchemaV1(GenerateTemporaryVolumeCredentialSchema)),
  (c) => { throw new Error('Not implemented') },
)
