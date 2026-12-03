import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DestinationConfigurationSchema,
  InternalServerExceptionSchema,
  ListRecordingConfigurationsResponseSchema,
  PaginationTokenSchema,
  RecordingConfigurationArnSchema,
  RecordingConfigurationListSchema,
  RecordingConfigurationNameSchema,
  RecordingConfigurationStateSchema,
  RecordingConfigurationSummarySchema,
  S3DestinationBucketNameSchema,
  S3DestinationConfigurationSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListrecordingconfigurationsModel } from './model'

export const listrecordingconfigurations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DestinationConfiguration: DestinationConfigurationSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListRecordingConfigurationsResponse: ListRecordingConfigurationsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    RecordingConfigurationArn: RecordingConfigurationArnSchema,
    RecordingConfigurationList: RecordingConfigurationListSchema,
    RecordingConfigurationName: RecordingConfigurationNameSchema,
    RecordingConfigurationState: RecordingConfigurationStateSchema,
    RecordingConfigurationSummary: RecordingConfigurationSummarySchema,
    S3DestinationBucketName: S3DestinationBucketNameSchema,
    S3DestinationConfiguration: S3DestinationConfigurationSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListRecordingConfigurations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListrecordingconfigurationsModel.ListRecordingConfigurationsQuery,
    headers: ListrecordingconfigurationsModel.ListRecordingConfigurationsHeaders,
    body: ListrecordingconfigurationsModel.ListRecordingConfigurationsBody,
    response: {
      200: 'ListRecordingConfigurationsResponse',
      480: 'InternalServerException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Gets summary information about all recording configurations in your account, in the Amazon Web Services region where the API request is processed.',
      operationId: 'ListRecordingConfigurations',
    },
  })
