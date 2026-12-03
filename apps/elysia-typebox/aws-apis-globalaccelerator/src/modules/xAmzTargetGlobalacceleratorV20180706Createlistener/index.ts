import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  ClientAffinitySchema,
  CreateListenerRequestSchema,
  CreateListenerResponseSchema,
  GenericStringSchema,
  IdempotencyTokenSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidPortRangeExceptionSchema,
  LimitExceededExceptionSchema,
  ListenerSchema,
  PortNumberSchema,
  PortRangeSchema,
  PortRangesSchema,
  ProtocolSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706CreatelistenerModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Createlistener = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    ClientAffinity: ClientAffinitySchema,
    CreateListenerRequest: CreateListenerRequestSchema,
    CreateListenerResponse: CreateListenerResponseSchema,
    GenericString: GenericStringSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidPortRangeException: InvalidPortRangeExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Listener: ListenerSchema,
    PortNumber: PortNumberSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
    Protocol: ProtocolSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706CreatelistenerModel.CreateListenerHeaders,
    body: 'CreateListenerRequest',
    response: {
      200: 'CreateListenerResponse',
      480: 'InvalidArgumentException',
      481: 'AcceleratorNotFoundException',
      482: 'InvalidPortRangeException',
      483: 'InternalServiceErrorException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Create a listener to process inbound connections from clients to an accelerator. Connections arrive to assigned static IP addresses on a port, port range, or list of port ranges that you specify. ',
      operationId: 'CreateListener',
    },
  })
