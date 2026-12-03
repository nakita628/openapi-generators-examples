import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ListProjectsResultSchema,
  ListProjectsRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetCodeStar20170419ListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListProjects',
  describeRoute({
    operationId: 'ListProjects',
    description: 'Lists all projects in AWS CodeStar associated with your AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListProjectsResultSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('CodeStar_20170419.ListProjects'),
    }),
  ),
  validator('json', ListProjectsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
