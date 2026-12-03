import { Elysia } from 'elysia'
import {
  BookingOptionsSchema,
  BooleanSchema,
  DirectoryUnavailableExceptionSchema,
  EmailAddressInUseExceptionSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidConfigurationExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  NameAvailabilityExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  UpdateResourceRequestSchema,
  UpdateResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceUpdateresourceModel } from './model'

export const xAmzTargetWorkmailserviceUpdateresource = new Elysia()
  .model({
    BookingOptions: BookingOptionsSchema,
    Boolean: BooleanSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EmailAddressInUseException: EmailAddressInUseExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidConfigurationException: InvalidConfigurationExceptionSchema,
    MailDomainNotFoundException: MailDomainNotFoundExceptionSchema,
    MailDomainStateException: MailDomainStateExceptionSchema,
    NameAvailabilityException: NameAvailabilityExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    UpdateResourceRequest: UpdateResourceRequestSchema,
    UpdateResourceResponse: UpdateResourceResponseSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.UpdateResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceUpdateresourceModel.UpdateResourceHeaders,
    body: 'UpdateResourceRequest',
    response: {
      200: 'UpdateResourceResponse',
      480: 'DirectoryUnavailableException',
      481: 'EntityNotFoundException',
      482: 'EntityStateException',
      483: 'InvalidConfigurationException',
      484: 'EmailAddressInUseException',
      485: 'MailDomainNotFoundException',
      486: 'MailDomainStateException',
      487: 'NameAvailabilityException',
      488: 'OrganizationNotFoundException',
      489: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Updates data for the resource. To have the latest information, it must be preceded by a <a>DescribeResource</a> call. The dataset in the request should be the one expected when performing another <code>DescribeResource</code> call.',
      operationId: 'UpdateResource',
    },
  })
