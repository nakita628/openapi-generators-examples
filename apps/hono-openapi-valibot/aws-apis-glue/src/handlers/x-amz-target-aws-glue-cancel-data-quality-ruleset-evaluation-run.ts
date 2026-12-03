import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  CancelDataQualityRulesetEvaluationRunResponseSchema,
  CancelDataQualityRulesetEvaluationRunRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueCancelDataQualityRulesetEvaluationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun',
  describeRoute({
    operationId: 'CancelDataQualityRulesetEvaluationRun',
    description: 'Cancels a run where a ruleset is being evaluated against a data source.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(CancelDataQualityRulesetEvaluationRunResponseSchema),
          },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSGlue.CancelDataQualityRulesetEvaluationRun'),
    }),
  ),
  validator('json', CancelDataQualityRulesetEvaluationRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
