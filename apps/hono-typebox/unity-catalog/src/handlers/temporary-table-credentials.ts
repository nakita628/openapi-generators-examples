import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenerateTemporaryTableCredentialSchema } from '../components'

export const temporaryTableCredentialsHandler = new Hono().post(
  '/temporary-table-credentials',
  tbValidator('json', GenerateTemporaryTableCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
