import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ClusterSecurityGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        CIDRIP: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EC2SecurityGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EC2SecurityGroupOwnerId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('RevokeClusterSecurityGroupIngress'),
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
      v.object({
        Action: v.literal('RevokeClusterSecurityGroupIngress'),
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
