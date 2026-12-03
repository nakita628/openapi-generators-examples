import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DescribeAlgorithmOutputSchema, DescribeAlgorithmInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAlgorithm',
  describeRoute({
    operationId: 'DescribeAlgorithm',
    description: 'Returns a description of the specified algorithm that is in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeAlgorithmOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeAlgorithm'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAlgorithmInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
