import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateServerRequestSchema } from '../components'

export const xAmzTargetTransferServiceCreateServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateServer',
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
      'x-amz-target': "'TransferService.CreateServer'",
    }),
  ),
  sValidator('json', CreateServerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
