import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetCelebrityInfoRequestSchema,
  GetCelebrityInfoResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  KnownGenderSchema,
  KnownGenderTypeSchema,
  ProvisionedThroughputExceededExceptionSchema,
  RekognitionUniqueIdSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  UrlSchema,
  UrlsSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceGetcelebrityinfoModel } from './model'

export const xAmzTargetRekognitionserviceGetcelebrityinfo = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetCelebrityInfoRequest: GetCelebrityInfoRequestSchema,
    GetCelebrityInfoResponse: GetCelebrityInfoResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KnownGender: KnownGenderSchema,
    KnownGenderType: KnownGenderTypeSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    RekognitionUniqueId: RekognitionUniqueIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Url: UrlSchema,
    Urls: UrlsSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.GetCelebrityInfo', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceGetcelebrityinfoModel.GetCelebrityInfoHeaders,
    body: 'GetCelebrityInfoRequest',
    response: {
      200: 'GetCelebrityInfoResponse',
      480: 'InvalidParameterException',
      481: 'AccessDeniedException',
      482: 'InternalServerError',
      483: 'ThrottlingException',
      484: 'ProvisionedThroughputExceededException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the name and additional information about a celebrity based on their Amazon Rekognition ID. The additional information is returned as an array of URLs. If there is no additional information about the celebrity, this list is empty.</p> <p>For more information, see Getting information about a celebrity in the Amazon Rekognition Developer Guide.</p> <p>This operation requires permissions to perform the <code>rekognition:GetCelebrityInfo</code> action. </p>',
      operationId: 'GetCelebrityInfo',
    },
  })
