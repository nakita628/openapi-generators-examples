import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeBuild_20161006.BatchGetProjects'),
    }),
  ),
  validator('json', BatchGetProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
