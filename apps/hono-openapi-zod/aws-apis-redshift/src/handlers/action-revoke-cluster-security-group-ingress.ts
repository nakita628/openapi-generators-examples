import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterSecurityGroupNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  RevokeClusterSecurityGroupIngressResultSchema,
  AuthorizationNotFoundFaultSchema,
} from '../components'

export const actionRevokeClusterSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeClusterSecurityGroupIngress',
    describeRoute({
      operationId: 'GET_RevokeClusterSecurityGroupIngress',
      description:
        'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RevokeClusterSecurityGroupIngressResultSchema) },
          },
        },
        '480': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSecurityGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        CIDRIP: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupName: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupOwnerId: z.string().max(2147483647).exactOptional(),
        Action: z.literal('RevokeClusterSecurityGroupIngress'),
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
    '/#Action=RevokeClusterSecurityGroupIngress',
    describeRoute({
      operationId: 'POST_RevokeClusterSecurityGroupIngress',
      description:
        'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RevokeClusterSecurityGroupIngressResultSchema) },
          },
        },
        '480': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSecurityGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('RevokeClusterSecurityGroupIngress'),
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
