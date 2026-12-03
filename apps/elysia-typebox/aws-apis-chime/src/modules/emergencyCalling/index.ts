import { Elysia } from 'elysia'
import {
  AddressSchema,
  BadRequestExceptionSchema,
  CandidateAddressSchema,
  CandidateAddressListSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  SensitiveNonEmptyStringSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  ValidateE911AddressResponseSchema,
  ValidationResultSchema,
} from '../../components/schemas'
import { EmergencyCallingModel } from './model'

export const emergencyCalling = new Elysia()
  .model({
    Address: AddressSchema,
    BadRequestException: BadRequestExceptionSchema,
    CandidateAddress: CandidateAddressSchema,
    CandidateAddressList: CandidateAddressListSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    SensitiveNonEmptyString: SensitiveNonEmptyStringSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    ValidateE911AddressResponse: ValidateE911AddressResponseSchema,
    ValidationResult: ValidationResultSchema,
  })
  .post('/emergency-calling/address', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EmergencyCallingModel.ValidateE911AddressHeaders,
    body: EmergencyCallingModel.ValidateE911AddressBody,
    response: {
      202: 'ValidateE911AddressResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Validates an address to be used for 911 calls made with Amazon Chime Voice Connectors. You can use validated addresses in a Presence Information Data Format Location Object file that you include in SIP requests. That helps ensure that addresses are routed to the appropriate Public Safety Answering Point.',
      operationId: 'ValidateE911Address',
    },
  })
