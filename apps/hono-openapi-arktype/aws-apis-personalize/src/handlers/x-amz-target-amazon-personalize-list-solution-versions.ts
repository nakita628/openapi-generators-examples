import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListSolutionVersionsResponseSchema,
  ListSolutionVersionsRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeListSolutionVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListSolutionVersions',
  describeRoute({
    operationId: 'ListSolutionVersions',
    description:
      'Returns a list of solution versions for the given solution. When a solution is not specified, all the solution versions associated with the account are listed. The response provides the properties for each solution version, including the Amazon Resource Name (ARN).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSolutionVersionsResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': "'AmazonPersonalize.ListSolutionVersions'",
    }),
  ),
  validator('json', ListSolutionVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
