import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        CNAMEPrefix: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63)),
        Action: v.literal('CheckDNSAvailability'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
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
      v.object({ Action: v.literal('CheckDNSAvailability'), Version: v.literal('2010-12-01') }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
