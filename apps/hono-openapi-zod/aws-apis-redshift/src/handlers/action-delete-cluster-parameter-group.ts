import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterParameterGroupNotFoundFaultSchema,
  InvalidClusterParameterGroupStateFaultSchema,
} from '../components'

export const actionDeleteClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=DeleteClusterParameterGroup',
    describeRoute({
      operationId: 'GET_DeleteClusterParameterGroup',
      description:
        '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterParameterGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterParameterGroupStateFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterParameterGroup'),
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
    '/#Action=DeleteClusterParameterGroup',
    describeRoute({
      operationId: 'POST_DeleteClusterParameterGroup',
      description:
        '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterParameterGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterParameterGroupStateFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteClusterParameterGroup'),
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
