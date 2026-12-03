import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  DescribeClientPropertiesResultSchema,
  DescribeClientPropertiesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeClientPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeClientProperties',
  describeRoute({
    operationId: 'DescribeClientProperties',
    description: 'Retrieves a list that describes one or more specified Amazon WorkSpaces clients.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeClientPropertiesResultSchema) } },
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
      'x-amz-target': "'WorkspacesService.DescribeClientProperties'",
    }),
  ),
  validator('json', DescribeClientPropertiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
