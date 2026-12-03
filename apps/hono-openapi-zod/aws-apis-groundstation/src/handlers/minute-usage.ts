import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      month: z
        .int()
        .min(1)
        .max(12)
        .meta({ description: 'The month being requested, with a value of 1-12.' }),
      year: z
        .int()
        .min(2018)
        .max(3000)
        .meta({ description: 'The year being requested, in the format of YYYY.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
