import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddEndpointsRequestSchema,
  AddEndpointsResponseSchema,
  EndpointConfigurationSchema,
  EndpointConfigurationsSchema,
  EndpointDescriptionSchema,
  EndpointDescriptionsSchema,
  EndpointGroupNotFoundExceptionSchema,
  EndpointWeightSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  HealthStateSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  TransactionInProgressExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706AddendpointsModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Addendpoints = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddEndpointsRequest: AddEndpointsRequestSchema,
    AddEndpointsResponse: AddEndpointsResponseSchema,
    EndpointConfiguration: EndpointConfigurationSchema,
    EndpointConfigurations: EndpointConfigurationsSchema,
    EndpointDescription: EndpointDescriptionSchema,
    EndpointDescriptions: EndpointDescriptionsSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    EndpointWeight: EndpointWeightSchema,
    GenericBoolean: GenericBooleanSchema,
    GenericString: GenericStringSchema,
    HealthState: HealthStateSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    TransactionInProgressException: TransactionInProgressExceptionSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706AddendpointsModel.AddEndpointsHeaders,
    body: 'AddEndpointsRequest',
    response: {
      200: 'AddEndpointsResponse',
      480: 'TransactionInProgressException',
      481: 'EndpointGroupNotFoundException',
      482: 'InternalServiceErrorException',
      483: 'InvalidArgumentException',
      484: 'LimitExceededException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Add endpoints to an endpoint group. The <code>AddEndpoints</code> API operation is the recommended option for adding endpoints. The alternative options are to add endpoints when you create an endpoint group (with the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_CreateEndpointGroup.html">CreateEndpointGroup</a> API) or when you update an endpoint group (with the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_UpdateEndpointGroup.html">UpdateEndpointGroup</a> API). </p> <p>There are two advantages to using <code>AddEndpoints</code> to add endpoints:</p> <ul> <li> <p>It\'s faster, because Global Accelerator only has to resolve the new endpoints that you\'re adding.</p> </li> <li> <p>It\'s more convenient, because you don\'t need to specify all of the current endpoints that are already in the endpoint group in addition to the new endpoints that you want to add.</p> </li> </ul>',
      operationId: 'AddEndpoints',
    },
  })
