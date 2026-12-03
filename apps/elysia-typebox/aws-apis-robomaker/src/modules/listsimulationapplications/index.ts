import { Elysia } from 'elysia'
import {
  ArnSchema,
  FilterSchema,
  FilterValuesSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedAtSchema,
  ListSimulationApplicationsResponseSchema,
  NameSchema,
  PaginationTokenSchema,
  RobotSoftwareSuiteSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SimulationApplicationSummariesSchema,
  SimulationApplicationSummarySchema,
  SimulationSoftwareSuiteSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  ThrottlingExceptionSchema,
  VersionSchema,
} from '../../components/schemas'
import { ListsimulationapplicationsModel } from './model'

export const listsimulationapplications = new Elysia()
  .model({
    Arn: ArnSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedAt: LastUpdatedAtSchema,
    ListSimulationApplicationsResponse: ListSimulationApplicationsResponseSchema,
    Name: NameSchema,
    PaginationToken: PaginationTokenSchema,
    RobotSoftwareSuite: RobotSoftwareSuiteSchema,
    RobotSoftwareSuiteType: RobotSoftwareSuiteTypeSchema,
    RobotSoftwareSuiteVersionType: RobotSoftwareSuiteVersionTypeSchema,
    SimulationApplicationSummaries: SimulationApplicationSummariesSchema,
    SimulationApplicationSummary: SimulationApplicationSummarySchema,
    SimulationSoftwareSuite: SimulationSoftwareSuiteSchema,
    SimulationSoftwareSuiteType: SimulationSoftwareSuiteTypeSchema,
    SimulationSoftwareSuiteVersionType: SimulationSoftwareSuiteVersionTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Version: VersionSchema,
  })
  .post('/listSimulationApplications', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListsimulationapplicationsModel.ListSimulationApplicationsQuery,
    headers: ListsimulationapplicationsModel.ListSimulationApplicationsHeaders,
    body: ListsimulationapplicationsModel.ListSimulationApplicationsBody,
    response: {
      200: 'ListSimulationApplicationsResponse',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of simulation applications. You can optionally provide filters to retrieve specific simulation applications. ',
      operationId: 'ListSimulationApplications',
    },
  })
