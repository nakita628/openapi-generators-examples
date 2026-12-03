import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidTimeRangeExceptionSchema,
  ListResourceEvaluationsResponseSchema,
  ListResourceEvaluationsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceListResourceEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListResourceEvaluations',
  describeRoute({
    operationId: 'ListResourceEvaluations',
    description: 'Returns a list of proactive resource evaluations.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListResourceEvaluationsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '482': {
        description: 'InvalidTimeRangeException',
        content: { 'application/json': { schema: resolver(InvalidTimeRangeExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('StarlingDoveService.ListResourceEvaluations'),
    }),
  ),
  validator('json', ListResourceEvaluationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
