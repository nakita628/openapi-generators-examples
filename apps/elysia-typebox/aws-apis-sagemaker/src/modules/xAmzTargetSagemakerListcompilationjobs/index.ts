import { Elysia } from 'elysia'
import {
  CompilationJobArnSchema,
  CompilationJobStatusSchema,
  CompilationJobSummariesSchema,
  CompilationJobSummarySchema,
  CreationTimeSchema,
  EntityNameSchema,
  LastModifiedTimeSchema,
  ListCompilationJobsRequestSchema,
  ListCompilationJobsResponseSchema,
  ListCompilationJobsSortBySchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
  TargetDeviceSchema,
  TargetPlatformAcceleratorSchema,
  TargetPlatformArchSchema,
  TargetPlatformOsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListcompilationjobsModel } from './model'

export const xAmzTargetSagemakerListcompilationjobs = new Elysia()
  .model({
    CompilationJobArn: CompilationJobArnSchema,
    CompilationJobStatus: CompilationJobStatusSchema,
    CompilationJobSummaries: CompilationJobSummariesSchema,
    CompilationJobSummary: CompilationJobSummarySchema,
    CreationTime: CreationTimeSchema,
    EntityName: EntityNameSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ListCompilationJobsRequest: ListCompilationJobsRequestSchema,
    ListCompilationJobsResponse: ListCompilationJobsResponseSchema,
    ListCompilationJobsSortBy: ListCompilationJobsSortBySchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    TargetDevice: TargetDeviceSchema,
    TargetPlatformAccelerator: TargetPlatformAcceleratorSchema,
    TargetPlatformArch: TargetPlatformArchSchema,
    TargetPlatformOs: TargetPlatformOsSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListCompilationJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListcompilationjobsModel.ListCompilationJobsQuery,
    headers: XAmzTargetSagemakerListcompilationjobsModel.ListCompilationJobsHeaders,
    body: 'ListCompilationJobsRequest',
    response: { 200: 'ListCompilationJobsResponse' },
    detail: {
      tags: [],
      description:
        '<p>Lists model compilation jobs that satisfy various filters.</p> <p>To create a model compilation job, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateCompilationJob.html">CreateCompilationJob</a>. To get information about a particular model compilation job you have created, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeCompilationJob.html">DescribeCompilationJob</a>.</p>',
      operationId: 'ListCompilationJobs',
    },
  })
