import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationStatusSchema,
  ApplicationVersionIdSchema,
  ApplicationVersionSummariesSchema,
  ApplicationVersionSummarySchema,
  InvalidArgumentExceptionSchema,
  ListApplicationVersionsInputLimitSchema,
  ListApplicationVersionsRequestSchema,
  ListApplicationVersionsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523ListapplicationversionsModel } from './model'

export const xAmzTargetKinesisanalytics20180523Listapplicationversions = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationStatus: ApplicationStatusSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    ApplicationVersionSummaries: ApplicationVersionSummariesSchema,
    ApplicationVersionSummary: ApplicationVersionSummarySchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListApplicationVersionsInputLimit: ListApplicationVersionsInputLimitSchema,
    ListApplicationVersionsRequest: ListApplicationVersionsRequestSchema,
    ListApplicationVersionsResponse: ListApplicationVersionsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523ListapplicationversionsModel.ListApplicationVersionsHeaders,
      body: 'ListApplicationVersionsRequest',
      response: {
        200: 'ListApplicationVersionsResponse',
        480: 'InvalidArgumentException',
        481: 'ResourceNotFoundException',
        482: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists all the versions for the specified application, including versions that were rolled back. The response also includes a summary of the configuration associated with each version.</p> <p>To get the complete description of a specific application version, invoke the <a>DescribeApplicationVersion</a> operation.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>',
        operationId: 'ListApplicationVersions',
      },
    },
  )
