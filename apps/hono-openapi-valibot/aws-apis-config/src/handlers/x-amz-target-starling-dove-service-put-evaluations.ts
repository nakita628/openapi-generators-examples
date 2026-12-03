import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  PutEvaluationsResponseSchema,
  PutEvaluationsRequestSchema,
  InvalidResultTokenExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutEvaluations',
  describeRoute({
    operationId: 'PutEvaluations',
    description:
      'Used by an Lambda function to deliver evaluation results to Config. This action is required in every Lambda function that is invoked by an Config rule.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutEvaluationsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'InvalidResultTokenException',
        content: { 'application/json': { schema: resolver(InvalidResultTokenExceptionSchema) } },
      },
      '482': {
        description: 'NoSuchConfigRuleException',
        content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('StarlingDoveService.PutEvaluations'),
    }),
  ),
  validator('json', PutEvaluationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
