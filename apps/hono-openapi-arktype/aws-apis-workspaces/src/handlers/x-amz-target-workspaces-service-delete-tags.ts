import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  DeleteTagsResultSchema,
  DeleteTagsRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteTags',
  describeRoute({
    operationId: 'DeleteTags',
    description: 'Deletes the specified tags from the specified WorkSpaces resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTagsResultSchema) } },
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
      'x-amz-target': "'WorkspacesService.DeleteTags'",
    }),
  ),
  validator('json', DeleteTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
