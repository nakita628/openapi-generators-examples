import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  CustomRoutingAcceleratorSchema,
  CustomRoutingAcceleratorStatusSchema,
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
  UpdateCustomRoutingAcceleratorRequestSchema,
  UpdateCustomRoutingAcceleratorResponseSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706UpdatecustomroutingacceleratorModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Updatecustomroutingaccelerator = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    CustomRoutingAccelerator: CustomRoutingAcceleratorSchema,
    CustomRoutingAcceleratorStatus: CustomRoutingAcceleratorStatusSchema,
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
    UpdateCustomRoutingAcceleratorRequest: UpdateCustomRoutingAcceleratorRequestSchema,
    UpdateCustomRoutingAcceleratorResponse: UpdateCustomRoutingAcceleratorResponseSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706UpdatecustomroutingacceleratorModel.UpdateCustomRoutingAcceleratorHeaders,
      body: 'UpdateCustomRoutingAcceleratorRequest',
      response: {
        200: 'UpdateCustomRoutingAcceleratorResponse',
        480: 'AcceleratorNotFoundException',
        481: 'InternalServiceErrorException',
        482: 'InvalidArgumentException',
      },
      detail: {
        tags: [],
        description: 'Update a custom routing accelerator. ',
        operationId: 'UpdateCustomRoutingAccelerator',
      },
    },
  )
