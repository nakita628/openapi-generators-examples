import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListAlgorithmsOutputSchema, ListAlgorithmsInputSchema } from '../components'

export const xAmzTargetSageMakerListAlgorithmsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAlgorithms',
  describeRoute({
    operationId: 'ListAlgorithms',
    description: 'Lists the machine learning algorithms that have been created.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListAlgorithmsOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.ListAlgorithms'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListAlgorithmsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
