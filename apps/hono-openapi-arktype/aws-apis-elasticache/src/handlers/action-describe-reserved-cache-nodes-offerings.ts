import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'ReservedCacheNodesOfferingId?': 'string',
        'CacheNodeType?': 'string',
        'Duration?': 'string',
        'ProductDescription?': 'string',
        'OfferingType?': 'string',
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': 'string',
        Action: "'DescribeReservedCacheNodesOfferings'",
        Version: "'2015-02-02'",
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
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeReservedCacheNodesOfferings'",
        Version: "'2015-02-02'",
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
