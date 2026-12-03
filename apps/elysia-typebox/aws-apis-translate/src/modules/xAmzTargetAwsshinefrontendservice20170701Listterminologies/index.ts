import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  DirectionalitySchema,
  EncryptionKeySchema,
  EncryptionKeyIDSchema,
  EncryptionKeyTypeSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LanguageCodeStringSchema,
  LanguageCodeStringListSchema,
  ListTerminologiesRequestSchema,
  ListTerminologiesResponseSchema,
  MaxResultsIntegerSchema,
  NextTokenSchema,
  ResourceNameSchema,
  TerminologyArnSchema,
  TerminologyDataFormatSchema,
  TerminologyPropertiesSchema,
  TerminologyPropertiesListSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnboundedLengthStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshinefrontendservice20170701ListterminologiesModel } from './model'

export const xAmzTargetAwsshinefrontendservice20170701Listterminologies = new Elysia()
  .model({
    Description: DescriptionSchema,
    Directionality: DirectionalitySchema,
    EncryptionKey: EncryptionKeySchema,
    EncryptionKeyID: EncryptionKeyIDSchema,
    EncryptionKeyType: EncryptionKeyTypeSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LanguageCodeString: LanguageCodeStringSchema,
    LanguageCodeStringList: LanguageCodeStringListSchema,
    ListTerminologiesRequest: ListTerminologiesRequestSchema,
    ListTerminologiesResponse: ListTerminologiesResponseSchema,
    MaxResultsInteger: MaxResultsIntegerSchema,
    NextToken: NextTokenSchema,
    ResourceName: ResourceNameSchema,
    TerminologyArn: TerminologyArnSchema,
    TerminologyDataFormat: TerminologyDataFormatSchema,
    TerminologyProperties: TerminologyPropertiesSchema,
    TerminologyPropertiesList: TerminologyPropertiesListSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnboundedLengthString: UnboundedLengthStringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsshinefrontendservice20170701ListterminologiesModel.ListTerminologiesQuery,
      headers:
        XAmzTargetAwsshinefrontendservice20170701ListterminologiesModel.ListTerminologiesHeaders,
      body: 'ListTerminologiesRequest',
      response: {
        200: 'ListTerminologiesResponse',
        480: 'InvalidParameterValueException',
        481: 'TooManyRequestsException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Provides a list of custom terminologies associated with your account.',
        operationId: 'ListTerminologies',
      },
    },
  )
