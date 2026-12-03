import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  DescribeSavingsPlanRatesResponseSchema,
  SavingsPlanRateFilterSchema,
} from '../components'

export const describeSavingsPlanRatesHandler = new Hono().post(
  '/DescribeSavingsPlanRates',
  describeRoute({
    operationId: 'DescribeSavingsPlanRates',
    description: 'Describes the specified Savings Plans rates.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeSavingsPlanRatesResponseSchema) },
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
    },
  }),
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
      savingsPlanId: type('string').describe('The ID of the Savings Plan.'),
      'filters?': type(SavingsPlanRateFilterSchema).array().describe('The filters.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\/=\+]+$/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The token for the next page of results.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
