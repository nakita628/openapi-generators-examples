import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DescribeProjectOutputSchema, DescribeProjectInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeProject',
  describeRoute({
    operationId: 'DescribeProject',
    description: 'Describes the details of a project.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeProjectOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeProject'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeProjectInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
