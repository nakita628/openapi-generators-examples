import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Account: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        VpcIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Action: v.literal('AuthorizeEndpointAccess'),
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
    validator(
      'query',
      v.object({ Action: v.literal('AuthorizeEndpointAccess'), Version: v.literal('2012-12-01') }),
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
