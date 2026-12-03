import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeModelExplainabilityJobDefinitionResponseSchema,
  DescribeModelExplainabilityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
  describeRoute({
    operationId: 'DescribeModelExplainabilityJobDefinition',
    description: 'Returns a description of a model explainability job definition.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeModelExplainabilityJobDefinitionResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeModelExplainabilityJobDefinition'),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(DescribeModelExplainabilityJobDefinitionRequestSchema),
  ),
  (c) => { throw new Error('Not implemented') },
)
