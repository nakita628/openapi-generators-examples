import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListTagsForProjectResultSchema,
  ListTagsForProjectRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419ListTagsForProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
  describeRoute({
    operationId: 'ListTagsForProject',
    description: 'Gets the tags for a project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForProjectResultSchema) } },
      },
      '480': {
        description: 'ProjectNotFoundException',
        content: { 'application/json': { schema: resolver(ProjectNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeStar_20170419.ListTagsForProject'),
    }),
  ),
  validator('json', ListTagsForProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
