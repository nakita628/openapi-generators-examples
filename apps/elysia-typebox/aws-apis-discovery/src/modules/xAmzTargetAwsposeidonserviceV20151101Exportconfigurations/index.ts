import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConfigurationsExportIdSchema,
  ExportConfigurationsResponseSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101ExportconfigurationsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Exportconfigurations = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    ConfigurationsExportId: ConfigurationsExportIdSchema,
    ExportConfigurationsResponse: ExportConfigurationsResponseSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsposeidonserviceV20151101ExportconfigurationsModel.ExportConfigurationsHeaders,
    response: {
      200: 'ExportConfigurationsResponse',
      480: 'AuthorizationErrorException',
      481: 'InvalidParameterException',
      482: 'InvalidParameterValueException',
      483: 'ServerInternalErrorException',
      484: 'OperationNotPermittedException',
      485: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deprecated. Use <code>StartExportTask</code> instead.</p> <p>Exports all discovered configuration data to an Amazon S3 bucket or an application that enables you to view and evaluate the data. Data includes tags and tag associations, processes, connections, servers, and system performance. This API returns an export ID that you can query using the <i>DescribeExportConfigurations</i> API. The system imposes a limit of two configuration exports in six hours.</p>',
      operationId: 'ExportConfigurations',
    },
  })
