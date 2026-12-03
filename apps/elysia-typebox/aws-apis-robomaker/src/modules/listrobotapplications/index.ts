import { Elysia } from 'elysia'
import {
  ArnSchema,
  FilterSchema,
  FilterValuesSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedAtSchema,
  ListRobotApplicationsResponseSchema,
  NameSchema,
  PaginationTokenSchema,
  RobotApplicationSummariesSchema,
  RobotApplicationSummarySchema,
  RobotSoftwareSuiteSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  ThrottlingExceptionSchema,
  VersionSchema,
} from '../../components/schemas'
import { ListrobotapplicationsModel } from './model'

export const listrobotapplications = new Elysia()
  .model({
    Arn: ArnSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedAt: LastUpdatedAtSchema,
    ListRobotApplicationsResponse: ListRobotApplicationsResponseSchema,
    Name: NameSchema,
    PaginationToken: PaginationTokenSchema,
    RobotApplicationSummaries: RobotApplicationSummariesSchema,
    RobotApplicationSummary: RobotApplicationSummarySchema,
    RobotSoftwareSuite: RobotSoftwareSuiteSchema,
    RobotSoftwareSuiteType: RobotSoftwareSuiteTypeSchema,
    RobotSoftwareSuiteVersionType: RobotSoftwareSuiteVersionTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Version: VersionSchema,
  })
  .post('/listRobotApplications', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListrobotapplicationsModel.ListRobotApplicationsQuery,
    headers: ListrobotapplicationsModel.ListRobotApplicationsHeaders,
    body: ListrobotapplicationsModel.ListRobotApplicationsBody,
    response: {
      200: 'ListRobotApplicationsResponse',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of robot application. You can optionally provide filters to retrieve specific robot applications.',
      operationId: 'ListRobotApplications',
    },
  })
