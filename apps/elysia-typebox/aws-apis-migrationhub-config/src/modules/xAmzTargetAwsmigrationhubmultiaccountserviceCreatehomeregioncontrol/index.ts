import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ControlIdSchema,
  CreateHomeRegionControlRequestSchema,
  CreateHomeRegionControlResultSchema,
  DryRunSchema,
  DryRunOperationSchema,
  HomeRegionSchema,
  HomeRegionControlSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  RequestedTimeSchema,
  ServiceUnavailableExceptionSchema,
  TargetSchema,
  TargetIdSchema,
  TargetTypeSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrolModel } from './model'

export const xAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrol = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ControlId: ControlIdSchema,
    CreateHomeRegionControlRequest: CreateHomeRegionControlRequestSchema,
    CreateHomeRegionControlResult: CreateHomeRegionControlResultSchema,
    DryRun: DryRunSchema,
    DryRunOperation: DryRunOperationSchema,
    HomeRegion: HomeRegionSchema,
    HomeRegionControl: HomeRegionControlSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RequestedTime: RequestedTimeSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Target: TargetSchema,
    TargetId: TargetIdSchema,
    TargetType: TargetTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrolModel.CreateHomeRegionControlHeaders,
      body: 'CreateHomeRegionControlRequest',
      response: {
        200: 'CreateHomeRegionControlResult',
        480: 'InternalServerError',
        481: 'ServiceUnavailableException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'DryRunOperation',
        485: 'InvalidInputException',
      },
      detail: {
        tags: [],
        description: 'This API sets up the home region for the calling account only.',
        operationId: 'CreateHomeRegionControl',
      },
    },
  )
