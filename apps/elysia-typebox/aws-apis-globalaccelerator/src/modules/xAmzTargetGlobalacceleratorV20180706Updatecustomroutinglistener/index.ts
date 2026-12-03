import { Elysia } from 'elysia'
import {
  CustomRoutingListenerSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidPortRangeExceptionSchema,
  LimitExceededExceptionSchema,
  ListenerNotFoundExceptionSchema,
  PortNumberSchema,
  PortRangeSchema,
  PortRangesSchema,
  UpdateCustomRoutingListenerRequestSchema,
  UpdateCustomRoutingListenerResponseSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706UpdatecustomroutinglistenerModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Updatecustomroutinglistener = new Elysia()
  .model({
    CustomRoutingListener: CustomRoutingListenerSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidPortRangeException: InvalidPortRangeExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListenerNotFoundException: ListenerNotFoundExceptionSchema,
    PortNumber: PortNumberSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
    UpdateCustomRoutingListenerRequest: UpdateCustomRoutingListenerRequestSchema,
    UpdateCustomRoutingListenerResponse: UpdateCustomRoutingListenerResponseSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706UpdatecustomroutinglistenerModel.UpdateCustomRoutingListenerHeaders,
      body: 'UpdateCustomRoutingListenerRequest',
      response: {
        200: 'UpdateCustomRoutingListenerResponse',
        480: 'InvalidArgumentException',
        481: 'InvalidPortRangeException',
        482: 'ListenerNotFoundException',
        483: 'InternalServiceErrorException',
        484: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description: 'Update a listener for a custom routing accelerator. ',
        operationId: 'UpdateCustomRoutingListener',
      },
    },
  )
