import { Elysia } from 'elysia'
import {
  DescribeMailboxExportJobRequestSchema,
  DescribeMailboxExportJobResponseSchema,
  DescriptionSchema,
  EntityNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  KmsKeyArnSchema,
  MailboxExportErrorInfoSchema,
  MailboxExportJobIdSchema,
  MailboxExportJobStateSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PercentageSchema,
  RoleArnSchema,
  S3BucketNameSchema,
  S3ObjectKeySchema,
  TimestampSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDescribemailboxexportjobModel } from './model'

export const xAmzTargetWorkmailserviceDescribemailboxexportjob = new Elysia()
  .model({
    DescribeMailboxExportJobRequest: DescribeMailboxExportJobRequestSchema,
    DescribeMailboxExportJobResponse: DescribeMailboxExportJobResponseSchema,
    Description: DescriptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    MailboxExportErrorInfo: MailboxExportErrorInfoSchema,
    MailboxExportJobId: MailboxExportJobIdSchema,
    MailboxExportJobState: MailboxExportJobStateSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Percentage: PercentageSchema,
    RoleArn: RoleArnSchema,
    S3BucketName: S3BucketNameSchema,
    S3ObjectKey: S3ObjectKeySchema,
    Timestamp: TimestampSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DescribeMailboxExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDescribemailboxexportjobModel.DescribeMailboxExportJobHeaders,
    body: 'DescribeMailboxExportJobRequest',
    response: {
      200: 'DescribeMailboxExportJobResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Describes the current status of a mailbox export job.',
      operationId: 'DescribeMailboxExportJob',
    },
  })
