import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConfigurationsExportIdSchema,
  ContinuousExportDescriptionSchema,
  ContinuousExportDescriptionsSchema,
  ContinuousExportIdsSchema,
  ContinuousExportStatusSchema,
  DataSourceSchema,
  DescribeContinuousExportsMaxResultsSchema,
  DescribeContinuousExportsRequestSchema,
  DescribeContinuousExportsResponseSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NextTokenSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  SchemaStorageConfigSchema,
  ServerInternalErrorExceptionSchema,
  StringSchema,
  StringMax255Schema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101DescribecontinuousexportsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Describecontinuousexports = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    ConfigurationsExportId: ConfigurationsExportIdSchema,
    ContinuousExportDescription: ContinuousExportDescriptionSchema,
    ContinuousExportDescriptions: ContinuousExportDescriptionsSchema,
    ContinuousExportIds: ContinuousExportIdsSchema,
    ContinuousExportStatus: ContinuousExportStatusSchema,
    DataSource: DataSourceSchema,
    DescribeContinuousExportsMaxResults: DescribeContinuousExportsMaxResultsSchema,
    DescribeContinuousExportsRequest: DescribeContinuousExportsRequestSchema,
    DescribeContinuousExportsResponse: DescribeContinuousExportsResponseSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NextToken: NextTokenSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    SchemaStorageConfig: SchemaStorageConfigSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    String: StringSchema,
    StringMax255: StringMax255Schema,
    TimeStamp: TimeStampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsposeidonserviceV20151101DescribecontinuousexportsModel.DescribeContinuousExportsQuery,
      headers:
        XAmzTargetAwsposeidonserviceV20151101DescribecontinuousexportsModel.DescribeContinuousExportsHeaders,
      body: 'DescribeContinuousExportsRequest',
      response: {
        200: 'DescribeContinuousExportsResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'OperationNotPermittedException',
        485: 'ResourceNotFoundException',
        486: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          'Lists exports as specified by ID. All continuous exports associated with your user account can be listed if you call <code>DescribeContinuousExports</code> as is without passing any parameters.',
        operationId: 'DescribeContinuousExports',
      },
    },
  )
