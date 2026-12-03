import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopBuildOutputSchema,
  StopBuildInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006StopBuildHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StopBuild',
  describeRoute({
    operationId: 'StopBuild',
    description: 'Attempts to stop running a build.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopBuildOutputSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.StopBuild'),
    }),
  ),
  validator('json', StopBuildInputSchema),
  (c) => { throw new Error('Not implemented') },
)
