import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  CreateCustomRoutingListenerRequestSchema,
  CreateCustomRoutingListenerResponseSchema,
  CustomRoutingListenerSchema,
  GenericStringSchema,
  IdempotencyTokenSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidPortRangeExceptionSchema,
  LimitExceededExceptionSchema,
  PortNumberSchema,
  PortRangeSchema,
  PortRangesSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706CreatecustomroutinglistenerModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Createcustomroutinglistener = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    CreateCustomRoutingListenerRequest: CreateCustomRoutingListenerRequestSchema,
    CreateCustomRoutingListenerResponse: CreateCustomRoutingListenerResponseSchema,
    CustomRoutingListener: CustomRoutingListenerSchema,
    GenericString: GenericStringSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidPortRangeException: InvalidPortRangeExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PortNumber: PortNumberSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706CreatecustomroutinglistenerModel.CreateCustomRoutingListenerHeaders,
      body: 'CreateCustomRoutingListenerRequest',
      response: {
        200: 'CreateCustomRoutingListenerResponse',
        480: 'InvalidArgumentException',
        481: 'AcceleratorNotFoundException',
        482: 'InvalidPortRangeException',
        483: 'InternalServiceErrorException',
        484: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description:
          'Create a listener to process inbound connections from clients to a custom routing accelerator. Connections arrive to assigned static IP addresses on the port range that you specify. ',
        operationId: 'CreateCustomRoutingListener',
      },
    },
  )
