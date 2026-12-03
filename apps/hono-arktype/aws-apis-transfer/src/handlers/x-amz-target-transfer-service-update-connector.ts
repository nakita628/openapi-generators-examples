import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateConnectorRequestSchema } from '../components'

export const xAmzTargetTransferServiceUpdateConnectorHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateConnector',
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
      'x-amz-target': "'TransferService.UpdateConnector'",
    }),
  ),
  sValidator('json', UpdateConnectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
