import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ResourceOwner: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EndpointName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateEndpointAccess'),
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
      v.object({ Action: v.literal('CreateEndpointAccess'), Version: v.literal('2012-12-01') }),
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
