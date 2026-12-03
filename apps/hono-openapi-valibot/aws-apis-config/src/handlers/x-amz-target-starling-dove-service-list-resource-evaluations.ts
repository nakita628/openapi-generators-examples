import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.ListResourceEvaluations'),
    }),
  ),
  validator('json', ListResourceEvaluationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
