import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BatchUpdatePhoneNumberResponseSchema,
  CallingNameSchema,
  ErrorCodeSchema,
  ForbiddenExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  PhoneNumberErrorSchema,
  PhoneNumberErrorListSchema,
  PhoneNumberProductTypeSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  UpdatePhoneNumberRequestItemSchema,
} from '../../components/schemas'
import { PhoneNumbersOperationBatchUpdateModel } from './model'

export const phoneNumbersOperationBatchUpdate = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BatchUpdatePhoneNumberResponse: BatchUpdatePhoneNumberResponseSchema,
    CallingName: CallingNameSchema,
    ErrorCode: ErrorCodeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PhoneNumberError: PhoneNumberErrorSchema,
    PhoneNumberErrorList: PhoneNumberErrorListSchema,
    PhoneNumberProductType: PhoneNumberProductTypeSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UpdatePhoneNumberRequestItem: UpdatePhoneNumberRequestItemSchema,
  })
  .post('/phone-numbers#operation=batch-update', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersOperationBatchUpdateModel.BatchUpdatePhoneNumberQuery,
    headers: PhoneNumbersOperationBatchUpdateModel.BatchUpdatePhoneNumberHeaders,
    body: PhoneNumbersOperationBatchUpdateModel.BatchUpdatePhoneNumberBody,
    response: {
      200: 'BatchUpdatePhoneNumberResponse',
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
        '<p>Updates phone number product types or calling names. You can update one attribute at a time for each <code>UpdatePhoneNumberRequestItem</code>. For example, you can update the product type or the calling name.</p> <p>For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.</p> <p>Updates to outbound calling names can take up to 72 hours to complete. Pending updates to outbound calling names must be complete before you can request another update.</p>',
      operationId: 'BatchUpdatePhoneNumber',
    },
  })
