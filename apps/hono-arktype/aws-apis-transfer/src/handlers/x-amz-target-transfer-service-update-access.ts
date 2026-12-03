import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateAccessRequestSchema } from '../components'

export const xAmzTargetTransferServiceUpdateAccessHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateAccess',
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
      'x-amz-target': "'TransferService.UpdateAccess'",
    }),
  ),
  sValidator('json', UpdateAccessRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
