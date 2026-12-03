import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  EntityNotFoundExceptionSchema,
  IdempotencyClientTokenSchema,
  InvalidParameterExceptionSchema,
  KmsKeyArnSchema,
  LimitExceededExceptionSchema,
  MailboxExportJobIdSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  RoleArnSchema,
  S3BucketNameSchema,
  S3ObjectKeySchema,
  StartMailboxExportJobRequestSchema,
  StartMailboxExportJobResponseSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceStartmailboxexportjobModel } from './model'

export const xAmzTargetWorkmailserviceStartmailboxexportjob = new Elysia()
  .model({
    Description: DescriptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IdempotencyClientToken: IdempotencyClientTokenSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MailboxExportJobId: MailboxExportJobIdSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    RoleArn: RoleArnSchema,
    S3BucketName: S3BucketNameSchema,
    S3ObjectKey: S3ObjectKeySchema,
    StartMailboxExportJobRequest: StartMailboxExportJobRequestSchema,
    StartMailboxExportJobResponse: StartMailboxExportJobResponseSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.StartMailboxExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceStartmailboxexportjobModel.StartMailboxExportJobHeaders,
    body: 'StartMailboxExportJobRequest',
    response: {
      200: 'StartMailboxExportJobResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'EntityNotFoundException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Starts a mailbox export job to export MIME-format email messages and calendar items from the specified mailbox to the specified Amazon Simple Storage Service (Amazon S3) bucket. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/mail-export.html">Exporting mailbox content</a> in the <i>WorkMail Administrator Guide</i>.',
      operationId: 'StartMailboxExportJob',
    },
  })
