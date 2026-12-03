import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDimensionValuesRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetDimensionValuesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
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
      'x-amz-target': "'AWSInsightsIndexService.GetDimensionValues'",
    }),
  ),
  sValidator('json', GetDimensionValuesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
