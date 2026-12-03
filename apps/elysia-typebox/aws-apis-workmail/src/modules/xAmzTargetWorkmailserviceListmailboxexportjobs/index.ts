import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  InvalidParameterExceptionSchema,
  JobsSchema,
  ListMailboxExportJobsRequestSchema,
  ListMailboxExportJobsResponseSchema,
  MailboxExportJobSchema,
  MailboxExportJobIdSchema,
  MailboxExportJobStateSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PercentageSchema,
  S3BucketNameSchema,
  S3ObjectKeySchema,
  TimestampSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListmailboxexportjobsModel } from './model'

export const xAmzTargetWorkmailserviceListmailboxexportjobs = new Elysia()
  .model({
    Description: DescriptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Jobs: JobsSchema,
    ListMailboxExportJobsRequest: ListMailboxExportJobsRequestSchema,
    ListMailboxExportJobsResponse: ListMailboxExportJobsResponseSchema,
    MailboxExportJob: MailboxExportJobSchema,
    MailboxExportJobId: MailboxExportJobIdSchema,
    MailboxExportJobState: MailboxExportJobStateSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Percentage: PercentageSchema,
    S3BucketName: S3BucketNameSchema,
    S3ObjectKey: S3ObjectKeySchema,
    Timestamp: TimestampSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListMailboxExportJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListmailboxexportjobsModel.ListMailboxExportJobsQuery,
    headers: XAmzTargetWorkmailserviceListmailboxexportjobsModel.ListMailboxExportJobsHeaders,
    body: 'ListMailboxExportJobsRequest',
    response: {
      200: 'ListMailboxExportJobsResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Lists the mailbox export jobs started for the specified organization within the last seven days.',
      operationId: 'ListMailboxExportJobs',
    },
  })
