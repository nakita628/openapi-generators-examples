import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const realtimeContactAnalysisHandler = new Hono().post(
  '/realtime-contact-analysis/analysis-segments',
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
    }),
  ),
  sValidator(
    'json',
    z.object({
      InstanceId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: 'The identifier of the Amazon Connect instance.' }),
      ContactId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: 'The identifier of the contact.' }),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximimum number of results to return per page.' })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(131070)
        .meta({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
