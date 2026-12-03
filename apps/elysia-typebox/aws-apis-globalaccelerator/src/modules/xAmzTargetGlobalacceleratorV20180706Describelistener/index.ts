import { Elysia } from 'elysia'
import {
  ClientAffinitySchema,
  DescribeListenerRequestSchema,
  DescribeListenerResponseSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerSchema,
  ListenerNotFoundExceptionSchema,
  PortNumberSchema,
  PortRangeSchema,
  PortRangesSchema,
  ProtocolSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DescribelistenerModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Describelistener = new Elysia()
  .model({
    ClientAffinity: ClientAffinitySchema,
    DescribeListenerRequest: DescribeListenerRequestSchema,
    DescribeListenerResponse: DescribeListenerResponseSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    Listener: ListenerSchema,
    ListenerNotFoundException: ListenerNotFoundExceptionSchema,
    PortNumber: PortNumberSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
    Protocol: ProtocolSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706DescribelistenerModel.DescribeListenerHeaders,
    body: 'DescribeListenerRequest',
    response: {
      200: 'DescribeListenerResponse',
      480: 'InvalidArgumentException',
      481: 'ListenerNotFoundException',
      482: 'InternalServiceErrorException',
    },
    detail: { tags: [], description: 'Describe a listener. ', operationId: 'DescribeListener' },
  })
