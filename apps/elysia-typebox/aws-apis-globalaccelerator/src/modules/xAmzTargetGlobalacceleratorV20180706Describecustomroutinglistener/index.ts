import { Elysia } from 'elysia'
import {
  CustomRoutingListenerSchema,
  DescribeCustomRoutingListenerRequestSchema,
  DescribeCustomRoutingListenerResponseSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
  PortNumberSchema,
  PortRangeSchema,
  PortRangesSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DescribecustomroutinglistenerModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Describecustomroutinglistener = new Elysia()
  .model({
    CustomRoutingListener: CustomRoutingListenerSchema,
    DescribeCustomRoutingListenerRequest: DescribeCustomRoutingListenerRequestSchema,
    DescribeCustomRoutingListenerResponse: DescribeCustomRoutingListenerResponseSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListenerNotFoundException: ListenerNotFoundExceptionSchema,
    PortNumber: PortNumberSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DescribecustomroutinglistenerModel.DescribeCustomRoutingListenerHeaders,
      body: 'DescribeCustomRoutingListenerRequest',
      response: {
        200: 'DescribeCustomRoutingListenerResponse',
        480: 'InvalidArgumentException',
        481: 'ListenerNotFoundException',
        482: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'The description of a listener for a custom routing accelerator.',
        operationId: 'DescribeCustomRoutingListener',
      },
    },
  )
