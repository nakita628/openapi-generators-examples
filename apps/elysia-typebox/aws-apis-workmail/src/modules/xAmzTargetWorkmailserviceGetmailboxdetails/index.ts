import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  GetMailboxDetailsRequestSchema,
  GetMailboxDetailsResponseSchema,
  MailboxQuotaSchema,
  MailboxSizeSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceGetmailboxdetailsModel } from './model'

export const xAmzTargetWorkmailserviceGetmailboxdetails = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetMailboxDetailsRequest: GetMailboxDetailsRequestSchema,
    GetMailboxDetailsResponse: GetMailboxDetailsResponseSchema,
    MailboxQuota: MailboxQuotaSchema,
    MailboxSize: MailboxSizeSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.GetMailboxDetails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceGetmailboxdetailsModel.GetMailboxDetailsHeaders,
    body: 'GetMailboxDetailsRequest',
    response: {
      200: 'GetMailboxDetailsResponse',
      480: 'OrganizationNotFoundException',
      481: 'OrganizationStateException',
      482: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description: "Requests a user's mailbox details for a specified organization and user.",
      operationId: 'GetMailboxDetails',
    },
  })
