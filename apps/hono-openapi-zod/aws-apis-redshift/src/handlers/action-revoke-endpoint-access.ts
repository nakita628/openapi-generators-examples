import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Account: z.string().max(2147483647).exactOptional(),
        VpcIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Force: z.stringbool().exactOptional(),
        Action: z.literal('RevokeEndpointAccess'),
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
    validator(
      'query',
      z.object({ Action: z.literal('RevokeEndpointAccess'), Version: z.literal('2012-12-01') }),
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
