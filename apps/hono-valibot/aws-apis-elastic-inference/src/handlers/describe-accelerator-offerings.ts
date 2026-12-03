import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AcceleratorTypeNameSchema } from '../components'

export const describeAcceleratorOfferingsHandler = new Hono().post(
  '/describe-accelerator-offerings',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      locationType: v.pipe(
        v.picklist(['region', 'availability-zone', 'availability-zone-id']),
        v.description(
          ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
        ),
      ),
      acceleratorTypes: v.optional(
        v.pipe(
          v.pipe(v.array(AcceleratorTypeNameSchema), v.minLength(0), v.maxLength(100)),
          v.description(' The list of accelerator types to describe. '),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
