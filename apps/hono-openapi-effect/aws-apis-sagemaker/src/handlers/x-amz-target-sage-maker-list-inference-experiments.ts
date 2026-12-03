import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ListInferenceExperimentsResponseSchema,
  ListInferenceExperimentsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListInferenceExperimentsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceExperiments',
  describeRoute({
    operationId: 'ListInferenceExperiments',
    description: 'Returns the list of all inference experiments.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListInferenceExperimentsResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.ListInferenceExperiments'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListInferenceExperimentsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
