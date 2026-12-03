import { Elysia } from 'elysia'
import {
  AccessControlAttributeSchema,
  AccessControlAttributeKeySchema,
  AccessControlAttributeListSchema,
  AccessControlAttributeValueSchema,
  AccessControlAttributeValueSourceSchema,
  AccessControlAttributeValueSourceListSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InstanceAccessControlAttributeConfigurationSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateInstanceAccessControlAttributeConfigurationRequestSchema,
  UpdateInstanceAccessControlAttributeConfigurationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceUpdateinstanceaccesscontrolattributeconfigurationModel } from './model'

export const xAmzTargetSwbexternalserviceUpdateinstanceaccesscontrolattributeconfiguration =
  new Elysia()
    .model({
      AccessControlAttribute: AccessControlAttributeSchema,
      AccessControlAttributeKey: AccessControlAttributeKeySchema,
      AccessControlAttributeList: AccessControlAttributeListSchema,
      AccessControlAttributeValue: AccessControlAttributeValueSchema,
      AccessControlAttributeValueSource: AccessControlAttributeValueSourceSchema,
      AccessControlAttributeValueSourceList: AccessControlAttributeValueSourceListSchema,
      AccessDeniedException: AccessDeniedExceptionSchema,
      ConflictException: ConflictExceptionSchema,
      InstanceAccessControlAttributeConfiguration:
        InstanceAccessControlAttributeConfigurationSchema,
      InstanceArn: InstanceArnSchema,
      InternalServerException: InternalServerExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      UpdateInstanceAccessControlAttributeConfigurationRequest:
        UpdateInstanceAccessControlAttributeConfigurationRequestSchema,
      UpdateInstanceAccessControlAttributeConfigurationResponse:
        UpdateInstanceAccessControlAttributeConfigurationResponseSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetSwbexternalserviceUpdateinstanceaccesscontrolattributeconfigurationModel.UpdateInstanceAccessControlAttributeConfigurationHeaders,
        body: 'UpdateInstanceAccessControlAttributeConfigurationRequest',
        response: {
          200: 'UpdateInstanceAccessControlAttributeConfigurationResponse',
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
            'Updates the IAM Identity Center identity store attributes that you can use with the IAM Identity Center instance for attributes-based access control (ABAC). When using an external identity provider as an identity source, you can pass attributes through the SAML assertion as an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center replaces the attribute value with the value from the IAM Identity Center identity store. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.',
          operationId: 'UpdateInstanceAccessControlAttributeConfiguration',
        },
      },
    )
