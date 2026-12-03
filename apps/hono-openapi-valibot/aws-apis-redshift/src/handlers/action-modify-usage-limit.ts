import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        UsageLimitId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        BreachAction: v.optional(v.picklist(['log', 'emit-metric', 'disable'])),
        Action: v.literal('ModifyUsageLimit'),
        Version: v.literal('2012-12-01'),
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
    validator(
      'query',
      v.object({ Action: v.literal('ModifyUsageLimit'), Version: v.literal('2012-12-01') }),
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
