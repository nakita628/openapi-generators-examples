import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ListModelBiasJobDefinitionsResponseSchema,
  ListModelBiasJobDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelBiasJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
  describeRoute({
    operationId: 'ListModelBiasJobDefinitions',
    description: 'Lists model bias jobs definitions that satisfy various filters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListModelBiasJobDefinitionsResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.ListModelBiasJobDefinitions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListModelBiasJobDefinitionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
