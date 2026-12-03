import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConfigurationsExportIdSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalErrorExceptionSchema,
  StopContinuousExportRequestSchema,
  StopContinuousExportResponseSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101StopcontinuousexportModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Stopcontinuousexport = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    ConfigurationsExportId: ConfigurationsExportIdSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    StopContinuousExportRequest: StopContinuousExportRequestSchema,
    StopContinuousExportResponse: StopContinuousExportResponseSchema,
    TimeStamp: TimeStampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101StopcontinuousexportModel.StopContinuousExportHeaders,
      body: 'StopContinuousExportRequest',
      response: {
        200: 'StopContinuousExportResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'OperationNotPermittedException',
        485: 'ResourceNotFoundException',
        486: 'ResourceInUseException',
        487: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description: "Stop the continuous flow of agent's discovered data into Amazon Athena.",
        operationId: 'StopContinuousExport',
      },
    },
  )
