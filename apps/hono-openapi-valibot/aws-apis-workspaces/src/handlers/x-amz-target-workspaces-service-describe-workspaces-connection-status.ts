import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkspacesService.DescribeWorkspacesConnectionStatus'),
    }),
  ),
  validator('json', DescribeWorkspacesConnectionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
