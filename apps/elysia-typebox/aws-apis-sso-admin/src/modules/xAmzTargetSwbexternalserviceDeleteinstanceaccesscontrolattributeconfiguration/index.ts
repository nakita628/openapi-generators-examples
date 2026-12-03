import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteInstanceAccessControlAttributeConfigurationRequestSchema,
  DeleteInstanceAccessControlAttributeConfigurationResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDeleteinstanceaccesscontrolattributeconfigurationModel } from './model'

export const xAmzTargetSwbexternalserviceDeleteinstanceaccesscontrolattributeconfiguration =
  new Elysia()
    .model({
      AccessDeniedException: AccessDeniedExceptionSchema,
      ConflictException: ConflictExceptionSchema,
      DeleteInstanceAccessControlAttributeConfigurationRequest:
        DeleteInstanceAccessControlAttributeConfigurationRequestSchema,
      DeleteInstanceAccessControlAttributeConfigurationResponse:
        DeleteInstanceAccessControlAttributeConfigurationResponseSchema,
      InstanceArn: InstanceArnSchema,
      InternalServerException: InternalServerExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetSwbexternalserviceDeleteinstanceaccesscontrolattributeconfigurationModel.DeleteInstanceAccessControlAttributeConfigurationHeaders,
        body: 'DeleteInstanceAccessControlAttributeConfigurationRequest',
        response: {
          200: 'DeleteInstanceAccessControlAttributeConfigurationResponse',
          480: 'InternalServerException',
          481: 'AccessDeniedException',
          482: 'ThrottlingException',
          483: 'ValidationException',
          484: 'ResourceNotFoundException',
          485: 'ConflictException',
        },
        detail: {
          tags: [],
          description:
            'Disables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance and deletes all of the attribute mappings that have been configured. Once deleted, any attributes that are received from an identity source and any custom attributes you have previously configured will not be passed. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.',
          operationId: 'DeleteInstanceAccessControlAttributeConfiguration',
        },
      },
    )
