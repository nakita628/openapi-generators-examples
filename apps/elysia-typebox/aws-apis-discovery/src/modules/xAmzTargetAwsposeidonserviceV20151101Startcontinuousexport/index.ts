import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConfigurationsExportIdSchema,
  ConflictErrorExceptionSchema,
  DataSourceSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceInUseExceptionSchema,
  S3BucketSchema,
  SchemaStorageConfigSchema,
  ServerInternalErrorExceptionSchema,
  StartContinuousExportRequestSchema,
  StartContinuousExportResponseSchema,
  StringSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101StartcontinuousexportModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Startcontinuousexport = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    ConfigurationsExportId: ConfigurationsExportIdSchema,
    ConflictErrorException: ConflictErrorExceptionSchema,
    DataSource: DataSourceSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    S3Bucket: S3BucketSchema,
    SchemaStorageConfig: SchemaStorageConfigSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    StartContinuousExportRequest: StartContinuousExportRequestSchema,
    StartContinuousExportResponse: StartContinuousExportResponseSchema,
    String: StringSchema,
    TimeStamp: TimeStampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101StartcontinuousexportModel.StartContinuousExportHeaders,
      body: 'StartContinuousExportRequest',
      response: {
        200: 'StartContinuousExportResponse',
        480: 'ConflictErrorException',
        481: 'AuthorizationErrorException',
        482: 'InvalidParameterException',
        483: 'InvalidParameterValueException',
        484: 'ServerInternalErrorException',
        485: 'OperationNotPermittedException',
        486: 'ResourceInUseException',
        487: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description: "Start the continuous flow of agent's discovered data into Amazon Athena.",
        operationId: 'StartContinuousExport',
      },
    },
  )
