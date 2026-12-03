import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ListAnomalyGroupSummariesResponseSchema,
} from '../components'

export const listAnomalyGroupSummariesHandler = new Hono().post(
  '/ListAnomalyGroupSummaries',
  describeRoute({
    operationId: 'ListAnomalyGroupSummaries',
    description: 'Returns a list of anomaly groups.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListAnomalyGroupSummariesResponseSchema) },
        },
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
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      SensitivityThreshold: type('number.integer >= 0 & number.integer <= 100').describe(
        'The minimum severity score for inclusion in the output.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
