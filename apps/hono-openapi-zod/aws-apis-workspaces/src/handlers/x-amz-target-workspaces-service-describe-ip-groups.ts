import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.DescribeIpGroups'),
    }),
  ),
  validator('json', DescribeIpGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
