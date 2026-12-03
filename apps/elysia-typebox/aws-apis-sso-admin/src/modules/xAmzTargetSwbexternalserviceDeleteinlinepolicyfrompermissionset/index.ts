import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteInlinePolicyFromPermissionSetRequestSchema,
  DeleteInlinePolicyFromPermissionSetResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDeleteinlinepolicyfrompermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceDeleteinlinepolicyfrompermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteInlinePolicyFromPermissionSetRequest: DeleteInlinePolicyFromPermissionSetRequestSchema,
    DeleteInlinePolicyFromPermissionSetResponse: DeleteInlinePolicyFromPermissionSetResponseSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceDeleteinlinepolicyfrompermissionsetModel.DeleteInlinePolicyFromPermissionSetHeaders,
      body: 'DeleteInlinePolicyFromPermissionSetRequest',
      response: {
        200: 'DeleteInlinePolicyFromPermissionSetResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
        485: 'ConflictException',
      },
      detail: {
        tags: [],
        description: 'Deletes the inline policy from a specified permission set.',
        operationId: 'DeleteInlinePolicyFromPermissionSet',
      },
    },
  )
