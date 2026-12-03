import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listWebsiteAuthorizationProvidersHandler = new Hono().post(
  '/listWebsiteAuthorizationProviders',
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
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      NextToken: z
        .string()
        .regex(/[\w\-]+/)
        .min(1)
        .max(4096)
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({ description: 'The maximum number of results to be included in the next page.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
