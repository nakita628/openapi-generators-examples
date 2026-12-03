import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatedAtSchema,
  FilterSchema,
  FilterValuesSchema,
  FloorplanCountSchema,
  IntegerSchema,
  InteriorCountPerFloorplanSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ListWorldGenerationJobsResponseSchema,
  NameSchema,
  PaginationTokenSchema,
  ThrottlingExceptionSchema,
  WorldCountSchema,
  WorldGenerationJobStatusSchema,
  WorldGenerationJobSummariesSchema,
  WorldGenerationJobSummarySchema,
} from '../../components/schemas'
import { ListworldgenerationjobsModel } from './model'

export const listworldgenerationjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    FloorplanCount: FloorplanCountSchema,
    Integer: IntegerSchema,
    InteriorCountPerFloorplan: InteriorCountPerFloorplanSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListWorldGenerationJobsResponse: ListWorldGenerationJobsResponseSchema,
    Name: NameSchema,
    PaginationToken: PaginationTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    WorldCount: WorldCountSchema,
    WorldGenerationJobStatus: WorldGenerationJobStatusSchema,
    WorldGenerationJobSummaries: WorldGenerationJobSummariesSchema,
    WorldGenerationJobSummary: WorldGenerationJobSummarySchema,
  })
  .post('/listWorldGenerationJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListworldgenerationjobsModel.ListWorldGenerationJobsQuery,
    headers: ListworldgenerationjobsModel.ListWorldGenerationJobsHeaders,
    body: ListworldgenerationjobsModel.ListWorldGenerationJobsBody,
    response: {
      200: 'ListWorldGenerationJobsResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Lists world generator jobs.',
      operationId: 'ListWorldGenerationJobs',
    },
  })
