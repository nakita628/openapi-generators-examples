import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSGlue.CancelDataQualityRulesetEvaluationRun'),
    }),
  ),
  validator('json', CancelDataQualityRulesetEvaluationRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
