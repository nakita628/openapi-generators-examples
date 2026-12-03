import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ClusterSubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Description: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: "'CreateClusterSubnetGroup'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'CreateClusterSubnetGroup'", Version: "'2012-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
