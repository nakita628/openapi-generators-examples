import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  AllowedAccessControlTagsSchema,
  CreateSecurityProfileResponseSchema,
  DescribeSecurityProfileResponseSchema,
  DuplicateResourceExceptionSchema,
  InstanceIdSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecurityProfileSchema,
  SecurityProfileDescriptionSchema,
  SecurityProfileIdSchema,
  SecurityProfileNameSchema,
  SecurityProfilePermissionSchema,
  SecurityProfilePolicyValueSchema,
  TagMapSchema,
  TagRestrictedResourceListSchema,
  TagRestrictedResourceNameSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { SecurityProfilesModel } from './model'

export const securityProfiles = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AllowedAccessControlTags: AllowedAccessControlTagsSchema,
    CreateSecurityProfileResponse: CreateSecurityProfileResponseSchema,
    DescribeSecurityProfileResponse: DescribeSecurityProfileResponseSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    InstanceId: InstanceIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityProfile: SecurityProfileSchema,
    SecurityProfileDescription: SecurityProfileDescriptionSchema,
    SecurityProfileId: SecurityProfileIdSchema,
    SecurityProfileName: SecurityProfileNameSchema,
    SecurityProfilePermission: SecurityProfilePermissionSchema,
    SecurityProfilePolicyValue: SecurityProfilePolicyValueSchema,
    TagMap: TagMapSchema,
    TagRestrictedResourceList: TagRestrictedResourceListSchema,
    TagRestrictedResourceName: TagRestrictedResourceNameSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .put('/security-profiles/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SecurityProfilesModel.CreateSecurityProfileParams,
    headers: SecurityProfilesModel.CreateSecurityProfileHeaders,
    body: SecurityProfilesModel.CreateSecurityProfileBody,
    response: {
      200: 'CreateSecurityProfileResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'LimitExceededException',
      483: 'DuplicateResourceException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates a security profile.</p>',
      operationId: 'CreateSecurityProfile',
    },
  })
  .get('/security-profiles/:InstanceId/:SecurityProfileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SecurityProfilesModel.DescribeSecurityProfileParams,
    headers: SecurityProfilesModel.DescribeSecurityProfileHeaders,
    response: {
      200: 'DescribeSecurityProfileResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Gets basic information about the security profle.</p>',
      operationId: 'DescribeSecurityProfile',
    },
  })
  .post('/security-profiles/:InstanceId/:SecurityProfileId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SecurityProfilesModel.UpdateSecurityProfileParams,
    headers: SecurityProfilesModel.UpdateSecurityProfileHeaders,
    body: SecurityProfilesModel.UpdateSecurityProfileBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates a security profile.</p>',
      operationId: 'UpdateSecurityProfile',
    },
  })
  .delete('/security-profiles/:InstanceId/:SecurityProfileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SecurityProfilesModel.DeleteSecurityProfileParams,
    headers: SecurityProfilesModel.DeleteSecurityProfileHeaders,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
      485: 'AccessDeniedException',
      486: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes a security profile.</p>',
      operationId: 'DeleteSecurityProfile',
    },
  })
