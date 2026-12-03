import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Account: z.string().max(2147483647),
        VpcIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('AuthorizeEndpointAccess'),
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
      z.object({ Action: z.literal('AuthorizeEndpointAccess'), Version: z.literal('2012-12-01') }),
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
