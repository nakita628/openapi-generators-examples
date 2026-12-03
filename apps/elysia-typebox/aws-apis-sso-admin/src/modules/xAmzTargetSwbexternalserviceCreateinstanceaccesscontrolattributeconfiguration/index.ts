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
  CreateInstanceAccessControlAttributeConfigurationRequestSchema,
  CreateInstanceAccessControlAttributeConfigurationResponseSchema,
  InstanceAccessControlAttributeConfigurationSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceCreateinstanceaccesscontrolattributeconfigurationModel } from './model'

export const xAmzTargetSwbexternalserviceCreateinstanceaccesscontrolattributeconfiguration =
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
      CreateInstanceAccessControlAttributeConfigurationRequest:
        CreateInstanceAccessControlAttributeConfigurationRequestSchema,
      CreateInstanceAccessControlAttributeConfigurationResponse:
        CreateInstanceAccessControlAttributeConfigurationResponseSchema,
      InstanceAccessControlAttributeConfiguration:
        InstanceAccessControlAttributeConfigurationSchema,
      InstanceArn: InstanceArnSchema,
      InternalServerException: InternalServerExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetSwbexternalserviceCreateinstanceaccesscontrolattributeconfigurationModel.CreateInstanceAccessControlAttributeConfigurationHeaders,
        body: 'CreateInstanceAccessControlAttributeConfigurationRequest',
        response: {
          200: 'CreateInstanceAccessControlAttributeConfigurationResponse',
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
            '<p>Enables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance. You can also specify new attributes to add to your ABAC configuration during the enabling process. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.</p> <note> <p>After a successful response, call <code>DescribeInstanceAccessControlAttributeConfiguration</code> to validate that <code>InstanceAccessControlAttributeConfiguration</code> was created.</p> </note>',
          operationId: 'CreateInstanceAccessControlAttributeConfiguration',
        },
      },
    )
