import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UninitializedAccountExceptionSchema,
  BooleanSchema,
  ListApplicationsResponseSchema,
  ApplicationIDsFilterSchema,
  WaveIDsFilterSchema,
} from '../components'

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
  describeRoute({
    operationId: 'ListApplications',
    description: 'Retrieves all applications or multiple applications by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApplicationsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        filters: v.pipe(
          v.partial(
            v.object({
              applicationIDs: v.intersect([
                ApplicationIDsFilterSchema,
                v.pipe(v.any(), v.description('Filter applications list by application ID.')),
              ]),
              isArchived: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Filter applications list by archival status.')),
              ]),
              waveIDs: v.intersect([
                WaveIDsFilterSchema,
                v.pipe(v.any(), v.description('Filter applications list by wave ID.')),
              ]),
            }),
          ),
          v.description('Applications list filters.'),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('Maximum results to return when listing applications.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('Request next token.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
