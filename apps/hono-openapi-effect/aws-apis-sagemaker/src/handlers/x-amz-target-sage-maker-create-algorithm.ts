import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateAlgorithmOutputSchema, CreateAlgorithmInputSchema } from '../components'

export const xAmzTargetSageMakerCreateAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAlgorithm',
  describeRoute({
    operationId: 'CreateAlgorithm',
    description:
      'Create a machine learning algorithm that you can use in SageMaker and list in the Amazon Web Services Marketplace.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAlgorithmOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.CreateAlgorithm'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateAlgorithmInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
