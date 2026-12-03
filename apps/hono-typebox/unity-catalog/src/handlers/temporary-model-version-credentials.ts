import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenerateTemporaryModelVersionCredentialSchema } from '../components'

export const temporaryModelVersionCredentialsHandler = new Hono().post(
  '/temporary-model-version-credentials',
  tbValidator('json', GenerateTemporaryModelVersionCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
