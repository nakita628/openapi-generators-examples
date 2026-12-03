import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  EndpointAuthorizationSchema,
  StringSchema,
  InvalidAuthorizationStateFaultSchema,
  InvalidClusterStateFaultSchema,
  InvalidEndpointStateFaultSchema,
  EndpointNotFoundFaultSchema,
  EndpointAuthorizationNotFoundFaultSchema,
} from '../components'

export const actionRevokeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=RevokeEndpointAccess',
    describeRoute({
      operationId: 'GET_RevokeEndpointAccess',
      description: 'Revokes access to a cluster.',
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
          description: 'InvalidEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidEndpointStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(EndpointNotFoundFaultSchema) } },
        },
        '484': {
          description: 'EndpointAuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(EndpointAuthorizationNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InvalidAuthorizationStateFault',
          content: { 'text/xml': { schema: resolver(InvalidAuthorizationStateFaultSchema) } },
        },
        '486': {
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
        'Account?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'RevokeEndpointAccess'",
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
    '/#Action=RevokeEndpointAccess',
    describeRoute({
      operationId: 'POST_RevokeEndpointAccess',
      description: 'Revokes access to a cluster.',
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
          description: 'InvalidEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidEndpointStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(EndpointNotFoundFaultSchema) } },
        },
        '484': {
          description: 'EndpointAuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(EndpointAuthorizationNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InvalidAuthorizationStateFault',
          content: { 'text/xml': { schema: resolver(InvalidAuthorizationStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'RevokeEndpointAccess'", Version: "'2012-12-01'" })),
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
