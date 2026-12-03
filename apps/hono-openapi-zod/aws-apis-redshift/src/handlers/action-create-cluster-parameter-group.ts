import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateClusterParameterGroupResultSchema,
  ClusterParameterGroupQuotaExceededFaultSchema,
  ClusterParameterGroupAlreadyExistsFaultSchema,
} from '../components'

export const actionCreateClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=CreateClusterParameterGroup',
    describeRoute({
      operationId: 'GET_CreateClusterParameterGroup',
      description:
        '<p>Creates an Amazon Redshift parameter group.</p> <p>Creating parameter groups is independent of creating clusters. You can associate a cluster with a parameter group when you create the cluster. You can also associate an existing cluster with a parameter group after the cluster is created by using <a>ModifyCluster</a>. </p> <p>Parameters in the parameter group define specific behavior that applies to the databases you create on the cluster. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClusterParameterGroupResultSchema) } },
        },
        '480': {
          description: 'ClusterParameterGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(ClusterParameterGroupQuotaExceededFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterParameterGroupAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(ClusterParameterGroupAlreadyExistsFaultSchema) },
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
        ParameterGroupName: z.string().max(2147483647),
        ParameterGroupFamily: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateClusterParameterGroup'),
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
    '/#Action=CreateClusterParameterGroup',
    describeRoute({
      operationId: 'POST_CreateClusterParameterGroup',
      description:
        '<p>Creates an Amazon Redshift parameter group.</p> <p>Creating parameter groups is independent of creating clusters. You can associate a cluster with a parameter group when you create the cluster. You can also associate an existing cluster with a parameter group after the cluster is created by using <a>ModifyCluster</a>. </p> <p>Parameters in the parameter group define specific behavior that applies to the databases you create on the cluster. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClusterParameterGroupResultSchema) } },
        },
        '480': {
          description: 'ClusterParameterGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(ClusterParameterGroupQuotaExceededFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterParameterGroupAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(ClusterParameterGroupAlreadyExistsFaultSchema) },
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
        Action: z.literal('CreateClusterParameterGroup'),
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
