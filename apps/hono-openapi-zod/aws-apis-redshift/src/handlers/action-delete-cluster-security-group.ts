import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterSecurityGroupNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
} from '../components'

export const actionDeleteClusterSecurityGroupHandler = new Hono()
  .get(
    '/#Action=DeleteClusterSecurityGroup',
    describeRoute({
      operationId: 'GET_DeleteClusterSecurityGroup',
      description:
        '<p>Deletes an Amazon Redshift security group.</p> <note> <p>You cannot delete a security group that is associated with any clusters. You cannot delete the default security group.</p> </note> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSecurityGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterSecurityGroup'),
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
    '/#Action=DeleteClusterSecurityGroup',
    describeRoute({
      operationId: 'POST_DeleteClusterSecurityGroup',
      description:
        '<p>Deletes an Amazon Redshift security group.</p> <note> <p>You cannot delete a security group that is associated with any clusters. You cannot delete the default security group.</p> </note> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSecurityGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteClusterSecurityGroup'),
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
