import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AcceleratorTypeNameSchema } from '../components'

export const describeAcceleratorOfferingsHandler = new Hono().post(
  '/describe-accelerator-offerings',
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
    }),
  ),
  sValidator(
    'json',
    type({
      locationType: type("'region' | 'availability-zone' | 'availability-zone-id'").describe(
        ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
      ),
      'acceleratorTypes?': type(type(AcceleratorTypeNameSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(' The list of accelerator types to describe. '),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
