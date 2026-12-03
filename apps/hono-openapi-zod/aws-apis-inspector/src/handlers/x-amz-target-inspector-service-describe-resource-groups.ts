import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  DescribeResourceGroupsResponseSchema,
  DescribeResourceGroupsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeResourceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeResourceGroups',
  describeRoute({
    operationId: 'DescribeResourceGroups',
    description:
      'Describes the resource groups that are specified by the ARNs of the resource groups.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeResourceGroupsResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': z.literal('InspectorService.DescribeResourceGroups'),
    }),
  ),
  validator('json', DescribeResourceGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
