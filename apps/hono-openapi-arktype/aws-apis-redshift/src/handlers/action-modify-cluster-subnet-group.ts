import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  DependentServiceRequestThrottlingFaultSchema,
  ClusterSubnetGroupNotFoundFaultSchema,
  InvalidSubnetSchema,
  UnauthorizedOperationSchema,
  ClusterSubnetQuotaExceededFaultSchema,
  ModifyClusterSubnetGroupResultSchema,
  SubnetAlreadyInUseSchema,
} from '../components'

export const actionModifyClusterSubnetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyClusterSubnetGroup',
    describeRoute({
      operationId: 'GET_ModifyClusterSubnetGroup',
      description:
        'Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClusterSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ClusterSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'SubnetAlreadyInUse',
          content: { 'text/xml': { schema: resolver(SubnetAlreadyInUseSchema) } },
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
        'Description?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: "'ModifyClusterSubnetGroup'",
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
    '/#Action=ModifyClusterSubnetGroup',
    describeRoute({
      operationId: 'POST_ModifyClusterSubnetGroup',
      description:
        'Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClusterSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ClusterSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'SubnetAlreadyInUse',
          content: { 'text/xml': { schema: resolver(SubnetAlreadyInUseSchema) } },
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
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyClusterSubnetGroup'", Version: "'2012-12-01'" })),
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
