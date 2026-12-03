import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeFlowDefinitionResponseSchema,
  DescribeFlowDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeFlowDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFlowDefinition',
  describeRoute({
    operationId: 'DescribeFlowDefinition',
    description: 'Returns information about the specified flow definition.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeFlowDefinitionResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeFlowDefinition'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeFlowDefinitionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
