import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CheckDNSAvailabilityResultMessageSchema } from '../components'

export const actionCheckDnsAvailabilityHandler = new Hono()
  .get(
    '/#Action=CheckDNSAvailability',
    describeRoute({
      operationId: 'GET_CheckDNSAvailability',
      description: 'Checks if the specified CNAME is available.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CheckDNSAvailabilityResultMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        CNAMEPrefix: z.string().min(4).max(63),
        Action: z.literal('CheckDNSAvailability'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=CheckDNSAvailability',
    describeRoute({
      operationId: 'POST_CheckDNSAvailability',
      description: 'Checks if the specified CNAME is available.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CheckDNSAvailabilityResultMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CheckDNSAvailability'), Version: z.literal('2010-12-01') }),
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
