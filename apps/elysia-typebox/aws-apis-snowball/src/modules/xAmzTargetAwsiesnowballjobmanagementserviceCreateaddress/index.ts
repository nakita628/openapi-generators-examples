import { Elysia } from 'elysia'
import {
  AddressSchema,
  AddressIdSchema,
  BooleanSchema,
  CreateAddressRequestSchema,
  CreateAddressResultSchema,
  InvalidAddressExceptionSchema,
  StringSchema,
  UnsupportedAddressExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceCreateaddressModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceCreateaddress = new Elysia()
  .model({
    Address: AddressSchema,
    AddressId: AddressIdSchema,
    Boolean: BooleanSchema,
    CreateAddressRequest: CreateAddressRequestSchema,
    CreateAddressResult: CreateAddressResultSchema,
    InvalidAddressException: InvalidAddressExceptionSchema,
    String: StringSchema,
    UnsupportedAddressException: UnsupportedAddressExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsiesnowballjobmanagementserviceCreateaddressModel.CreateAddressHeaders,
      body: 'CreateAddressRequest',
      response: {
        200: 'CreateAddressResult',
        480: 'InvalidAddressException',
        481: 'UnsupportedAddressException',
      },
      detail: {
        tags: [],
        description:
          'Creates an address for a Snow device to be shipped to. In most regions, addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. If the address is invalid or unsupported, then an exception is thrown.',
        operationId: 'CreateAddress',
      },
    },
  )
