import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  DependentServiceRequestThrottlingFaultSchema,
  TagSchema,
  InvalidSubnetSchema,
  UnauthorizedOperationSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateClusterSubnetGroupResultSchema,
  ClusterSubnetGroupAlreadyExistsFaultSchema,
  ClusterSubnetGroupQuotaExceededFaultSchema,
  ClusterSubnetQuotaExceededFaultSchema,
} from '../components'

export const actionCreateClusterSubnetGroupHandler = new Hono()
  .get(
    '/#Action=CreateClusterSubnetGroup',
    describeRoute({
      operationId: 'GET_CreateClusterSubnetGroup',
      description:
        '<p>Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group.</p> <p> For information about subnet groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-cluster-subnet-groups.html">Amazon Redshift Cluster Subnet Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClusterSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'ClusterSubnetGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'ClusterSubnetGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'ClusterSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '484': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '485': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '486': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
        '487': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        SubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateClusterSubnetGroup'),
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
    '/#Action=CreateClusterSubnetGroup',
    describeRoute({
      operationId: 'POST_CreateClusterSubnetGroup',
      description:
        '<p>Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group.</p> <p> For information about subnet groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-cluster-subnet-groups.html">Amazon Redshift Cluster Subnet Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClusterSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'ClusterSubnetGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'ClusterSubnetGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'ClusterSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '484': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '485': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '486': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
        '487': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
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
