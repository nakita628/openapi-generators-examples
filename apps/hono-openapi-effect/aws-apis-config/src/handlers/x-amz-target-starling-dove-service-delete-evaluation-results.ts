import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoSuchConfigRuleExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteEvaluationResultsResponseSchema,
  DeleteEvaluationResultsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteEvaluationResultsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults',
  describeRoute({
    operationId: 'DeleteEvaluationResults',
    description:
      'Deletes the evaluation results for the specified Config rule. You can specify one Config rule per request. After you delete the evaluation results, you can call the <a>StartConfigRulesEvaluation</a> API to start evaluating your Amazon Web Services resources against the rule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteEvaluationResultsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NoSuchConfigRuleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchConfigRuleExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteEvaluationResults'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteEvaluationResultsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
