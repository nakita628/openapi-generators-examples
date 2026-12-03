import { Elysia } from 'elysia'
import {
  ApplicationModeSchema,
  ApplicationNameSchema,
  ApplicationStatusSchema,
  ApplicationSummariesSchema,
  ApplicationSummarySchema,
  ApplicationVersionIdSchema,
  InvalidRequestExceptionSchema,
  ListApplicationsInputLimitSchema,
  ListApplicationsRequestSchema,
  ListApplicationsResponseSchema,
  ResourceARNSchema,
  RuntimeEnvironmentSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523ListapplicationsModel } from './model'

export const xAmzTargetKinesisanalytics20180523Listapplications = new Elysia()
  .model({
    ApplicationMode: ApplicationModeSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationStatus: ApplicationStatusSchema,
    ApplicationSummaries: ApplicationSummariesSchema,
    ApplicationSummary: ApplicationSummarySchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListApplicationsInputLimit: ListApplicationsInputLimitSchema,
    ListApplicationsRequest: ListApplicationsRequestSchema,
    ListApplicationsResponse: ListApplicationsResponseSchema,
    ResourceARN: ResourceARNSchema,
    RuntimeEnvironment: RuntimeEnvironmentSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20180523.ListApplications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20180523ListapplicationsModel.ListApplicationsHeaders,
    body: 'ListApplicationsRequest',
    response: { 200: 'ListApplicationsResponse', 480: 'InvalidRequestException' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Kinesis Data Analytics applications in your account. For each application, the response includes the application name, Amazon Resource Name (ARN), and status. </p> <p>If you want detailed information about a specific application, use <a>DescribeApplication</a>.</p>',
      operationId: 'ListApplications',
    },
  })
