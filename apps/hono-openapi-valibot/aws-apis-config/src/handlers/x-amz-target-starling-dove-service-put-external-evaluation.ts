import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  PutExternalEvaluationResponseSchema,
  PutExternalEvaluationRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutExternalEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutExternalEvaluation',
  describeRoute({
    operationId: 'PutExternalEvaluation',
    description:
      'Add or updates the evaluations for process checks. This API checks if the rule is a process check when the name of the Config rule is provided.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutExternalEvaluationResponseSchema) } },
      },
      '480': {
        description: 'NoSuchConfigRuleException',
        content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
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
      'x-amz-target': v.literal('StarlingDoveService.PutExternalEvaluation'),
    }),
  ),
  validator('json', PutExternalEvaluationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
