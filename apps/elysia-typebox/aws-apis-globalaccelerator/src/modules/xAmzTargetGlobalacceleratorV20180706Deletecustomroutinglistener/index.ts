import { Elysia, t } from 'elysia'
import {
  AssociatedEndpointGroupFoundExceptionSchema,
  DeleteCustomRoutingListenerRequestSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DeletecustomroutinglistenerModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Deletecustomroutinglistener = new Elysia()
  .model({
    AssociatedEndpointGroupFoundException: AssociatedEndpointGroupFoundExceptionSchema,
    DeleteCustomRoutingListenerRequest: DeleteCustomRoutingListenerRequestSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListenerNotFoundException: ListenerNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DeletecustomroutinglistenerModel.DeleteCustomRoutingListenerHeaders,
      body: 'DeleteCustomRoutingListenerRequest',
      response: {
        200: t.Void(),
        480: 'InvalidArgumentException',
        481: 'ListenerNotFoundException',
        482: 'AssociatedEndpointGroupFoundException',
        483: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'Delete a listener for a custom routing accelerator.',
        operationId: 'DeleteCustomRoutingListener',
      },
    },
  )
