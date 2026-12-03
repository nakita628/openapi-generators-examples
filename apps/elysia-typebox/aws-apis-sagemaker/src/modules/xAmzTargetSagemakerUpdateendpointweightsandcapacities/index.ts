import { Elysia } from 'elysia'
import {
  DesiredWeightAndCapacitySchema,
  DesiredWeightAndCapacityListSchema,
  EndpointArnSchema,
  EndpointNameSchema,
  ResourceLimitExceededSchema,
  TaskCountSchema,
  UpdateEndpointWeightsAndCapacitiesInputSchema,
  UpdateEndpointWeightsAndCapacitiesOutputSchema,
  VariantNameSchema,
  VariantWeightSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdateendpointweightsandcapacitiesModel } from './model'

export const xAmzTargetSagemakerUpdateendpointweightsandcapacities = new Elysia()
  .model({
    DesiredWeightAndCapacity: DesiredWeightAndCapacitySchema,
    DesiredWeightAndCapacityList: DesiredWeightAndCapacityListSchema,
    EndpointArn: EndpointArnSchema,
    EndpointName: EndpointNameSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    TaskCount: TaskCountSchema,
    UpdateEndpointWeightsAndCapacitiesInput: UpdateEndpointWeightsAndCapacitiesInputSchema,
    UpdateEndpointWeightsAndCapacitiesOutput: UpdateEndpointWeightsAndCapacitiesOutputSchema,
    VariantName: VariantNameSchema,
    VariantWeight: VariantWeightSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerUpdateendpointweightsandcapacitiesModel.UpdateEndpointWeightsAndCapacitiesHeaders,
    body: 'UpdateEndpointWeightsAndCapacitiesInput',
    response: { 200: 'UpdateEndpointWeightsAndCapacitiesOutput', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Updates variant weight of one or more variants associated with an existing endpoint, or capacity of one variant associated with an existing endpoint. When it receives the request, SageMaker sets the endpoint status to <code>Updating</code>. After updating the endpoint, it sets the status to <code>InService</code>. To check the status of an endpoint, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html">DescribeEndpoint</a> API. ',
      operationId: 'UpdateEndpointWeightsAndCapacities',
    },
  })
