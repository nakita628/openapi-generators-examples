import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ListDataQualityRulesetEvaluationRunsResponseSchema,
  ListDataQualityRulesetEvaluationRunsRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueListDataQualityRulesetEvaluationRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
  describeRoute({
    operationId: 'ListDataQualityRulesetEvaluationRuns',
    description:
      'Lists all the runs meeting the filter criteria, where a ruleset is evaluated against a data source.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListDataQualityRulesetEvaluationRunsResponseSchema),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AWSGlue.ListDataQualityRulesetEvaluationRuns'),
    }),
  ),
  validator('json', ListDataQualityRulesetEvaluationRunsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
