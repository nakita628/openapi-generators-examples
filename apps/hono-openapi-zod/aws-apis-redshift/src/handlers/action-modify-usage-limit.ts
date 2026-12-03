import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        UsageLimitId: z.string().max(2147483647),
        Amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
        Action: z.literal('ModifyUsageLimit'),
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
      z.object({ Action: z.literal('ModifyUsageLimit'), Version: z.literal('2012-12-01') }),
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
