import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkspacesService.CreateTags'),
    }),
  ),
  validator('json', CreateTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
