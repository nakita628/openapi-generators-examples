import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TestIdentityProviderRequestSchema } from '../components'

export const xAmzTargetTransferServiceTestIdentityProviderHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.TestIdentityProvider',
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
      'x-amz-target': "'TransferService.TestIdentityProvider'",
    }),
  ),
  sValidator('json', TestIdentityProviderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
