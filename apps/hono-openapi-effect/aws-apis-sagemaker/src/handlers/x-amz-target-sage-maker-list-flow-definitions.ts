import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListFlowDefinitionsResponseSchema, ListFlowDefinitionsRequestSchema } from '../components'

export const xAmzTargetSageMakerListFlowDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
  describeRoute({
    operationId: 'ListFlowDefinitions',
    description: 'Returns information about the flow definitions in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListFlowDefinitionsResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('SageMaker.ListFlowDefinitions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListFlowDefinitionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
