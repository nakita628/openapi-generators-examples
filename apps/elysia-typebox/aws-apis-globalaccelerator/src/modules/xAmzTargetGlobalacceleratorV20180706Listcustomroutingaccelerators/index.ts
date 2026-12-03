import { Elysia } from 'elysia'
import {
  CustomRoutingAcceleratorSchema,
  CustomRoutingAcceleratorStatusSchema,
  CustomRoutingAcceleratorsSchema,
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
  ListCustomRoutingAcceleratorsRequestSchema,
  ListCustomRoutingAcceleratorsResponseSchema,
  MaxResultsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ListcustomroutingacceleratorsModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Listcustomroutingaccelerators = new Elysia()
  .model({
    CustomRoutingAccelerator: CustomRoutingAcceleratorSchema,
    CustomRoutingAcceleratorStatus: CustomRoutingAcceleratorStatusSchema,
    CustomRoutingAccelerators: CustomRoutingAcceleratorsSchema,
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
    ListCustomRoutingAcceleratorsRequest: ListCustomRoutingAcceleratorsRequestSchema,
    ListCustomRoutingAcceleratorsResponse: ListCustomRoutingAcceleratorsResponseSchema,
    MaxResults: MaxResultsSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetGlobalacceleratorV20180706ListcustomroutingacceleratorsModel.ListCustomRoutingAcceleratorsQuery,
      headers:
        XAmzTargetGlobalacceleratorV20180706ListcustomroutingacceleratorsModel.ListCustomRoutingAcceleratorsHeaders,
      body: 'ListCustomRoutingAcceleratorsRequest',
      response: {
        200: 'ListCustomRoutingAcceleratorsResponse',
        480: 'InvalidArgumentException',
        481: 'InvalidNextTokenException',
        482: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'List the custom routing accelerators for an Amazon Web Services account. ',
        operationId: 'ListCustomRoutingAccelerators',
      },
    },
  )
