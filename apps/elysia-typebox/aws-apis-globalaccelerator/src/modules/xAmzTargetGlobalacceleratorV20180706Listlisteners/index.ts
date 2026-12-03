import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  ClientAffinitySchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListListenersRequestSchema,
  ListListenersResponseSchema,
  ListenerSchema,
  ListenersSchema,
  MaxResultsSchema,
  PortNumberSchema,
  PortRangeSchema,
  PortRangesSchema,
  ProtocolSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ListlistenersModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Listlisteners = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    ClientAffinity: ClientAffinitySchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListListenersRequest: ListListenersRequestSchema,
    ListListenersResponse: ListListenersResponseSchema,
    Listener: ListenerSchema,
    Listeners: ListenersSchema,
    MaxResults: MaxResultsSchema,
    PortNumber: PortNumberSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
    Protocol: ProtocolSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetGlobalacceleratorV20180706ListlistenersModel.ListListenersQuery,
      headers: XAmzTargetGlobalacceleratorV20180706ListlistenersModel.ListListenersHeaders,
      body: 'ListListenersRequest',
      response: {
        200: 'ListListenersResponse',
        480: 'InvalidArgumentException',
        481: 'AcceleratorNotFoundException',
        482: 'InvalidNextTokenException',
        483: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'List the listeners for an accelerator. ',
        operationId: 'ListListeners',
      },
    },
  )
