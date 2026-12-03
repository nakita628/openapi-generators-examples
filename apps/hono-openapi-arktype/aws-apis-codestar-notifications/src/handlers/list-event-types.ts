import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ListEventTypesResultSchema,
  ListEventTypesFilterSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const listEventTypesHandler = new Hono().post(
  '/listEventTypes',
  describeRoute({
    operationId: 'ListEventTypes',
    description:
      'Returns information about the event types available for configuring notifications.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEventTypesResultSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'Filters?': type(ListEventTypesFilterSchema)
        .array()
        .describe('The filters to use to return information by service or resource type.'),
      'NextToken?': type('string')
        .and(/^[\w\/+=]+$/)
        .describe(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
