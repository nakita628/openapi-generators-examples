import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  StringSchema,
  InvalidClusterStateFaultSchema,
  ClusterSubnetGroupNotFoundFaultSchema,
  UnauthorizedOperationSchema,
  EndpointAccessSchema,
  AccessToClusterDeniedFaultSchema,
  EndpointsPerClusterLimitExceededFaultSchema,
  EndpointsPerAuthorizationLimitExceededFaultSchema,
  EndpointAlreadyExistsFaultSchema,
} from '../components'

export const actionCreateEndpointAccessHandler = new Hono()
  .get(
    '/#Action=CreateEndpointAccess',
    describeRoute({
      operationId: 'GET_CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EndpointAccessSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AccessToClusterDeniedFault',
          content: { 'text/xml': { schema: resolver(AccessToClusterDeniedFaultSchema) } },
        },
        '482': {
          description: 'EndpointsPerClusterLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(EndpointsPerClusterLimitExceededFaultSchema) },
          },
        },
        '483': {
          description: 'EndpointsPerAuthorizationLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(EndpointsPerAuthorizationLimitExceededFaultSchema) },
          },
        },
        '484': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
        '485': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
        '486': {
          description: 'EndpointAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(EndpointAlreadyExistsFaultSchema) } },
        },
        '487': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
        '488': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '489': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        ResourceOwner: z.string().max(2147483647).exactOptional(),
        EndpointName: z.string().max(2147483647),
        SubnetGroupName: z.string().max(2147483647),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateEndpointAccess'),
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
    '/#Action=CreateEndpointAccess',
    describeRoute({
      operationId: 'POST_CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EndpointAccessSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AccessToClusterDeniedFault',
          content: { 'text/xml': { schema: resolver(AccessToClusterDeniedFaultSchema) } },
        },
        '482': {
          description: 'EndpointsPerClusterLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(EndpointsPerClusterLimitExceededFaultSchema) },
          },
        },
        '483': {
          description: 'EndpointsPerAuthorizationLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(EndpointsPerAuthorizationLimitExceededFaultSchema) },
          },
        },
        '484': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
        '485': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
        '486': {
          description: 'EndpointAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(EndpointAlreadyExistsFaultSchema) } },
        },
        '487': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
        '488': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '489': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateEndpointAccess'), Version: z.literal('2012-12-01') }),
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
