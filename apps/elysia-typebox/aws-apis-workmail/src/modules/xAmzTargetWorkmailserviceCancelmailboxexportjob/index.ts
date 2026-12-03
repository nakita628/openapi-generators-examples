import { Elysia } from 'elysia'
import {
  CancelMailboxExportJobRequestSchema,
  CancelMailboxExportJobResponseSchema,
  EntityNotFoundExceptionSchema,
  IdempotencyClientTokenSchema,
  InvalidParameterExceptionSchema,
  MailboxExportJobIdSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceCancelmailboxexportjobModel } from './model'

export const xAmzTargetWorkmailserviceCancelmailboxexportjob = new Elysia()
  .model({
    CancelMailboxExportJobRequest: CancelMailboxExportJobRequestSchema,
    CancelMailboxExportJobResponse: CancelMailboxExportJobResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IdempotencyClientToken: IdempotencyClientTokenSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MailboxExportJobId: MailboxExportJobIdSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.CancelMailboxExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceCancelmailboxexportjobModel.CancelMailboxExportJobHeaders,
    body: 'CancelMailboxExportJobRequest',
    response: {
      200: 'CancelMailboxExportJobResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Cancels a mailbox export job.</p> <note> <p>If the mailbox export job is near completion, it might not be possible to cancel it.</p> </note>',
      operationId: 'CancelMailboxExportJob',
    },
  })
