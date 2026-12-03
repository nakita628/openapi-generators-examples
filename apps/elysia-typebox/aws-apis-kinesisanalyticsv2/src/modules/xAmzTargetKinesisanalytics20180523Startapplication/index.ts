import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationRestoreConfigurationSchema,
  ApplicationRestoreTypeSchema,
  BooleanObjectSchema,
  FlinkRunConfigurationSchema,
  IdSchema,
  InputStartingPositionSchema,
  InputStartingPositionConfigurationSchema,
  InvalidApplicationConfigurationExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RunConfigurationSchema,
  SnapshotNameSchema,
  SqlRunConfigurationSchema,
  SqlRunConfigurationsSchema,
  StartApplicationRequestSchema,
  StartApplicationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523StartapplicationModel } from './model'

export const xAmzTargetKinesisanalytics20180523Startapplication = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationRestoreConfiguration: ApplicationRestoreConfigurationSchema,
    ApplicationRestoreType: ApplicationRestoreTypeSchema,
    BooleanObject: BooleanObjectSchema,
    FlinkRunConfiguration: FlinkRunConfigurationSchema,
    Id: IdSchema,
    InputStartingPosition: InputStartingPositionSchema,
    InputStartingPositionConfiguration: InputStartingPositionConfigurationSchema,
    InvalidApplicationConfigurationException: InvalidApplicationConfigurationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RunConfiguration: RunConfigurationSchema,
    SnapshotName: SnapshotNameSchema,
    SqlRunConfiguration: SqlRunConfigurationSchema,
    SqlRunConfigurations: SqlRunConfigurationsSchema,
    StartApplicationRequest: StartApplicationRequestSchema,
    StartApplicationResponse: StartApplicationResponseSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20180523.StartApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20180523StartapplicationModel.StartApplicationHeaders,
    body: 'StartApplicationRequest',
    response: {
      200: 'StartApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidArgumentException',
      483: 'InvalidApplicationConfigurationException',
      484: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Starts the specified Kinesis Data Analytics application. After creating an application, you must exclusively call this operation to start your application.',
      operationId: 'StartApplication',
    },
  })
