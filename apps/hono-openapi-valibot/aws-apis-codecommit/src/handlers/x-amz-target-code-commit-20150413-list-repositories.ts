import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ nextToken: v.string() }))),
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
      'x-amz-target': v.literal('CodeCommit_20150413.ListRepositories'),
    }),
  ),
  validator('json', ListRepositoriesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
