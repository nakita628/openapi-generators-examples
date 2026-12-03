import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SavingsPlanRateFilterSchema } from '../components'

export const describeSavingsPlanRatesHandler = new Hono().post(
  '/DescribeSavingsPlanRates',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      savingsPlanId: Type.String({ description: 'The ID of the Savings Plan.' }),
      filters: Type.Optional(
        Type.Array(SavingsPlanRateFilterSchema, { description: 'The filters.' }),
      ),
      nextToken: Type.Optional(
        Type.String({
          pattern: '^[A-Za-z0-9/=\\+]+$',
          maxLength: 1024,
          description: 'The token for the next page of results.',
        }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
