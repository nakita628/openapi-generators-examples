import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterSubnetGroupNotFoundFaultSchema,
  InvalidClusterSubnetGroupStateFaultSchema,
  InvalidClusterSubnetStateFaultSchema,
} from '../components'

export const actionDeleteClusterSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteClusterSubnetGroup',
    describeRoute({
      operationId: 'GET_DeleteClusterSubnetGroup',
      description: 'Deletes the specified cluster subnet group.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetGroupStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterSubnetStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetStateFaultSchema) } },
        },
        '482': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterSubnetGroup'),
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
    '/#Action=DeleteClusterSubnetGroup',
    describeRoute({
      operationId: 'POST_DeleteClusterSubnetGroup',
      description: 'Deletes the specified cluster subnet group.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetGroupStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterSubnetStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetStateFaultSchema) } },
        },
        '482': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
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
