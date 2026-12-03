import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ListSharedProjectsOutputSchema,
  ListSharedProjectsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListSharedProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListSharedProjects',
  describeRoute({
    operationId: 'ListSharedProjects',
    description:
      ' Gets a list of projects that are shared with other Amazon Web Services accounts or users. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSharedProjectsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('CodeBuild_20161006.ListSharedProjects'),
    }),
  ),
  validator('json', ListSharedProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
