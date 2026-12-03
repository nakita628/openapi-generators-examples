import { Elysia } from 'elysia'
import {
  ARNSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListPhoneNumbersResponseSchema,
  NextTokenSchema,
  PhoneNumberSchema,
  PhoneNumberCountryCodeSchema,
  PhoneNumberIdSchema,
  PhoneNumberSummarySchema,
  PhoneNumberSummaryListSchema,
  PhoneNumberTypeSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { PhoneNumbersSummaryModel } from './model'

export const phoneNumbersSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListPhoneNumbersResponse: ListPhoneNumbersResponseSchema,
    NextToken: NextTokenSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberCountryCode: PhoneNumberCountryCodeSchema,
    PhoneNumberId: PhoneNumberIdSchema,
    PhoneNumberSummary: PhoneNumberSummarySchema,
    PhoneNumberSummaryList: PhoneNumberSummaryListSchema,
    PhoneNumberType: PhoneNumberTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/phone-numbers-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersSummaryModel.ListPhoneNumbersParams,
    query: PhoneNumbersSummaryModel.ListPhoneNumbersQuery,
    headers: PhoneNumbersSummaryModel.ListPhoneNumbersHeaders,
    response: {
      200: 'ListPhoneNumbersResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides information about the phone numbers for the specified Amazon Connect instance. </p> <p>For more information about phone numbers, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-center-phone-number.html">Set Up Phone Numbers for Your Contact Center</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <important> <p>The phone number <code>Arn</code> value that is returned from each of the items in the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ListPhoneNumbers.html#connect-ListPhoneNumbers-response-PhoneNumberSummaryList">PhoneNumberSummaryList</a> cannot be used to tag phone number resources. It will fail with a <code>ResourceNotFoundException</code>. Instead, use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ListPhoneNumbersV2.html">ListPhoneNumbersV2</a> API. It returns the new phone number ARN that can be used to tag phone number resources.</p> </important>',
      operationId: 'ListPhoneNumbers',
    },
  })
