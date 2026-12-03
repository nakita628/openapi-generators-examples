import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ParameterGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteClusterParameterGroup'),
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
      v.object({
        Action: v.literal('DeleteClusterParameterGroup'),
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
