import { Elysia } from 'elysia'
import {
  ArnSchema,
  ComputeTypeSchema,
  DataSourceNamesSchema,
  FilterSchema,
  FilterValuesSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedAtSchema,
  ListSimulationJobsResponseSchema,
  NameSchema,
  PaginationTokenSchema,
  RobotApplicationNamesSchema,
  SimulationApplicationNamesSchema,
  SimulationJobStatusSchema,
  SimulationJobSummariesSchema,
  SimulationJobSummarySchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { ListsimulationjobsModel } from './model'

export const listsimulationjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    ComputeType: ComputeTypeSchema,
    DataSourceNames: DataSourceNamesSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedAt: LastUpdatedAtSchema,
    ListSimulationJobsResponse: ListSimulationJobsResponseSchema,
    Name: NameSchema,
    PaginationToken: PaginationTokenSchema,
    RobotApplicationNames: RobotApplicationNamesSchema,
    SimulationApplicationNames: SimulationApplicationNamesSchema,
    SimulationJobStatus: SimulationJobStatusSchema,
    SimulationJobSummaries: SimulationJobSummariesSchema,
    SimulationJobSummary: SimulationJobSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/listSimulationJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListsimulationjobsModel.ListSimulationJobsQuery,
    headers: ListsimulationjobsModel.ListSimulationJobsHeaders,
    body: ListsimulationjobsModel.ListSimulationJobsBody,
    response: {
      200: 'ListSimulationJobsResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of simulation jobs. You can optionally provide filters to retrieve specific simulation jobs. ',
      operationId: 'ListSimulationJobs',
    },
  })
