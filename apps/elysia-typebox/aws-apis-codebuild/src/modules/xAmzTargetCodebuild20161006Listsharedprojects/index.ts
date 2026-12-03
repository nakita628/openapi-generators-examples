import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  ListSharedProjectsInputSchema,
  ListSharedProjectsOutputSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  ProjectArnsSchema,
  SharedResourceSortByTypeSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListsharedprojectsModel } from './model'

export const xAmzTargetCodebuild20161006Listsharedprojects = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    ListSharedProjectsInput: ListSharedProjectsInputSchema,
    ListSharedProjectsOutput: ListSharedProjectsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    ProjectArns: ProjectArnsSchema,
    SharedResourceSortByType: SharedResourceSortByTypeSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.ListSharedProjects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodebuild20161006ListsharedprojectsModel.ListSharedProjectsQuery,
    headers: XAmzTargetCodebuild20161006ListsharedprojectsModel.ListSharedProjectsHeaders,
    body: 'ListSharedProjectsInput',
    response: { 200: 'ListSharedProjectsOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description:
        ' Gets a list of projects that are shared with other Amazon Web Services accounts or users. ',
      operationId: 'ListSharedProjects',
    },
  })
