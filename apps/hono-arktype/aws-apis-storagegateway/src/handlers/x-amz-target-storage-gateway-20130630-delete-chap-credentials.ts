import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteChapCredentialsInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630DeleteChapCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteChapCredentials'",
    }),
  ),
  sValidator('json', DeleteChapCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
