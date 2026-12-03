import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteProjectResultSchema,
  DeleteProjectRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419DeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DeleteProject',
  describeRoute({
    operationId: 'DeleteProject',
    description:
      'Deletes a project, including project resources. Does not delete users associated with the project, but does delete the IAM roles that allowed access to the project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteProjectResultSchema) } },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InvalidServiceRoleException',
        content: { 'application/json': { schema: resolver(InvalidServiceRoleExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeStar_20170419.DeleteProject'),
    }),
  ),
  validator('json', DeleteProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
