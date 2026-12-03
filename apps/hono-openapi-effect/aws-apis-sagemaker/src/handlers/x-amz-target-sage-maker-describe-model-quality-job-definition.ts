import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeModelQualityJobDefinitionResponseSchema,
  DescribeModelQualityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
  describeRoute({
    operationId: 'DescribeModelQualityJobDefinition',
    description: 'Returns a description of a model quality job definition.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeModelQualityJobDefinitionResponseSchema),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeModelQualityJobDefinition'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeModelQualityJobDefinitionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
