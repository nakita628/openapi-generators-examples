import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ListMetricSetsResponseSchema,
} from '../components'

export const listMetricSetsHandler = new Hono().post(
  '/ListMetricSets',
  describeRoute({
    operationId: 'ListMetricSets',
    description:
      '<p>Lists the datasets in the current AWS Region.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListMetricSetsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'AnomalyDetectorArn?': type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the anomaly detector containing the metrics sets to list.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
