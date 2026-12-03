import { Elysia } from 'elysia'
import {
  DisplayLanguageCodeSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LanguageSchema,
  LanguageCodeStringSchema,
  LanguagesListSchema,
  ListLanguagesRequestSchema,
  ListLanguagesResponseSchema,
  LocalizedNameStringSchema,
  MaxResultsIntegerSchema,
  NextTokenSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedDisplayLanguageCodeExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshinefrontendservice20170701ListlanguagesModel } from './model'

export const xAmzTargetAwsshinefrontendservice20170701Listlanguages = new Elysia()
  .model({
    DisplayLanguageCode: DisplayLanguageCodeSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Language: LanguageSchema,
    LanguageCodeString: LanguageCodeStringSchema,
    LanguagesList: LanguagesListSchema,
    ListLanguagesRequest: ListLanguagesRequestSchema,
    ListLanguagesResponse: ListLanguagesResponseSchema,
    LocalizedNameString: LocalizedNameStringSchema,
    MaxResultsInteger: MaxResultsIntegerSchema,
    NextToken: NextTokenSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedDisplayLanguageCodeException: UnsupportedDisplayLanguageCodeExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsshinefrontendservice20170701ListlanguagesModel.ListLanguagesQuery,
      headers: XAmzTargetAwsshinefrontendservice20170701ListlanguagesModel.ListLanguagesHeaders,
      body: 'ListLanguagesRequest',
      response: {
        200: 'ListLanguagesResponse',
        480: 'InvalidParameterValueException',
        481: 'TooManyRequestsException',
        482: 'UnsupportedDisplayLanguageCodeException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Provides a list of languages (RFC-5646 codes and names) that Amazon Translate supports.',
        operationId: 'ListLanguages',
      },
    },
  )
