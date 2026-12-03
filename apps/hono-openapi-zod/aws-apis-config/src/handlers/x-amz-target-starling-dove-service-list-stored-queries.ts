import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListStoredQueriesResponseSchema,
  ListStoredQueriesRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceListStoredQueriesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListStoredQueries',
  describeRoute({
    operationId: 'ListStoredQueries',
    description:
      'Lists the stored queries for a single Amazon Web Services account and a single Amazon Web Services Region. The default is 100. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStoredQueriesResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('StarlingDoveService.ListStoredQueries'),
    }),
  ),
  validator('json', ListStoredQueriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
