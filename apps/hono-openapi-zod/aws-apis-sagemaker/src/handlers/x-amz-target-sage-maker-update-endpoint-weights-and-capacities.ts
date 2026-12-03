import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': { schema: resolver(UpdateEndpointWeightsAndCapacitiesOutputSchema) },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.UpdateEndpointWeightsAndCapacities'),
    }),
  ),
  validator('json', UpdateEndpointWeightsAndCapacitiesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
