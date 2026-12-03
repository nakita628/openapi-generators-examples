import { Elysia } from 'elysia'
import {
  ArnSchema,
  ArnsSchema,
  CreatedAtSchema,
  FilterSchema,
  FilterValuesSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ListWorldExportJobsResponseSchema,
  NameSchema,
  OutputLocationSchema,
  PaginationTokenSchema,
  S3BucketSchema,
  S3KeySchema,
  ThrottlingExceptionSchema,
  WorldExportJobStatusSchema,
  WorldExportJobSummariesSchema,
  WorldExportJobSummarySchema,
} from '../../components/schemas'
import { ListworldexportjobsModel } from './model'

export const listworldexportjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    Arns: ArnsSchema,
    CreatedAt: CreatedAtSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListWorldExportJobsResponse: ListWorldExportJobsResponseSchema,
    Name: NameSchema,
    OutputLocation: OutputLocationSchema,
    PaginationToken: PaginationTokenSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    WorldExportJobStatus: WorldExportJobStatusSchema,
    WorldExportJobSummaries: WorldExportJobSummariesSchema,
    WorldExportJobSummary: WorldExportJobSummarySchema,
  })
  .post('/listWorldExportJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListworldexportjobsModel.ListWorldExportJobsQuery,
    headers: ListworldexportjobsModel.ListWorldExportJobsHeaders,
    body: ListworldexportjobsModel.ListWorldExportJobsBody,
    response: {
      200: 'ListWorldExportJobsResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Lists world export jobs.',
      operationId: 'ListWorldExportJobs',
    },
  })
