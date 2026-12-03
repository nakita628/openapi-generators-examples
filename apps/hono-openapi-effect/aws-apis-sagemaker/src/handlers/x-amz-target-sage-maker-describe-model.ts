import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DescribeModelOutputSchema, DescribeModelInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeModelHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModel',
  describeRoute({
    operationId: 'DescribeModel',
    description: 'Describes a model that you created using the <code>CreateModel</code> API.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeModelOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeModel'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeModelInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
