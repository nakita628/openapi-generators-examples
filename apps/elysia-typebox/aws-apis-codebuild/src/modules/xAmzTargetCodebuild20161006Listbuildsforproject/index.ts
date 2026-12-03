import { Elysia } from 'elysia'
import {
  BuildIdsSchema,
  InvalidInputExceptionSchema,
  ListBuildsForProjectInputSchema,
  ListBuildsForProjectOutputSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListbuildsforprojectModel } from './model'

export const xAmzTargetCodebuild20161006Listbuildsforproject = new Elysia()
  .model({
    BuildIds: BuildIdsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListBuildsForProjectInput: ListBuildsForProjectInputSchema,
    ListBuildsForProjectOutput: ListBuildsForProjectOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=CodeBuild_20161006.ListBuildsForProject',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetCodebuild20161006ListbuildsforprojectModel.ListBuildsForProjectQuery,
      headers: XAmzTargetCodebuild20161006ListbuildsforprojectModel.ListBuildsForProjectHeaders,
      body: 'ListBuildsForProjectInput',
      response: {
        200: 'ListBuildsForProjectOutput',
        480: 'InvalidInputException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Gets a list of build identifiers for the specified build project, with each build identifier representing a single build.',
        operationId: 'ListBuildsForProject',
      },
    },
  )
