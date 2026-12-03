import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  IDSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListProjectsResponseSchema,
  NameSchema,
  NextTokenSchema,
  ProjectSummariesSchema,
  ProjectSummarySchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { ProjectsPortalidModel } from './model'

export const projectsPortalid = new Elysia()
  .model({
    Description: DescriptionSchema,
    ID: IDSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListProjectsResponse: ListProjectsResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ProjectSummaries: ProjectSummariesSchema,
    ProjectSummary: ProjectSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .get('/projects#portalId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProjectsPortalidModel.ListProjectsQuery,
    headers: ProjectsPortalidModel.ListProjectsHeaders,
    response: {
      200: 'ListProjectsResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a paginated list of projects for an IoT SiteWise Monitor portal.',
      operationId: 'ListProjects',
    },
  })
