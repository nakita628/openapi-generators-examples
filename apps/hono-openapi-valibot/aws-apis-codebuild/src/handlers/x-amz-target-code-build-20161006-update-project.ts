import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateProjectOutputSchema,
  UpdateProjectInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006UpdateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.UpdateProject',
  describeRoute({
    operationId: 'UpdateProject',
    description: 'Changes the settings of a build project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateProjectOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.UpdateProject'),
    }),
  ),
  validator('json', UpdateProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
