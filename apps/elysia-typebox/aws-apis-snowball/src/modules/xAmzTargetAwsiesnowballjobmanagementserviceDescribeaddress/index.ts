import { Elysia } from 'elysia'
import {
  AddressSchema,
  AddressIdSchema,
  BooleanSchema,
  DescribeAddressRequestSchema,
  DescribeAddressResultSchema,
  InvalidResourceExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceDescribeaddressModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceDescribeaddress = new Elysia()
  .model({
    Address: AddressSchema,
    AddressId: AddressIdSchema,
    Boolean: BooleanSchema,
    DescribeAddressRequest: DescribeAddressRequestSchema,
    DescribeAddressResult: DescribeAddressResultSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceDescribeaddressModel.DescribeAddressHeaders,
      body: 'DescribeAddressRequest',
      response: { 200: 'DescribeAddressResult', 480: 'InvalidResourceException' },
      detail: {
        tags: [],
        description:
          'Takes an <code>AddressId</code> and returns specific details about that address in the form of an <code>Address</code> object.',
        operationId: 'DescribeAddress',
      },
    },
  )
