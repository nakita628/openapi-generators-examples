import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  CustomRoutingListenerSchema,
  CustomRoutingListenersSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCustomRoutingListenersRequestSchema,
  ListCustomRoutingListenersResponseSchema,
  MaxResultsSchema,
  PortNumberSchema,
  PortRangeSchema,
  PortRangesSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ListcustomroutinglistenersModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Listcustomroutinglisteners = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    CustomRoutingListener: CustomRoutingListenerSchema,
    CustomRoutingListeners: CustomRoutingListenersSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListCustomRoutingListenersRequest: ListCustomRoutingListenersRequestSchema,
    ListCustomRoutingListenersResponse: ListCustomRoutingListenersResponseSchema,
    MaxResults: MaxResultsSchema,
    PortNumber: PortNumberSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetGlobalacceleratorV20180706ListcustomroutinglistenersModel.ListCustomRoutingListenersQuery,
      headers:
        XAmzTargetGlobalacceleratorV20180706ListcustomroutinglistenersModel.ListCustomRoutingListenersHeaders,
      body: 'ListCustomRoutingListenersRequest',
      response: {
        200: 'ListCustomRoutingListenersResponse',
        480: 'InvalidArgumentException',
        481: 'AcceleratorNotFoundException',
        482: 'InvalidNextTokenException',
        483: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'List the listeners for a custom routing accelerator. ',
        operationId: 'ListCustomRoutingListeners',
      },
    },
  )
