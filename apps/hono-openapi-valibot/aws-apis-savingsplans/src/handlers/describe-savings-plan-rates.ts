import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')),
      filters: v.optional(
        v.pipe(v.array(SavingsPlanRateFilterSchema), v.description('The filters.')),
      ),
      nextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
          v.description('The token for the next page of results.'),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description(
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
