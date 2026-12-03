import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetImportJobSummarySchema,
  DatasetImportJobsSchema,
  DateSchema,
  FailureReasonSchema,
  ImportModeSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDatasetImportJobsRequestSchema,
  ListDatasetImportJobsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListdatasetimportjobsModel } from './model'

export const xAmzTargetAmazonpersonalizeListdatasetimportjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetImportJobSummary: DatasetImportJobSummarySchema,
    DatasetImportJobs: DatasetImportJobsSchema,
    Date: DateSchema,
    FailureReason: FailureReasonSchema,
    ImportMode: ImportModeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDatasetImportJobsRequest: ListDatasetImportJobsRequestSchema,
    ListDatasetImportJobsResponse: ListDatasetImportJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonpersonalizeListdatasetimportjobsModel.ListDatasetImportJobsQuery,
      headers: XAmzTargetAmazonpersonalizeListdatasetimportjobsModel.ListDatasetImportJobsHeaders,
      body: 'ListDatasetImportJobsRequest',
      response: {
        200: 'ListDatasetImportJobsResponse',
        480: 'InvalidInputException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of dataset import jobs that use the given dataset. When a dataset is not specified, all the dataset import jobs associated with the account are listed. The response provides the properties for each dataset import job, including the Amazon Resource Name (ARN). For more information on dataset import jobs, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
        operationId: 'ListDatasetImportJobs',
      },
    },
  )
