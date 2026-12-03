import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
    }),
  ),
  validator(
    'json',
    type({
      'WorkloadNamePrefix?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'An optional string added to the beginning of each workload name returned in the results.',
        ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return for this request.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
