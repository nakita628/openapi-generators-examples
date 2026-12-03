import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      month: type('number.integer >= 1 & number.integer <= 12').describe(
        'The month being requested, with a value of 1-12.',
      ),
      year: type('number.integer >= 2018 & number.integer <= 3000').describe(
        'The year being requested, in the format of YYYY.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
