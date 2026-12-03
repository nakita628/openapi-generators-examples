import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceLimitExceededSchema,
  UpdateEndpointWeightsAndCapacitiesOutputSchema,
  UpdateEndpointWeightsAndCapacitiesInputSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
  describeRoute({
    operationId: 'UpdateEndpointWeightsAndCapacities',
    description:
      'Updates variant weight of one or more variants associated with an existing endpoint, or capacity of one variant associated with an existing endpoint. When it receives the request, SageMaker sets the endpoint status to <code>Updating</code>. After updating the endpoint, it sets the status to <code>InService</code>. To check the status of an endpoint, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html">DescribeEndpoint</a> API. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(UpdateEndpointWeightsAndCapacitiesOutputSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateEndpointWeightsAndCapacities'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateEndpointWeightsAndCapacitiesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
