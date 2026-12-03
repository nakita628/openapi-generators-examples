import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      savingsPlanArns: z
        .array(SavingsPlanArnSchema)
        .max(100)
        .meta({ description: 'The Amazon Resource Names (ARN) of the Savings Plans.' })
        .exactOptional(),
      savingsPlanIds: z
        .array(SavingsPlanIdSchema)
        .meta({ description: 'The IDs of the Savings Plans.' })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9\/=\+]+$/)
        .max(1024)
        .meta({ description: 'The token for the next page of results.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        })
        .exactOptional(),
      states: z.array(SavingsPlanStateSchema).meta({ description: 'The states.' }).exactOptional(),
      filters: z
        .array(SavingsPlanFilterSchema)
        .meta({ description: 'The filters.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
