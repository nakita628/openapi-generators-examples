import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('CodeCommit_20150413.ListRepositories'),
    }),
  ),
  validator('json', ListRepositoriesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
