import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAnomalyMonitorRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceCreateAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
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
      'x-amz-target': "'AWSInsightsIndexService.CreateAnomalyMonitor'",
    }),
  ),
  sValidator('json', CreateAnomalyMonitorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
