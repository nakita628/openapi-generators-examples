import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListResourcesResultSchema,
  ListResourcesRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419ListResourcesHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListResources',
  describeRoute({
    operationId: 'ListResources',
    description: 'Lists resources associated with a project in AWS CodeStar.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListResourcesResultSchema) } },
      },
      '480': {
        description: 'ProjectNotFoundException',
        content: { 'application/json': { schema: resolver(ProjectNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeStar_20170419.ListResources'),
    }),
  ),
  validator('json', ListResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
