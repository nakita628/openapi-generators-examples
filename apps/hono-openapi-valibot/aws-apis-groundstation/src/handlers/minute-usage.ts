import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetMinuteUsageResponseSchema,
} from '../components'

export const minuteUsageHandler = new Hono().post(
  '/minute-usage',
  describeRoute({
    operationId: 'GetMinuteUsage',
    description: 'Returns the number of minutes used by account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetMinuteUsageResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'DependencyException',
        content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        v.description('The month being requested, with a value of 1-12.'),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2018), v.maxValue(3000)),
        v.description('The year being requested, in the format of YYYY.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
