import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GenerateTemporaryTableCredentialSchema } from '../components'

export const temporaryTableCredentialsHandler = new Hono().post(
  '/temporary-table-credentials',
  sValidator('json', GenerateTemporaryTableCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
