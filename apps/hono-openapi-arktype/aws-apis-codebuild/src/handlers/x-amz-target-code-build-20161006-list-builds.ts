import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ListBuildsOutputSchema,
  ListBuildsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListBuildsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListBuilds',
  describeRoute({
    operationId: 'ListBuilds',
    description: 'Gets a list of build IDs, with each build ID representing a single build.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListBuildsOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.ListBuilds'",
    }),
  ),
  validator('json', ListBuildsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
