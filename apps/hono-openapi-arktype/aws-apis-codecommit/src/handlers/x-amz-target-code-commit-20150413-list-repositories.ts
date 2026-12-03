import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidContinuationTokenExceptionSchema,
  ListRepositoriesOutputSchema,
  ListRepositoriesInputSchema,
  InvalidSortByExceptionSchema,
  InvalidOrderExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
  describeRoute({
    operationId: 'ListRepositories',
    description: 'Gets information about one or more repositories.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListRepositoriesOutputSchema) } },
      },
      '480': {
        description: 'InvalidSortByException',
        content: { 'application/json': { schema: resolver(InvalidSortByExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOrderException',
        content: { 'application/json': { schema: resolver(InvalidOrderExceptionSchema) } },
      },
      '482': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidContinuationTokenExceptionSchema) },
        },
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
      'x-amz-target': "'CodeCommit_20150413.ListRepositories'",
    }),
  ),
  validator('json', ListRepositoriesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
