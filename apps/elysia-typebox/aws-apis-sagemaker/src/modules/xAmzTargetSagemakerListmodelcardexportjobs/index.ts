import { Elysia } from 'elysia'
import {
  EntityNameSchema,
  IntegerSchema,
  ListModelCardExportJobsRequestSchema,
  ListModelCardExportJobsResponseSchema,
  MaxResultsSchema,
  ModelCardExportJobArnSchema,
  ModelCardExportJobSortBySchema,
  ModelCardExportJobSortOrderSchema,
  ModelCardExportJobStatusSchema,
  ModelCardExportJobSummarySchema,
  ModelCardExportJobSummaryListSchema,
  NextTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmodelcardexportjobsModel } from './model'

export const xAmzTargetSagemakerListmodelcardexportjobs = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    Integer: IntegerSchema,
    ListModelCardExportJobsRequest: ListModelCardExportJobsRequestSchema,
    ListModelCardExportJobsResponse: ListModelCardExportJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelCardExportJobArn: ModelCardExportJobArnSchema,
    ModelCardExportJobSortBy: ModelCardExportJobSortBySchema,
    ModelCardExportJobSortOrder: ModelCardExportJobSortOrderSchema,
    ModelCardExportJobStatus: ModelCardExportJobStatusSchema,
    ModelCardExportJobSummary: ModelCardExportJobSummarySchema,
    ModelCardExportJobSummaryList: ModelCardExportJobSummaryListSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListModelCardExportJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmodelcardexportjobsModel.ListModelCardExportJobsQuery,
    headers: XAmzTargetSagemakerListmodelcardexportjobsModel.ListModelCardExportJobsHeaders,
    body: 'ListModelCardExportJobsRequest',
    response: { 200: 'ListModelCardExportJobsResponse' },
    detail: {
      tags: [],
      description: 'List the export jobs for the Amazon SageMaker Model Card.',
      operationId: 'ListModelCardExportJobs',
    },
  })
