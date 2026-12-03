import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ResourceOwner?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        EndpointName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: "'CreateEndpointAccess'",
        Version: "'2012-12-01'",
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
    validator('query', type({ Action: "'CreateEndpointAccess'", Version: "'2012-12-01'" })),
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
