import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  DeleteProjectOutputSchema,
  DeleteProjectInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteProject',
  describeRoute({
    operationId: 'DeleteProject',
    description:
      ' Deletes a build project. When you delete a project, its builds are not deleted. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteProjectOutputSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.DeleteProject'),
    }),
  ),
  validator('json', DeleteProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
