import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SubnetGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  DescribeSubnetGroupsResponseSchema,
  DescribeSubnetGroupsRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3DescribeSubnetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
  describeRoute({
    operationId: 'DescribeSubnetGroups',
    description:
      'Returns a list of subnet group descriptions. If a subnet group name is specified, the list will contain only the description of that group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSubnetGroupsResponseSchema) } },
      },
      '480': {
        description: 'SubnetGroupNotFoundFault',
        content: { 'application/json': { schema: resolver(SubnetGroupNotFoundFaultSchema) } },
      },
      '481': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AmazonDAXV3.DescribeSubnetGroups'),
    }),
  ),
  validator('json', DescribeSubnetGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
