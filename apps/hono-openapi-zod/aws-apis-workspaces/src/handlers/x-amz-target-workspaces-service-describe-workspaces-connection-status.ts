import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValuesExceptionSchema,
  DescribeWorkspacesConnectionStatusResultSchema,
  DescribeWorkspacesConnectionStatusRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
  describeRoute({
    operationId: 'DescribeWorkspacesConnectionStatus',
    description: 'Describes the connection status of the specified WorkSpaces.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeWorkspacesConnectionStatusResultSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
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
      'x-amz-target': z.literal('WorkspacesService.DescribeWorkspacesConnectionStatus'),
    }),
  ),
  validator('json', DescribeWorkspacesConnectionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
