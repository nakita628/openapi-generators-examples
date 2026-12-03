import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  BooleanSchema,
  ConfigurationsDownloadUrlSchema,
  ConfigurationsExportIdSchema,
  DescribeExportConfigurationsRequestSchema,
  DescribeExportConfigurationsResponseSchema,
  ExportIdsSchema,
  ExportInfoSchema,
  ExportRequestTimeSchema,
  ExportStatusSchema,
  ExportStatusMessageSchema,
  ExportsInfoSchema,
  HomeRegionNotSetExceptionSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalErrorExceptionSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101DescribeexportconfigurationsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Describeexportconfigurations = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    Boolean: BooleanSchema,
    ConfigurationsDownloadUrl: ConfigurationsDownloadUrlSchema,
    ConfigurationsExportId: ConfigurationsExportIdSchema,
    DescribeExportConfigurationsRequest: DescribeExportConfigurationsRequestSchema,
    DescribeExportConfigurationsResponse: DescribeExportConfigurationsResponseSchema,
    ExportIds: ExportIdsSchema,
    ExportInfo: ExportInfoSchema,
    ExportRequestTime: ExportRequestTimeSchema,
    ExportStatus: ExportStatusSchema,
    ExportStatusMessage: ExportStatusMessageSchema,
    ExportsInfo: ExportsInfoSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    TimeStamp: TimeStampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101DescribeexportconfigurationsModel.DescribeExportConfigurationsHeaders,
      body: 'DescribeExportConfigurationsRequest',
      response: {
        200: 'DescribeExportConfigurationsResponse',
        480: 'AuthorizationErrorException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterException',
        483: 'InvalidParameterValueException',
        484: 'ServerInternalErrorException',
        485: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          ' <code>DescribeExportConfigurations</code> is deprecated. Use <a href="https://docs.aws.amazon.com/application-discovery/latest/APIReference/API_DescribeExportTasks.html">DescribeExportTasks</a>, instead.',
        operationId: 'DescribeExportConfigurations',
      },
    },
  )
