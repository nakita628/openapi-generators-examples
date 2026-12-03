import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeConnectClientAddIns'",
    }),
  ),
  validator('json', DescribeConnectClientAddInsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
