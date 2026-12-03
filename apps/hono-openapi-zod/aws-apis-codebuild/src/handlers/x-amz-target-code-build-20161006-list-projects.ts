import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ListProjectsOutputSchema,
  ListProjectsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListProjects',
  describeRoute({
    operationId: 'ListProjects',
    description:
      'Gets a list of build project names, with each build project name representing a single build project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListProjectsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', z.object({ nextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('CodeBuild_20161006.ListProjects'),
    }),
  ),
  validator('json', ListProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
