import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AcceleratorTypeNameSchema } from '../components'

export const describeAcceleratorOfferingsHandler = new Hono().post(
  '/describe-accelerator-offerings',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      locationType: z
        .enum(['region', 'availability-zone', 'availability-zone-id'])
        .meta({
          description:
            ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
        }),
      acceleratorTypes: z
        .array(AcceleratorTypeNameSchema)
        .min(0)
        .max(100)
        .meta({ description: ' The list of accelerator types to describe. ' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
