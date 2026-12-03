import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  InvalidClusterStateFaultSchema,
  EndpointAccessSchema,
  InvalidEndpointStateFaultSchema,
  EndpointNotFoundFaultSchema,
} from '../components'

export const actionDeleteEndpointAccessHandler = new Hono()
  .get(
    '/#Action=DeleteEndpointAccess',
    describeRoute({
      operationId: 'GET_DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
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
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        EndpointName: z.string().max(2147483647),
        Action: z.literal('DeleteEndpointAccess'),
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
    '/#Action=DeleteEndpointAccess',
    describeRoute({
      operationId: 'POST_DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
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
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteEndpointAccess'), Version: z.literal('2012-12-01') }),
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
