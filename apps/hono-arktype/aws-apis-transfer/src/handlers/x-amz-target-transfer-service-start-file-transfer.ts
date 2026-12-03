import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartFileTransferRequestSchema } from '../components'

export const xAmzTargetTransferServiceStartFileTransferHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.StartFileTransfer',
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
      'x-amz-target': "'TransferService.StartFileTransfer'",
    }),
  ),
  sValidator('json', StartFileTransferRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
