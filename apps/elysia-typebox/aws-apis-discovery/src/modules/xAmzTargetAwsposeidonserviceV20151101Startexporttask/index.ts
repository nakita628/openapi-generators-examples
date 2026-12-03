import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConditionSchema,
  ConfigurationsExportIdSchema,
  ExportDataFormatSchema,
  ExportDataFormatsSchema,
  ExportFilterSchema,
  ExportFiltersSchema,
  FilterNameSchema,
  FilterValueSchema,
  FilterValuesSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalErrorExceptionSchema,
  StartExportTaskRequestSchema,
  StartExportTaskResponseSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101StartexporttaskModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Startexporttask = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    Condition: ConditionSchema,
    ConfigurationsExportId: ConfigurationsExportIdSchema,
    ExportDataFormat: ExportDataFormatSchema,
    ExportDataFormats: ExportDataFormatsSchema,
    ExportFilter: ExportFilterSchema,
    ExportFilters: ExportFiltersSchema,
    FilterName: FilterNameSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    StartExportTaskRequest: StartExportTaskRequestSchema,
    StartExportTaskResponse: StartExportTaskResponseSchema,
    TimeStamp: TimeStampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsposeidonserviceV20151101StartexporttaskModel.StartExportTaskHeaders,
      body: 'StartExportTaskRequest',
      response: {
        200: 'StartExportTaskResponse',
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
          '<p> Begins the export of discovered data to an S3 bucket.</p> <p> If you specify <code>agentIds</code> in a filter, the task exports up to 72 hours of detailed data collected by the identified Application Discovery Agent, including network, process, and performance details. A time range for exported agent data may be set by using <code>startTime</code> and <code>endTime</code>. Export of detailed agent data is limited to five concurrently running exports. </p> <p> If you do not include an <code>agentIds</code> filter, summary data is exported that includes both Amazon Web Services Agentless Discovery Connector data and summary data from Amazon Web Services Discovery Agents. Export of summary data is limited to two exports per day. </p>',
        operationId: 'StartExportTask',
      },
    },
  )
