import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnsupportedOperationFaultSchema,
  UsageLimitSchema,
  InvalidUsageLimitFaultSchema,
  UsageLimitNotFoundFaultSchema,
} from '../components'

export const actionModifyUsageLimitHandler = new Hono()
  .get(
    '/#Action=ModifyUsageLimit',
    describeRoute({
      operationId: 'GET_ModifyUsageLimit',
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UsageLimitSchema) } },
        },
        '480': {
          description: 'InvalidUsageLimitFault',
          content: { 'text/xml': { schema: resolver(InvalidUsageLimitFaultSchema) } },
        },
        '481': {
          description: 'UsageLimitNotFoundFault',
          content: { 'text/xml': { schema: resolver(UsageLimitNotFoundFaultSchema) } },
        },
        '482': {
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
        'Amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'BreachAction?': "'log' | 'emit-metric' | 'disable'",
        Action: "'ModifyUsageLimit'",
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
    '/#Action=ModifyUsageLimit',
    describeRoute({
      operationId: 'POST_ModifyUsageLimit',
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UsageLimitSchema) } },
        },
        '480': {
          description: 'InvalidUsageLimitFault',
          content: { 'text/xml': { schema: resolver(InvalidUsageLimitFaultSchema) } },
        },
        '481': {
          description: 'UsageLimitNotFoundFault',
          content: { 'text/xml': { schema: resolver(UsageLimitNotFoundFaultSchema) } },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyUsageLimit'", Version: "'2012-12-01'" })),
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
