import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  MailboxQuotaSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  UpdateMailboxQuotaRequestSchema,
  UpdateMailboxQuotaResponseSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceUpdatemailboxquotaModel } from './model'

export const xAmzTargetWorkmailserviceUpdatemailboxquota = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MailboxQuota: MailboxQuotaSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    UpdateMailboxQuotaRequest: UpdateMailboxQuotaRequestSchema,
    UpdateMailboxQuotaResponse: UpdateMailboxQuotaResponseSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.UpdateMailboxQuota', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceUpdatemailboxquotaModel.UpdateMailboxQuotaHeaders,
    body: 'UpdateMailboxQuotaRequest',
    response: {
      200: 'UpdateMailboxQuotaResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'EntityNotFoundException',
      484: 'EntityStateException',
    },
    detail: {
      tags: [],
      description: "Updates a user's current mailbox quota for a specified organization and user.",
      operationId: 'UpdateMailboxQuota',
    },
  })
