import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        CNAMEPrefix: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Action: "'CheckDNSAvailability'",
        Version: "'2010-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'CheckDNSAvailability'", Version: "'2010-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
