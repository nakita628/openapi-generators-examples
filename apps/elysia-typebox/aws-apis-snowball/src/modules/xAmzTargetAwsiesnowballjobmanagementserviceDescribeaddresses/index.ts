import { Elysia } from 'elysia'
import {
  AddressSchema,
  AddressIdSchema,
  AddressListSchema,
  BooleanSchema,
  DescribeAddressesRequestSchema,
  DescribeAddressesResultSchema,
  InvalidNextTokenExceptionSchema,
  InvalidResourceExceptionSchema,
  ListLimitSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceDescribeaddressesModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceDescribeaddresses = new Elysia()
  .model({
    Address: AddressSchema,
    AddressId: AddressIdSchema,
    AddressList: AddressListSchema,
    Boolean: BooleanSchema,
    DescribeAddressesRequest: DescribeAddressesRequestSchema,
    DescribeAddressesResult: DescribeAddressesResultSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    ListLimit: ListLimitSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsiesnowballjobmanagementserviceDescribeaddressesModel.DescribeAddressesQuery,
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceDescribeaddressesModel.DescribeAddressesHeaders,
      body: 'DescribeAddressesRequest',
      response: {
        200: 'DescribeAddressesResult',
        480: 'InvalidResourceException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Returns a specified number of <code>ADDRESS</code> objects. Calling this API in one of the US regions will return addresses from the list of all addresses associated with this account in all US regions.',
        operationId: 'DescribeAddresses',
      },
    },
  )
