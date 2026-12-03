import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  BatchGetProjectsOutputSchema,
  BatchGetProjectsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006BatchGetProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetProjects',
  describeRoute({
    operationId: 'BatchGetProjects',
    description: 'Gets information about one or more build projects.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetProjectsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.BatchGetProjects'),
    }),
  ),
  validator('json', BatchGetProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
