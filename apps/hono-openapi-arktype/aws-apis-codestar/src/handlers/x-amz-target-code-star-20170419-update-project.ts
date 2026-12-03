import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  UpdateProjectResultSchema,
  UpdateProjectRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419UpdateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.UpdateProject',
  describeRoute({
    operationId: 'UpdateProject',
    description: 'Updates a project in AWS CodeStar.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateProjectResultSchema) } },
      },
      '480': {
        description: 'ProjectNotFoundException',
        content: { 'application/json': { schema: resolver(ProjectNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'CodeStar_20170419.UpdateProject'",
    }),
  ),
  validator('json', UpdateProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
