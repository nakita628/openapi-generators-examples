import { Elysia } from 'elysia'
import {
  DeviceIdSchema,
  EntityIdentifierSchema,
  EntityNotFoundExceptionSchema,
  GetMobileDeviceAccessOverrideRequestSchema,
  GetMobileDeviceAccessOverrideResponseSchema,
  InvalidParameterExceptionSchema,
  MobileDeviceAccessRuleDescriptionSchema,
  MobileDeviceAccessRuleEffectSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceGetmobiledeviceaccessoverrideModel } from './model'

export const xAmzTargetWorkmailserviceGetmobiledeviceaccessoverride = new Elysia()
  .model({
    DeviceId: DeviceIdSchema,
    EntityIdentifier: EntityIdentifierSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetMobileDeviceAccessOverrideRequest: GetMobileDeviceAccessOverrideRequestSchema,
    GetMobileDeviceAccessOverrideResponse: GetMobileDeviceAccessOverrideResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MobileDeviceAccessRuleDescription: MobileDeviceAccessRuleDescriptionSchema,
    MobileDeviceAccessRuleEffect: MobileDeviceAccessRuleEffectSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceGetmobiledeviceaccessoverrideModel.GetMobileDeviceAccessOverrideHeaders,
    body: 'GetMobileDeviceAccessOverrideRequest',
    response: {
      200: 'GetMobileDeviceAccessOverrideResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'EntityNotFoundException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Gets the mobile device access override for the given WorkMail organization, user, and device.',
      operationId: 'GetMobileDeviceAccessOverride',
    },
  })
