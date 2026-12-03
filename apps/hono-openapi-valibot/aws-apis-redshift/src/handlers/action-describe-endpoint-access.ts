import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  EndpointNotFoundFaultSchema,
  EndpointAccessListSchema,
} from '../components'

export const actionDescribeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=DescribeEndpointAccess',
    describeRoute({
      operationId: 'GET_DescribeEndpointAccess',
      description: 'Describes a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EndpointAccessListSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '482': {
          description: 'EndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(EndpointNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ResourceOwner: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EndpointName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        VpcId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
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
        Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('DescribeEndpointAccess'),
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
    '/#Action=DescribeEndpointAccess',
    describeRoute({
      operationId: 'POST_DescribeEndpointAccess',
      description: 'Describes a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EndpointAccessListSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '482': {
          description: 'EndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(EndpointNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEndpointAccess'),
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
