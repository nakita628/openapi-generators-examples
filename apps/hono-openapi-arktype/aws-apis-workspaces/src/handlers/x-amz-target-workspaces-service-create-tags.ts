import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  CreateTagsResultSchema,
  CreateTagsRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceCreateTagsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateTags',
  describeRoute({
    operationId: 'CreateTags',
    description: 'Creates the specified tags for the specified WorkSpaces resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateTagsResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '482': {
        description: 'ResourceLimitExceededException',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) } },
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
      'x-amz-target': "'WorkspacesService.CreateTags'",
    }),
  ),
  validator('json', CreateTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
