import { Elysia } from 'elysia'
import {
  AccessControlAttributeSchema,
  AccessControlAttributeKeySchema,
  AccessControlAttributeListSchema,
  AccessControlAttributeValueSchema,
  AccessControlAttributeValueSourceSchema,
  AccessControlAttributeValueSourceListSchema,
  AccessDeniedExceptionSchema,
  DescribeInstanceAccessControlAttributeConfigurationRequestSchema,
  DescribeInstanceAccessControlAttributeConfigurationResponseSchema,
  InstanceAccessControlAttributeConfigurationSchema,
  InstanceAccessControlAttributeConfigurationStatusSchema,
  InstanceAccessControlAttributeConfigurationStatusReasonSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDescribeinstanceaccesscontrolattributeconfigurationModel } from './model'

export const xAmzTargetSwbexternalserviceDescribeinstanceaccesscontrolattributeconfiguration =
  new Elysia()
    .model({
      AccessControlAttribute: AccessControlAttributeSchema,
      AccessControlAttributeKey: AccessControlAttributeKeySchema,
      AccessControlAttributeList: AccessControlAttributeListSchema,
      AccessControlAttributeValue: AccessControlAttributeValueSchema,
      AccessControlAttributeValueSource: AccessControlAttributeValueSourceSchema,
      AccessControlAttributeValueSourceList: AccessControlAttributeValueSourceListSchema,
      AccessDeniedException: AccessDeniedExceptionSchema,
      DescribeInstanceAccessControlAttributeConfigurationRequest:
        DescribeInstanceAccessControlAttributeConfigurationRequestSchema,
      DescribeInstanceAccessControlAttributeConfigurationResponse:
        DescribeInstanceAccessControlAttributeConfigurationResponseSchema,
      InstanceAccessControlAttributeConfiguration:
        InstanceAccessControlAttributeConfigurationSchema,
      InstanceAccessControlAttributeConfigurationStatus:
        InstanceAccessControlAttributeConfigurationStatusSchema,
      InstanceAccessControlAttributeConfigurationStatusReason:
        InstanceAccessControlAttributeConfigurationStatusReasonSchema,
      InstanceArn: InstanceArnSchema,
      InternalServerException: InternalServerExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetSwbexternalserviceDescribeinstanceaccesscontrolattributeconfigurationModel.DescribeInstanceAccessControlAttributeConfigurationHeaders,
        body: 'DescribeInstanceAccessControlAttributeConfigurationRequest',
        response: {
          200: 'DescribeInstanceAccessControlAttributeConfigurationResponse',
          480: 'ResourceNotFoundException',
          481: 'InternalServerException',
          482: 'AccessDeniedException',
          483: 'ThrottlingException',
          484: 'ValidationException',
        },
        detail: {
          tags: [],
          description:
            'Returns the list of IAM Identity Center identity store attributes that have been configured to work with attributes-based access control (ABAC) for the specified IAM Identity Center instance. This will not return attributes configured and sent by an external identity provider. For more information about ABAC, see <a href="/singlesignon/latest/userguide/abac.html">Attribute-Based Access Control</a> in the <i>IAM Identity Center User Guide</i>.',
          operationId: 'DescribeInstanceAccessControlAttributeConfiguration',
        },
      },
    )
