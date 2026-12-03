import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateLongTermPricingRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateLongTermPricingHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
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
        'x-amz-target': "'AWSIESnowballJobManagementService.UpdateLongTermPricing'",
      }),
    ),
    sValidator('json', UpdateLongTermPricingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
