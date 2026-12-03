import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchCheckLayerAvailabilityRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability',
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
      'x-amz-target': "'SpencerFrontendService.BatchCheckLayerAvailability'",
    }),
  ),
  sValidator('json', BatchCheckLayerAvailabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
