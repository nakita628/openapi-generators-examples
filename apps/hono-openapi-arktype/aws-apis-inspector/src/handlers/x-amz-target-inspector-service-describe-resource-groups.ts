import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'InspectorService.DescribeResourceGroups'",
    }),
  ),
  validator('json', DescribeResourceGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
