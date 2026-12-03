import { Elysia } from 'elysia'
import {
  AcceleratorSchema,
  AcceleratorEventSchema,
  AcceleratorEventsSchema,
  AcceleratorNotFoundExceptionSchema,
  AcceleratorStatusSchema,
  AccessDeniedExceptionSchema,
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
  UpdateAcceleratorRequestSchema,
  UpdateAcceleratorResponseSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706UpdateacceleratorModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Updateaccelerator = new Elysia()
  .model({
    Accelerator: AcceleratorSchema,
    AcceleratorEvent: AcceleratorEventSchema,
    AcceleratorEvents: AcceleratorEventsSchema,
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    AcceleratorStatus: AcceleratorStatusSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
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
    UpdateAcceleratorRequest: UpdateAcceleratorRequestSchema,
    UpdateAcceleratorResponse: UpdateAcceleratorResponseSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706UpdateacceleratorModel.UpdateAcceleratorHeaders,
    body: 'UpdateAcceleratorRequest',
    response: {
      200: 'UpdateAcceleratorResponse',
      480: 'AcceleratorNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServiceErrorException',
      483: 'InvalidArgumentException',
    },
    detail: {
      tags: [],
      description:
        '<p>Update an accelerator. </p> <important> <p>Global Accelerator is a global service that supports endpoints in multiple Amazon Web Services Regions but you must specify the US West (Oregon) Region to create, update, or otherwise work with accelerators. That is, for example, specify <code>--region us-west-2</code> on AWS CLI commands.</p> </important>',
      operationId: 'UpdateAccelerator',
    },
  })
