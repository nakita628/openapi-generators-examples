import { Elysia } from 'elysia'
import {
  DeviceIdSchema,
  EntityIdentifierSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  MobileDeviceAccessRuleDescriptionSchema,
  MobileDeviceAccessRuleEffectSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PutMobileDeviceAccessOverrideRequestSchema,
  PutMobileDeviceAccessOverrideResponseSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailservicePutmobiledeviceaccessoverrideModel } from './model'

export const xAmzTargetWorkmailservicePutmobiledeviceaccessoverride = new Elysia()
  .model({
    DeviceId: DeviceIdSchema,
    EntityIdentifier: EntityIdentifierSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MobileDeviceAccessRuleDescription: MobileDeviceAccessRuleDescriptionSchema,
    MobileDeviceAccessRuleEffect: MobileDeviceAccessRuleEffectSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    PutMobileDeviceAccessOverrideRequest: PutMobileDeviceAccessOverrideRequestSchema,
    PutMobileDeviceAccessOverrideResponse: PutMobileDeviceAccessOverrideResponseSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailservicePutmobiledeviceaccessoverrideModel.PutMobileDeviceAccessOverrideHeaders,
    body: 'PutMobileDeviceAccessOverrideRequest',
    response: {
      200: 'PutMobileDeviceAccessOverrideResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'EntityNotFoundException',
      484: 'EntityStateException',
    },
    detail: {
      tags: [],
      description:
        'Creates or updates a mobile device access override for the given WorkMail organization, user, and device.',
      operationId: 'PutMobileDeviceAccessOverride',
    },
  })
