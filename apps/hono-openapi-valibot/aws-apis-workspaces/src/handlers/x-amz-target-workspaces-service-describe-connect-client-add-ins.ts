import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  DescribeConnectClientAddInsResultSchema,
  DescribeConnectClientAddInsRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeConnectClientAddInsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns',
  describeRoute({
    operationId: 'DescribeConnectClientAddIns',
    description: 'Retrieves a list of Amazon Connect client add-ins that have been created.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeConnectClientAddInsResultSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkspacesService.DescribeConnectClientAddIns'),
    }),
  ),
  validator('json', DescribeConnectClientAddInsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
