import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PipelineNotFoundExceptionSchema,
  PipelineDeletedExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  EvaluateExpressionOutputSchema,
  EvaluateExpressionInputSchema,
  TaskNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDataPipelineEvaluateExpressionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.EvaluateExpression',
  describeRoute({
    operationId: 'EvaluateExpression',
    description:
      'Task runners call <code>EvaluateExpression</code> to evaluate a string in the context of the specified object. For example, a task runner can evaluate SQL queries stored in Amazon S3.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EvaluateExpressionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorSchema)),
          },
        },
      },
      '481': {
        description: 'TaskNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TaskNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'PipelineDeletedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineDeletedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DataPipeline.EvaluateExpression'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(EvaluateExpressionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
