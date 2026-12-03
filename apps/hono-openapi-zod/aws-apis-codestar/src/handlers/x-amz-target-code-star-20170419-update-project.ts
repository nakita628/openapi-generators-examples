import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeStar_20170419.UpdateProject'),
    }),
  ),
  validator('json', UpdateProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
