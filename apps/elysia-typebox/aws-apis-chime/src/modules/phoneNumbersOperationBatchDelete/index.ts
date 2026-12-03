import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BatchDeletePhoneNumberResponseSchema,
  ErrorCodeSchema,
  ForbiddenExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  PhoneNumberErrorSchema,
  PhoneNumberErrorListSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { PhoneNumbersOperationBatchDeleteModel } from './model'

export const phoneNumbersOperationBatchDelete = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BatchDeletePhoneNumberResponse: BatchDeletePhoneNumberResponseSchema,
    ErrorCode: ErrorCodeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PhoneNumberError: PhoneNumberErrorSchema,
    PhoneNumberErrorList: PhoneNumberErrorListSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .post('/phone-numbers#operation=batch-delete', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersOperationBatchDeleteModel.BatchDeletePhoneNumberQuery,
    headers: PhoneNumbersOperationBatchDeleteModel.BatchDeletePhoneNumberHeaders,
    body: PhoneNumbersOperationBatchDeleteModel.BatchDeletePhoneNumberBody,
    response: {
      200: 'BatchDeletePhoneNumberResponse',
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
        '<p> Moves phone numbers into the <b>Deletion queue</b>. Phone numbers must be disassociated from any users or Amazon Chime Voice Connectors before they can be deleted. </p> <p> Phone numbers remain in the <b>Deletion queue</b> for 7 days before they are deleted permanently. </p>',
      operationId: 'BatchDeletePhoneNumber',
    },
  })
