import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getResourcePoliciesResourceArnHandler = new Hono().post(
  '/getResourcePolicies#resourceArn',
  sValidator(
    'query',
    z.object({
      resourceArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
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
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            'The maximum number of resource policies to display for each page of results.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2000)
        .meta({ description: 'The pagination token to continue to the next page of results.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
