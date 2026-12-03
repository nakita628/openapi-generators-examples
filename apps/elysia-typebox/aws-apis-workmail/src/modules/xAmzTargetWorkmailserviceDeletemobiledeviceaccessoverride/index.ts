import { Elysia } from 'elysia'
import {
  DeleteMobileDeviceAccessOverrideRequestSchema,
  DeleteMobileDeviceAccessOverrideResponseSchema,
  DeviceIdSchema,
  EntityIdentifierSchema,
  EntityNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeletemobiledeviceaccessoverrideModel } from './model'

export const xAmzTargetWorkmailserviceDeletemobiledeviceaccessoverride = new Elysia()
  .model({
    DeleteMobileDeviceAccessOverrideRequest: DeleteMobileDeviceAccessOverrideRequestSchema,
    DeleteMobileDeviceAccessOverrideResponse: DeleteMobileDeviceAccessOverrideResponseSchema,
    DeviceId: DeviceIdSchema,
    EntityIdentifier: EntityIdentifierSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkmailserviceDeletemobiledeviceaccessoverrideModel.DeleteMobileDeviceAccessOverrideHeaders,
      body: 'DeleteMobileDeviceAccessOverrideRequest',
      response: {
        200: 'DeleteMobileDeviceAccessOverrideResponse',
        480: 'InvalidParameterException',
        481: 'OrganizationNotFoundException',
        482: 'OrganizationStateException',
        483: 'EntityNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the mobile device access override for the given WorkMail organization, user, and device.</p> <note> <p>Deleting already deleted and non-existing overrides does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
        operationId: 'DeleteMobileDeviceAccessOverride',
      },
    },
  )
