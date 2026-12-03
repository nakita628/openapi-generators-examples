import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  SavingsPlanArnSchema,
  SavingsPlanIdSchema,
  SavingsPlanStateSchema,
  SavingsPlanFilterSchema,
} from '../components'

export const describeSavingsPlansHandler = new Hono().post(
  '/DescribeSavingsPlans',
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
      savingsPlanArns: Type.Optional(
        Type.Array(SavingsPlanArnSchema, {
          maxItems: 100,
          description: 'The Amazon Resource Names (ARN) of the Savings Plans.',
        }),
      ),
      savingsPlanIds: Type.Optional(
        Type.Array(SavingsPlanIdSchema, { description: 'The IDs of the Savings Plans.' }),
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
      states: Type.Optional(Type.Array(SavingsPlanStateSchema, { description: 'The states.' })),
      filters: Type.Optional(Type.Array(SavingsPlanFilterSchema, { description: 'The filters.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
