import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateProfileRequestSchema } from '../components'

export const xAmzTargetTransferServiceCreateProfileHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateProfile',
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
      'x-amz-target': "'TransferService.CreateProfile'",
    }),
  ),
  sValidator('json', CreateProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
