import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnsupportedOperationFaultSchema, UsageLimitNotFoundFaultSchema } from '../components'

export const actionDeleteUsageLimitHandler = new Hono()
  .get(
    '/#Action=DeleteUsageLimit',
    describeRoute({
      operationId: 'GET_DeleteUsageLimit',
      description: 'Deletes a usage limit from a cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'UsageLimitNotFoundFault',
          content: { 'text/xml': { schema: resolver(UsageLimitNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        UsageLimitId: z.string().max(2147483647),
        Action: z.literal('DeleteUsageLimit'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteUsageLimit',
    describeRoute({
      operationId: 'POST_DeleteUsageLimit',
      description: 'Deletes a usage limit from a cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'UsageLimitNotFoundFault',
          content: { 'text/xml': { schema: resolver(UsageLimitNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteUsageLimit'), Version: z.literal('2012-12-01') }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
