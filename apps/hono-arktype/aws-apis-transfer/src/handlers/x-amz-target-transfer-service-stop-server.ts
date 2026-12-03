import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopServerRequestSchema } from '../components'

export const xAmzTargetTransferServiceStopServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.StopServer',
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
      'x-amz-target': "'TransferService.StopServer'",
    }),
  ),
  sValidator('json', StopServerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
