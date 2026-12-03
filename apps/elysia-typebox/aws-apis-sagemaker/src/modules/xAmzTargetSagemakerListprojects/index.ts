import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  ListProjectsInputSchema,
  ListProjectsOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ProjectArnSchema,
  ProjectEntityNameSchema,
  ProjectIdSchema,
  ProjectSortBySchema,
  ProjectSortOrderSchema,
  ProjectStatusSchema,
  ProjectSummarySchema,
  ProjectSummaryListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListprojectsModel } from './model'

export const xAmzTargetSagemakerListprojects = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    ListProjectsInput: ListProjectsInputSchema,
    ListProjectsOutput: ListProjectsOutputSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ProjectArn: ProjectArnSchema,
    ProjectEntityName: ProjectEntityNameSchema,
    ProjectId: ProjectIdSchema,
    ProjectSortBy: ProjectSortBySchema,
    ProjectSortOrder: ProjectSortOrderSchema,
    ProjectStatus: ProjectStatusSchema,
    ProjectSummary: ProjectSummarySchema,
    ProjectSummaryList: ProjectSummaryListSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListProjects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListprojectsModel.ListProjectsQuery,
    headers: XAmzTargetSagemakerListprojectsModel.ListProjectsHeaders,
    body: 'ListProjectsInput',
    response: { 200: 'ListProjectsOutput' },
    detail: {
      tags: [],
      description: 'Gets a list of the projects in an Amazon Web Services account.',
      operationId: 'ListProjects',
    },
  })
