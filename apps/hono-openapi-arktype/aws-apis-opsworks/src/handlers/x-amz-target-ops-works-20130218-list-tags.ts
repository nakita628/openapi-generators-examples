import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListTagsResultSchema,
  ListTagsRequestSchema,
} from '../components'

export const xAmzTargetOpsWorks20130218ListTagsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.ListTags',
  describeRoute({
    operationId: 'ListTags',
    description: 'Returns a list of tags that are applied to the specified stack or layer.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsResultSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'OpsWorks_20130218.ListTags'",
    }),
  ),
  validator('json', ListTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
