import { Elysia } from 'elysia'
import {
  AcceleratorSchema,
  AcceleratorEventSchema,
  AcceleratorEventsSchema,
  AcceleratorNotFoundExceptionSchema,
  AcceleratorStatusSchema,
  DescribeAcceleratorRequestSchema,
  DescribeAcceleratorResponseSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  IpAddressSchema,
  IpAddressFamilySchema,
  IpAddressTypeSchema,
  IpAddressesSchema,
  IpSetSchema,
  IpSetsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DescribeacceleratorModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Describeaccelerator = new Elysia()
  .model({
    Accelerator: AcceleratorSchema,
    AcceleratorEvent: AcceleratorEventSchema,
    AcceleratorEvents: AcceleratorEventsSchema,
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    AcceleratorStatus: AcceleratorStatusSchema,
    DescribeAcceleratorRequest: DescribeAcceleratorRequestSchema,
    DescribeAcceleratorResponse: DescribeAcceleratorResponseSchema,
    GenericBoolean: GenericBooleanSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    IpAddress: IpAddressSchema,
    IpAddressFamily: IpAddressFamilySchema,
    IpAddressType: IpAddressTypeSchema,
    IpAddresses: IpAddressesSchema,
    IpSet: IpSetSchema,
    IpSets: IpSetsSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DescribeacceleratorModel.DescribeAcceleratorHeaders,
      body: 'DescribeAcceleratorRequest',
      response: {
        200: 'DescribeAcceleratorResponse',
        480: 'AcceleratorNotFoundException',
        481: 'InternalServiceErrorException',
        482: 'InvalidArgumentException',
      },
      detail: {
        tags: [],
        description: 'Describe an accelerator. ',
        operationId: 'DescribeAccelerator',
      },
    },
  )
