import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchGetResourceConfigRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceBatchGetResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig',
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
      'x-amz-target': "'StarlingDoveService.BatchGetResourceConfig'",
    }),
  ),
  sValidator('json', BatchGetResourceConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
