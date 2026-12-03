import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodeBuild_20161006.ListProjects'",
    }),
  ),
  validator('json', ListProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
