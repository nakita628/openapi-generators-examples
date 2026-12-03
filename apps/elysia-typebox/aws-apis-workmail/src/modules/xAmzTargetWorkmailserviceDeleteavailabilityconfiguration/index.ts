import { Elysia } from 'elysia'
import {
  DeleteAvailabilityConfigurationRequestSchema,
  DeleteAvailabilityConfigurationResponseSchema,
  DomainNameSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeleteavailabilityconfigurationModel } from './model'

export const xAmzTargetWorkmailserviceDeleteavailabilityconfiguration = new Elysia()
  .model({
    DeleteAvailabilityConfigurationRequest: DeleteAvailabilityConfigurationRequestSchema,
    DeleteAvailabilityConfigurationResponse: DeleteAvailabilityConfigurationResponseSchema,
    DomainName: DomainNameSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkmailserviceDeleteavailabilityconfigurationModel.DeleteAvailabilityConfigurationHeaders,
      body: 'DeleteAvailabilityConfigurationRequest',
      response: {
        200: 'DeleteAvailabilityConfigurationResponse',
        480: 'OrganizationNotFoundException',
        481: 'OrganizationStateException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
        operationId: 'DeleteAvailabilityConfiguration',
      },
    },
  )
