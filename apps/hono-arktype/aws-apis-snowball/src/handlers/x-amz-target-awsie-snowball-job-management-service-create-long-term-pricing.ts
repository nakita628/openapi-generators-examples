import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLongTermPricingRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateLongTermPricingHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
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
        'x-amz-target': "'AWSIESnowballJobManagementService.CreateLongTermPricing'",
      }),
    ),
    sValidator('json', CreateLongTermPricingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
