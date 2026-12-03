import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DescribeEndpointOutputSchema, DescribeEndpointInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEndpoint',
  describeRoute({
    operationId: 'DescribeEndpoint',
    description: 'Returns the description of an endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeEndpointOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeEndpoint'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEndpointInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
