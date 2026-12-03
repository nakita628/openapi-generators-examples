import { Elysia } from 'elysia'
import {
  ClientTokenSchema,
  DoesNotExistExceptionSchema,
  IdempotentParameterMismatchSchema,
  InternalServerErrorSchema,
  MaintenanceWindowDescriptionSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowNameSchema,
  MaintenanceWindowResourceTypeSchema,
  MaintenanceWindowTargetIdSchema,
  OwnerInformationSchema,
  RegisterTargetWithMaintenanceWindowRequestSchema,
  RegisterTargetWithMaintenanceWindowResultSchema,
  ResourceLimitExceededExceptionSchema,
  TargetSchema,
  TargetKeySchema,
  TargetValueSchema,
  TargetValuesSchema,
  TargetsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmRegistertargetwithmaintenancewindowModel } from './model'

export const xAmzTargetAmazonssmRegistertargetwithmaintenancewindow = new Elysia()
  .model({
    ClientToken: ClientTokenSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    IdempotentParameterMismatch: IdempotentParameterMismatchSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowDescription: MaintenanceWindowDescriptionSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowName: MaintenanceWindowNameSchema,
    MaintenanceWindowResourceType: MaintenanceWindowResourceTypeSchema,
    MaintenanceWindowTargetId: MaintenanceWindowTargetIdSchema,
    OwnerInformation: OwnerInformationSchema,
    RegisterTargetWithMaintenanceWindowRequest: RegisterTargetWithMaintenanceWindowRequestSchema,
    RegisterTargetWithMaintenanceWindowResult: RegisterTargetWithMaintenanceWindowResultSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    Target: TargetSchema,
    TargetKey: TargetKeySchema,
    TargetValue: TargetValueSchema,
    TargetValues: TargetValuesSchema,
    Targets: TargetsSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmRegistertargetwithmaintenancewindowModel.RegisterTargetWithMaintenanceWindowHeaders,
    body: 'RegisterTargetWithMaintenanceWindowRequest',
    response: {
      200: 'RegisterTargetWithMaintenanceWindowResult',
      480: 'IdempotentParameterMismatch',
      481: 'DoesNotExistException',
      482: 'ResourceLimitExceededException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Registers a target with a maintenance window.',
      operationId: 'RegisterTargetWithMaintenanceWindow',
    },
  })
