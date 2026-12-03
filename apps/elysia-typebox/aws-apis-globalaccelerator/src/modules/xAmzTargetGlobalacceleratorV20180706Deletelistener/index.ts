import { Elysia, t } from 'elysia'
import {
  AssociatedEndpointGroupFoundExceptionSchema,
  DeleteListenerRequestSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DeletelistenerModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Deletelistener = new Elysia()
  .model({
    AssociatedEndpointGroupFoundException: AssociatedEndpointGroupFoundExceptionSchema,
    DeleteListenerRequest: DeleteListenerRequestSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListenerNotFoundException: ListenerNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706DeletelistenerModel.DeleteListenerHeaders,
    body: 'DeleteListenerRequest',
    response: {
      200: t.Void(),
      480: 'InvalidArgumentException',
      481: 'ListenerNotFoundException',
      482: 'AssociatedEndpointGroupFoundException',
      483: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description: 'Delete a listener from an accelerator.',
      operationId: 'DeleteListener',
    },
  })
