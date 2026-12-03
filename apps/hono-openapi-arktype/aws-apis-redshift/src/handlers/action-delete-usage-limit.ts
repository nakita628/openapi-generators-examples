import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        UsageLimitId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteUsageLimit'",
        Version: "'2012-12-01'",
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
    validator('query', type({ Action: "'DeleteUsageLimit'", Version: "'2012-12-01'" })),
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
