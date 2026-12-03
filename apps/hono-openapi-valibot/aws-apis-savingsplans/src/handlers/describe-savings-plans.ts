import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        savingsPlanArns: v.pipe(
          v.pipe(v.array(SavingsPlanArnSchema), v.maxLength(100)),
          v.description('The Amazon Resource Names (ARN) of the Savings Plans.'),
        ),
        savingsPlanIds: v.pipe(
          v.array(SavingsPlanIdSchema),
          v.description('The IDs of the Savings Plans.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
          v.description('The token for the next page of results.'),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description(
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          ),
        ),
        states: v.pipe(v.array(SavingsPlanStateSchema), v.description('The states.')),
        filters: v.pipe(v.array(SavingsPlanFilterSchema), v.description('The filters.')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
