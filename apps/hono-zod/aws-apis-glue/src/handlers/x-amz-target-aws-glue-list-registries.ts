import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListRegistriesInputSchema } from '../components'

export const xAmzTargetAwsGlueListRegistriesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListRegistries',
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
      'x-amz-target': z.literal('AWSGlue.ListRegistries'),
    }),
  ),
  sValidator('json', ListRegistriesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
