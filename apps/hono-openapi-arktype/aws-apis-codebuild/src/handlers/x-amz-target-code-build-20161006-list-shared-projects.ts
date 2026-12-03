import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ListSharedProjectsOutputSchema,
  ListSharedProjectsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListSharedProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListSharedProjects',
  describeRoute({
    operationId: 'ListSharedProjects',
    description:
      ' Gets a list of projects that are shared with other Amazon Web Services accounts or users. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSharedProjectsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodeBuild_20161006.ListSharedProjects'",
    }),
  ),
  validator('json', ListSharedProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
