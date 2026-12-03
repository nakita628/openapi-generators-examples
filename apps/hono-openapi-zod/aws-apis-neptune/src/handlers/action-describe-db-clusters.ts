import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DBClusterNotFoundFaultSchema, StringSchema, DBClusterMessageSchema } from '../components'

export const actionDescribeDbClustersHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusters',
    describeRoute({
      operationId: 'GET_DescribeDBClusters',
      description:
        '<p>Returns information about provisioned DB clusters, and supports pagination.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterMessageSchema) } },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBClusterIdentifier: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    Name: z.intersection(
                      StringSchema,
                      z.any().meta({ description: 'This parameter is not currently supported.' }),
                    ),
                    Values: z.intersection(
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.intersection(StringSchema, z.any())),
                      ),
                      z.any().meta({ description: 'This parameter is not currently supported.' }),
                    ),
                  })
                  .meta({ description: 'This type is not currently supported.' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusters'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=DescribeDBClusters',
    describeRoute({
      operationId: 'POST_DescribeDBClusters',
      description:
        '<p>Returns information about provisioned DB clusters, and supports pagination.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterMessageSchema) } },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusters'),
        Version: z.literal('2014-10-31'),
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
