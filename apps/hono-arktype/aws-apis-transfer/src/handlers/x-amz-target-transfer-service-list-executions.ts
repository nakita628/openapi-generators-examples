import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListExecutionsRequestSchema } from '../components'

export const xAmzTargetTransferServiceListExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListExecutions',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'TransferService.ListExecutions'",
    }),
  ),
  sValidator('json', ListExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
