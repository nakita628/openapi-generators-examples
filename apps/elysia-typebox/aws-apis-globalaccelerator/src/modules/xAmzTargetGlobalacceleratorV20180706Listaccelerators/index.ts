import { Elysia } from 'elysia'
import {
  AcceleratorSchema,
  AcceleratorEventSchema,
  AcceleratorEventsSchema,
  AcceleratorStatusSchema,
  AcceleratorsSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidNextTokenExceptionSchema,
  IpAddressSchema,
  IpAddressFamilySchema,
  IpAddressTypeSchema,
  IpAddressesSchema,
  IpSetSchema,
  IpSetsSchema,
  ListAcceleratorsRequestSchema,
  ListAcceleratorsResponseSchema,
  MaxResultsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ListacceleratorsModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Listaccelerators = new Elysia()
  .model({
    Accelerator: AcceleratorSchema,
    AcceleratorEvent: AcceleratorEventSchema,
    AcceleratorEvents: AcceleratorEventsSchema,
    AcceleratorStatus: AcceleratorStatusSchema,
    Accelerators: AcceleratorsSchema,
    GenericBoolean: GenericBooleanSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    IpAddress: IpAddressSchema,
    IpAddressFamily: IpAddressFamilySchema,
    IpAddressType: IpAddressTypeSchema,
    IpAddresses: IpAddressesSchema,
    IpSet: IpSetSchema,
    IpSets: IpSetsSchema,
    ListAcceleratorsRequest: ListAcceleratorsRequestSchema,
    ListAcceleratorsResponse: ListAcceleratorsResponseSchema,
    MaxResults: MaxResultsSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetGlobalacceleratorV20180706ListacceleratorsModel.ListAcceleratorsQuery,
      headers: XAmzTargetGlobalacceleratorV20180706ListacceleratorsModel.ListAcceleratorsHeaders,
      body: 'ListAcceleratorsRequest',
      response: {
        200: 'ListAcceleratorsResponse',
        480: 'InvalidArgumentException',
        481: 'InvalidNextTokenException',
        482: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'List the accelerators for an Amazon Web Services account. ',
        operationId: 'ListAccelerators',
      },
    },
  )
