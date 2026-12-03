import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  EndpointAuthorizationSchema,
  StringSchema,
  EndpointAuthorizationsPerClusterLimitExceededFaultSchema,
  EndpointAuthorizationAlreadyExistsFaultSchema,
  InvalidAuthorizationStateFaultSchema,
  InvalidClusterStateFaultSchema,
} from '../components'

export const actionAuthorizeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=AuthorizeEndpointAccess',
    describeRoute({
      operationId: 'GET_AuthorizeEndpointAccess',
      description: 'Grants access to a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EndpointAuthorizationSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'EndpointAuthorizationsPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(EndpointAuthorizationsPerClusterLimitExceededFaultSchema),
            },
          },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
        '483': {
          description: 'EndpointAuthorizationAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(EndpointAuthorizationAlreadyExistsFaultSchema) },
          },
        },
        '484': {
          description: 'InvalidAuthorizationStateFault',
          content: { 'text/xml': { schema: resolver(InvalidAuthorizationStateFaultSchema) } },
        },
        '485': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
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
        Account: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: "'AuthorizeEndpointAccess'",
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
    '/#Action=AuthorizeEndpointAccess',
    describeRoute({
      operationId: 'POST_AuthorizeEndpointAccess',
      description: 'Grants access to a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EndpointAuthorizationSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'EndpointAuthorizationsPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(EndpointAuthorizationsPerClusterLimitExceededFaultSchema),
            },
          },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
        '483': {
          description: 'EndpointAuthorizationAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(EndpointAuthorizationAlreadyExistsFaultSchema) },
          },
        },
        '484': {
          description: 'InvalidAuthorizationStateFault',
          content: { 'text/xml': { schema: resolver(InvalidAuthorizationStateFaultSchema) } },
        },
        '485': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'AuthorizeEndpointAccess'", Version: "'2012-12-01'" })),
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
