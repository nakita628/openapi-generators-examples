import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeBuild_20161006.DeleteProject'),
    }),
  ),
  validator('json', DeleteProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
