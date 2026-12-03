import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetSavingsPlansUtilizationDetailsRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansUtilizationDetailsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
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
        'x-amz-target': "'AWSInsightsIndexService.GetSavingsPlansUtilizationDetails'",
      }),
    ),
    sValidator('json', GetSavingsPlansUtilizationDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
