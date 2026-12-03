import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteAnomalyMonitorRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceDeleteAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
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
      'x-amz-target': "'AWSInsightsIndexService.DeleteAnomalyMonitor'",
    }),
  ),
  sValidator('json', DeleteAnomalyMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
