import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  CreateProjectOutputSchema,
  CreateProjectInputSchema,
  ResourceAlreadyExistsExceptionSchema,
  AccountLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006CreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.CreateProject',
  describeRoute({
    operationId: 'CreateProject',
    description: 'Creates a build project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateProjectOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'AccountLimitExceededException',
        content: { 'application/json': { schema: resolver(AccountLimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.CreateProject'),
    }),
  ),
  validator('json', CreateProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
