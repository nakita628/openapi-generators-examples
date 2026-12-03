import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetExportJobSummarySchema,
  DatasetExportJobsSchema,
  DateSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDatasetExportJobsRequestSchema,
  ListDatasetExportJobsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListdatasetexportjobsModel } from './model'

export const xAmzTargetAmazonpersonalizeListdatasetexportjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetExportJobSummary: DatasetExportJobSummarySchema,
    DatasetExportJobs: DatasetExportJobsSchema,
    Date: DateSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDatasetExportJobsRequest: ListDatasetExportJobsRequestSchema,
    ListDatasetExportJobsResponse: ListDatasetExportJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonpersonalizeListdatasetexportjobsModel.ListDatasetExportJobsQuery,
      headers: XAmzTargetAmazonpersonalizeListdatasetexportjobsModel.ListDatasetExportJobsHeaders,
      body: 'ListDatasetExportJobsRequest',
      response: {
        200: 'ListDatasetExportJobsResponse',
        480: 'InvalidInputException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of dataset export jobs that use the given dataset. When a dataset is not specified, all the dataset export jobs associated with the account are listed. The response provides the properties for each dataset export job, including the Amazon Resource Name (ARN). For more information on dataset export jobs, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
        operationId: 'ListDatasetExportJobs',
      },
    },
  )
