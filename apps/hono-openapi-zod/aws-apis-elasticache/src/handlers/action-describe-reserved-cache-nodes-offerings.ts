import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ReservedCacheNodesOfferingMessageSchema,
  ReservedCacheNodesOfferingNotFoundFaultSchema,
} from '../components'

export const actionDescribeReservedCacheNodesOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedCacheNodesOfferings',
    describeRoute({
      operationId: 'GET_DescribeReservedCacheNodesOfferings',
      description: 'Lists available reserved cache node offerings.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodesOfferingMessageSchema) } },
        },
        '480': {
          description: 'ReservedCacheNodesOfferingNotFoundFault',
          content: {
            'text/xml': { schema: resolver(ReservedCacheNodesOfferingNotFoundFaultSchema) },
          },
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
        Action: z.literal('DescribeReservedCacheNodesOfferings'),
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
    '/#Action=DescribeReservedCacheNodesOfferings',
    describeRoute({
      operationId: 'POST_DescribeReservedCacheNodesOfferings',
      description: 'Lists available reserved cache node offerings.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReservedCacheNodesOfferingMessageSchema) } },
        },
        '480': {
          description: 'ReservedCacheNodesOfferingNotFoundFault',
          content: {
            'text/xml': { schema: resolver(ReservedCacheNodesOfferingNotFoundFaultSchema) },
          },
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
        Action: z.literal('DescribeReservedCacheNodesOfferings'),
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
