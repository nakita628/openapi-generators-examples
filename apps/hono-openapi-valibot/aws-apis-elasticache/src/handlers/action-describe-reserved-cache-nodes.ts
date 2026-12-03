import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ReservedCacheNodeNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ReservedCacheNodeMessageSchema,
} from '../components'

export const actionDescribeReservedCacheNodesHandler = new Hono()
  .get(
    '/#Action=DescribeReservedCacheNodes',
    describeRoute({
      operationId: 'GET_DescribeReservedCacheNodes',
      description:
        'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodeMessageSchema) } },
        },
        '480': {
          description: 'ReservedCacheNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodeNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ReservedCacheNodeId: v.optional(v.string()),
        ReservedCacheNodesOfferingId: v.optional(v.string()),
        CacheNodeType: v.optional(v.string()),
        Duration: v.optional(v.string()),
        ProductDescription: v.optional(v.string()),
        OfferingType: v.optional(v.string()),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeReservedCacheNodes'),
        Version: v.literal('2015-02-02'),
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
    '/#Action=DescribeReservedCacheNodes',
    describeRoute({
      operationId: 'POST_DescribeReservedCacheNodes',
      description:
        'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodeMessageSchema) } },
        },
        '480': {
          description: 'ReservedCacheNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodeNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeReservedCacheNodes'),
        Version: v.literal('2015-02-02'),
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
