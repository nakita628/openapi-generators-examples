import { Elysia } from 'elysia'
import {
  DeviceIdSchema,
  EntityIdentifierSchema,
  EntityNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ListMobileDeviceAccessOverridesRequestSchema,
  ListMobileDeviceAccessOverridesResponseSchema,
  MaxResultsSchema,
  MobileDeviceAccessOverrideSchema,
  MobileDeviceAccessOverridesListSchema,
  MobileDeviceAccessRuleDescriptionSchema,
  MobileDeviceAccessRuleEffectSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  TimestampSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListmobiledeviceaccessoverridesModel } from './model'

export const xAmzTargetWorkmailserviceListmobiledeviceaccessoverrides = new Elysia()
  .model({
    DeviceId: DeviceIdSchema,
    EntityIdentifier: EntityIdentifierSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListMobileDeviceAccessOverridesRequest: ListMobileDeviceAccessOverridesRequestSchema,
    ListMobileDeviceAccessOverridesResponse: ListMobileDeviceAccessOverridesResponseSchema,
    MaxResults: MaxResultsSchema,
    MobileDeviceAccessOverride: MobileDeviceAccessOverrideSchema,
    MobileDeviceAccessOverridesList: MobileDeviceAccessOverridesListSchema,
    MobileDeviceAccessRuleDescription: MobileDeviceAccessRuleDescriptionSchema,
    MobileDeviceAccessRuleEffect: MobileDeviceAccessRuleEffectSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Timestamp: TimestampSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetWorkmailserviceListmobiledeviceaccessoverridesModel.ListMobileDeviceAccessOverridesQuery,
      headers:
        XAmzTargetWorkmailserviceListmobiledeviceaccessoverridesModel.ListMobileDeviceAccessOverridesHeaders,
      body: 'ListMobileDeviceAccessOverridesRequest',
      response: {
        200: 'ListMobileDeviceAccessOverridesResponse',
        480: 'InvalidParameterException',
        481: 'OrganizationNotFoundException',
        482: 'OrganizationStateException',
        483: 'EntityNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Lists all the mobile device access overrides for any given combination of WorkMail organization, user, or device.',
        operationId: 'ListMobileDeviceAccessOverrides',
      },
    },
  )
