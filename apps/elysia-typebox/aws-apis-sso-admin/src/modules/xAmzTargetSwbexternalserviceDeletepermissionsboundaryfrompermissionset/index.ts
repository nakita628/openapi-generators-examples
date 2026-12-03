import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeletePermissionsBoundaryFromPermissionSetRequestSchema,
  DeletePermissionsBoundaryFromPermissionSetResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDeletepermissionsboundaryfrompermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceDeletepermissionsboundaryfrompermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeletePermissionsBoundaryFromPermissionSetRequest:
      DeletePermissionsBoundaryFromPermissionSetRequestSchema,
    DeletePermissionsBoundaryFromPermissionSetResponse:
      DeletePermissionsBoundaryFromPermissionSetResponseSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceDeletepermissionsboundaryfrompermissionsetModel.DeletePermissionsBoundaryFromPermissionSetHeaders,
      body: 'DeletePermissionsBoundaryFromPermissionSetRequest',
      response: {
        200: 'DeletePermissionsBoundaryFromPermissionSetResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Deletes the permissions boundary from a specified <a>PermissionSet</a>.',
        operationId: 'DeletePermissionsBoundaryFromPermissionSet',
      },
    },
  )
