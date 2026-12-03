import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  DescribeIpGroupsResultSchema,
  DescribeIpGroupsRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeIpGroupsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeIpGroups',
  describeRoute({
    operationId: 'DescribeIpGroups',
    description: 'Describes one or more of your IP access control groups.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeIpGroupsResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': "'WorkspacesService.DescribeIpGroups'",
    }),
  ),
  validator('json', DescribeIpGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
