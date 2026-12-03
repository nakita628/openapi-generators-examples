import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ReservedCacheNodeId: z.string().exactOptional(),
        ReservedCacheNodesOfferingId: z.string().exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        Duration: z.string().exactOptional(),
        ProductDescription: z.string().exactOptional(),
        OfferingType: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedCacheNodes'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedCacheNodes'),
        Version: z.literal('2015-02-02'),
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
