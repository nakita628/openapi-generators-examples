import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  ListProjectsRequestSchema,
  ListProjectsResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  ProjectArnSchema,
  ProjectIdSchema,
  ProjectSummarySchema,
  ProjectsListSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419ListprojectsModel } from './model'

export const xAmzTargetCodestar20170419Listprojects = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListProjectsRequest: ListProjectsRequestSchema,
    ListProjectsResult: ListProjectsResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ProjectArn: ProjectArnSchema,
    ProjectId: ProjectIdSchema,
    ProjectSummary: ProjectSummarySchema,
    ProjectsList: ProjectsListSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.ListProjects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419ListprojectsModel.ListProjectsHeaders,
    body: 'ListProjectsRequest',
    response: {
      200: 'ListProjectsResult',
      480: 'InvalidNextTokenException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists all projects in AWS CodeStar associated with your AWS account.',
      operationId: 'ListProjects',
    },
  })
