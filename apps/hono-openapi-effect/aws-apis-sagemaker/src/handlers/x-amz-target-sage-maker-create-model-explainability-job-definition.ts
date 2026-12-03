import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateModelExplainabilityJobDefinitionResponseSchema,
  CreateModelExplainabilityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateModelExplainabilityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
  describeRoute({
    operationId: 'CreateModelExplainabilityJobDefinition',
    description: 'Creates the definition for a model explainability job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(CreateModelExplainabilityJobDefinitionResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceInUseSchema)) },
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
        'x-amz-target': Schema.Literal('SageMaker.CreateModelExplainabilityJobDefinition'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateModelExplainabilityJobDefinitionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
