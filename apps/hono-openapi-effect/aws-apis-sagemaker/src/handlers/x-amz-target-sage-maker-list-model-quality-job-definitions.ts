import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ListModelQualityJobDefinitionsResponseSchema,
  ListModelQualityJobDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelQualityJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
  describeRoute({
    operationId: 'ListModelQualityJobDefinitions',
    description: 'Gets a list of model quality monitoring job definitions in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ListModelQualityJobDefinitionsResponseSchema),
            ),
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
        'x-amz-target': Schema.Literal('SageMaker.ListModelQualityJobDefinitions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListModelQualityJobDefinitionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
