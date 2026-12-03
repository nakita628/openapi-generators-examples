import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetInstanceStateRequestSchema,
  GetInstanceStateResultSchema,
  InstanceStateSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetinstancestateModel } from './model'

export const xAmzTargetLightsail20161128Getinstancestate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetInstanceStateRequest: GetInstanceStateRequestSchema,
    GetInstanceStateResult: GetInstanceStateResultSchema,
    InstanceState: InstanceStateSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetInstanceState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetinstancestateModel.GetInstanceStateHeaders,
    body: 'GetInstanceStateRequest',
    response: {
      200: 'GetInstanceStateResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'OperationFailureException',
      484: 'AccessDeniedException',
      485: 'AccountSetupInProgressException',
      486: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description: 'Returns the state of a specific instance. Works on one instance at a time.',
      operationId: 'GetInstanceState',
    },
  })
