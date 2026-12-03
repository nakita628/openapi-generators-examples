import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  EndpointGroupNotFoundExceptionSchema,
  EndpointIdsSchema,
  EndpointNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  RemoveCustomRoutingEndpointsRequestSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706RemovecustomroutingendpointsModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Removecustomroutingendpoints = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    EndpointIds: EndpointIdsSchema,
    EndpointNotFoundException: EndpointNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    RemoveCustomRoutingEndpointsRequest: RemoveCustomRoutingEndpointsRequestSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706RemovecustomroutingendpointsModel.RemoveCustomRoutingEndpointsHeaders,
      body: 'RemoveCustomRoutingEndpointsRequest',
      response: {
        200: t.Void(),
        480: 'EndpointGroupNotFoundException',
        481: 'EndpointNotFoundException',
        482: 'InternalServiceErrorException',
        483: 'InvalidArgumentException',
        484: 'AccessDeniedException',
        485: 'ConflictException',
      },
      detail: {
        tags: [],
        description: 'Remove endpoints from a custom routing accelerator.',
        operationId: 'RemoveCustomRoutingEndpoints',
      },
    },
  )
