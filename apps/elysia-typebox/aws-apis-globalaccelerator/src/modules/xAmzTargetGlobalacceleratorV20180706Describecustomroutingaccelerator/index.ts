import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  CustomRoutingAcceleratorSchema,
  CustomRoutingAcceleratorStatusSchema,
  DescribeCustomRoutingAcceleratorRequestSchema,
  DescribeCustomRoutingAcceleratorResponseSchema,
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
import { XAmzTargetGlobalacceleratorV20180706DescribecustomroutingacceleratorModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Describecustomroutingaccelerator = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    CustomRoutingAccelerator: CustomRoutingAcceleratorSchema,
    CustomRoutingAcceleratorStatus: CustomRoutingAcceleratorStatusSchema,
    DescribeCustomRoutingAcceleratorRequest: DescribeCustomRoutingAcceleratorRequestSchema,
    DescribeCustomRoutingAcceleratorResponse: DescribeCustomRoutingAcceleratorResponseSchema,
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
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DescribecustomroutingacceleratorModel.DescribeCustomRoutingAcceleratorHeaders,
      body: 'DescribeCustomRoutingAcceleratorRequest',
      response: {
        200: 'DescribeCustomRoutingAcceleratorResponse',
        480: 'AcceleratorNotFoundException',
        481: 'InternalServiceErrorException',
        482: 'InvalidArgumentException',
      },
      detail: {
        tags: [],
        description: 'Describe a custom routing accelerator. ',
        operationId: 'DescribeCustomRoutingAccelerator',
      },
    },
  )
