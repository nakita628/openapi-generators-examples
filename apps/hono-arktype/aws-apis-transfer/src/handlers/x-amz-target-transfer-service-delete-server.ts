import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteServerRequestSchema } from '../components'

export const xAmzTargetTransferServiceDeleteServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteServer',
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
      'x-amz-target': "'TransferService.DeleteServer'",
    }),
  ),
  sValidator('json', DeleteServerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
