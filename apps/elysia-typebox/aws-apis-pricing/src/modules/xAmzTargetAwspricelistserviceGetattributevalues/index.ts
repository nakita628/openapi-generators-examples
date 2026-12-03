import { Elysia } from 'elysia'
import {
  AttributeValueSchema,
  AttributeValueListSchema,
  BoxedIntegerSchema,
  ExpiredNextTokenExceptionSchema,
  GetAttributeValuesRequestSchema,
  GetAttributeValuesResponseSchema,
  InternalErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwspricelistserviceGetattributevaluesModel } from './model'

export const xAmzTargetAwspricelistserviceGetattributevalues = new Elysia()
  .model({
    AttributeValue: AttributeValueSchema,
    AttributeValueList: AttributeValueListSchema,
    BoxedInteger: BoxedIntegerSchema,
    ExpiredNextTokenException: ExpiredNextTokenExceptionSchema,
    GetAttributeValuesRequest: GetAttributeValuesRequestSchema,
    GetAttributeValuesResponse: GetAttributeValuesResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSPriceListService.GetAttributeValues', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwspricelistserviceGetattributevaluesModel.GetAttributeValuesQuery,
    headers: XAmzTargetAwspricelistserviceGetattributevaluesModel.GetAttributeValuesHeaders,
    body: 'GetAttributeValuesRequest',
    response: {
      200: 'GetAttributeValuesResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'InvalidNextTokenException',
      484: 'ExpiredNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of attribute values. Attributes are similar to the details in a Price List API offer file. For a list of available attributes, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/reading-an-offer.html#pps-defs">Offer File Definitions</a> in the <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-what-is.html">Billing and Cost Management User Guide</a>.',
      operationId: 'GetAttributeValues',
    },
  })
