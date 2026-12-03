import { Elysia } from 'elysia'
import {
  ClientAffinitySchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidPortRangeExceptionSchema,
  LimitExceededExceptionSchema,
  ListenerSchema,
  ListenerNotFoundExceptionSchema,
  PortNumberSchema,
  PortRangeSchema,
  PortRangesSchema,
  ProtocolSchema,
  UpdateListenerRequestSchema,
  UpdateListenerResponseSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706UpdatelistenerModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Updatelistener = new Elysia()
  .model({
    ClientAffinity: ClientAffinitySchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidPortRangeException: InvalidPortRangeExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Listener: ListenerSchema,
    ListenerNotFoundException: ListenerNotFoundExceptionSchema,
    PortNumber: PortNumberSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
    Protocol: ProtocolSchema,
    UpdateListenerRequest: UpdateListenerRequestSchema,
    UpdateListenerResponse: UpdateListenerResponseSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706UpdatelistenerModel.UpdateListenerHeaders,
    body: 'UpdateListenerRequest',
    response: {
      200: 'UpdateListenerResponse',
      480: 'InvalidArgumentException',
      481: 'InvalidPortRangeException',
      482: 'ListenerNotFoundException',
      483: 'InternalServiceErrorException',
      484: 'LimitExceededException',
    },
    detail: { tags: [], description: 'Update a listener. ', operationId: 'UpdateListener' },
  })
