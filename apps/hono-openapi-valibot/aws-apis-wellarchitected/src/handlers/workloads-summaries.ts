import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  ListWorkloadsOutputSchema,
} from '../components'

export const workloadsSummariesHandler = new Hono().post(
  '/workloadsSummaries',
  describeRoute({
    operationId: 'ListWorkloads',
    description: 'Paginated list of workloads.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWorkloadsOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
        WorkloadNamePrefix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'An optional string added to the beginning of each workload name returned in the results.',
          ),
        ),
        NextToken: v.pipe(
          v.string(),
          v.description('The token to use to retrieve the next set of results.'),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          v.description('The maximum number of results to return for this request.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
