import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDimensionKeyDetailsRequestSchema } from '../components'

export const xAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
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
      'x-amz-target': "'PerformanceInsightsv20180227.GetDimensionKeyDetails'",
    }),
  ),
  sValidator('json', GetDimensionKeyDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
