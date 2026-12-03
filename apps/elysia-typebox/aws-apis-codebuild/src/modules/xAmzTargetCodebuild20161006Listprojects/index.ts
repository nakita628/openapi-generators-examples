import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  ListProjectsInputSchema,
  ListProjectsOutputSchema,
  NonEmptyStringSchema,
  ProjectNamesSchema,
  ProjectSortByTypeSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListprojectsModel } from './model'

export const xAmzTargetCodebuild20161006Listprojects = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    ListProjectsInput: ListProjectsInputSchema,
    ListProjectsOutput: ListProjectsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    ProjectNames: ProjectNamesSchema,
    ProjectSortByType: ProjectSortByTypeSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.ListProjects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodebuild20161006ListprojectsModel.ListProjectsQuery,
    headers: XAmzTargetCodebuild20161006ListprojectsModel.ListProjectsHeaders,
    body: 'ListProjectsInput',
    response: { 200: 'ListProjectsOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description:
        'Gets a list of build project names, with each build project name representing a single build project.',
      operationId: 'ListProjects',
    },
  })
