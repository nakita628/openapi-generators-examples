import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeSavingsPlansResponseSchema,
  SavingsPlanArnSchema,
  SavingsPlanIdSchema,
  SavingsPlanStateSchema,
  SavingsPlanFilterSchema,
} from '../components'

export const describeSavingsPlansHandler = new Hono().post(
  '/DescribeSavingsPlans',
  describeRoute({
    operationId: 'DescribeSavingsPlans',
    description: 'Describes the specified Savings Plans.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSavingsPlansResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'savingsPlanArns?': type(type(SavingsPlanArnSchema).array())
        .and(type('unknown[] <= 100'))
        .describe('The Amazon Resource Names (ARN) of the Savings Plans.'),
      'savingsPlanIds?': type(SavingsPlanIdSchema)
        .array()
        .describe('The IDs of the Savings Plans.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\/=\+]+$/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The token for the next page of results.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      ),
      'states?': type(SavingsPlanStateSchema).array().describe('The states.'),
      'filters?': type(SavingsPlanFilterSchema).array().describe('The filters.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
