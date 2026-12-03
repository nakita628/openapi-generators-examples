import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  ConcurrentModificationExceptionSchema,
  TagProjectResultSchema,
  TagProjectRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419TagProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.TagProject',
  describeRoute({
    operationId: 'TagProject',
    description: 'Adds tags to a project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TagProjectResultSchema) } },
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
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('CodeStar_20170419.TagProject'),
    }),
  ),
  validator('json', TagProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
