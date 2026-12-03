import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GlobalClusterNotFoundFaultSchema, GlobalClustersMessageSchema } from '../components'

export const actionDescribeGlobalClustersHandler = new Hono()
  .get(
    '/#Action=DescribeGlobalClusters',
    describeRoute({
      operationId: 'GET_DescribeGlobalClusters',
      description:
        'Returns information about Neptune global database clusters. This API supports pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GlobalClustersMessageSchema) } },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        GlobalClusterIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        ),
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
        Action: v.literal('DescribeGlobalClusters'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=DescribeGlobalClusters',
    describeRoute({
      operationId: 'POST_DescribeGlobalClusters',
      description:
        'Returns information about Neptune global database clusters. This API supports pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GlobalClustersMessageSchema) } },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeGlobalClusters'),
        Version: v.literal('2014-10-31'),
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
