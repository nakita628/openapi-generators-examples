import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateClusterSecurityGroupResultSchema,
  ClusterSecurityGroupAlreadyExistsFaultSchema,
  ClusterSecurityGroupQuotaExceededFaultSchema,
} from '../components'

export const actionCreateClusterSecurityGroupHandler = new Hono()
  .get(
    '/#Action=CreateClusterSecurityGroup',
    describeRoute({
      operationId: 'GET_CreateClusterSecurityGroup',
      description:
        '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClusterSecurityGroupResultSchema) } },
        },
        '480': {
          description: 'ClusterSecurityGroupAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(ClusterSecurityGroupAlreadyExistsFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterSecurityGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(ClusterSecurityGroupQuotaExceededFaultSchema) },
          },
        },
        '482': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '483': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateClusterSecurityGroup'),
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
    '/#Action=CreateClusterSecurityGroup',
    describeRoute({
      operationId: 'POST_CreateClusterSecurityGroup',
      description:
        '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClusterSecurityGroupResultSchema) } },
        },
        '480': {
          description: 'ClusterSecurityGroupAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(ClusterSecurityGroupAlreadyExistsFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterSecurityGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(ClusterSecurityGroupQuotaExceededFaultSchema) },
          },
        },
        '482': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '483': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('CreateClusterSecurityGroup'),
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
