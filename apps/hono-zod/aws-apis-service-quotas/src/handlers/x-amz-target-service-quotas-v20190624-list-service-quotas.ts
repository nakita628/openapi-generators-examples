import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListServiceQuotasRequestSchema } from '../components'

export const xAmzTargetServiceQuotasV20190624ListServiceQuotasHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('ServiceQuotasV20190624.ListServiceQuotas'),
    }),
  ),
  sValidator('json', ListServiceQuotasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
