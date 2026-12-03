import { Elysia } from 'elysia'
import {
  BuildBatchFilterSchema,
  BuildBatchIdsSchema,
  InvalidInputExceptionSchema,
  ListBuildBatchesForProjectInputSchema,
  ListBuildBatchesForProjectOutputSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  ResourceNotFoundExceptionSchema,
  SortOrderTypeSchema,
  StatusTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListbuildbatchesforprojectModel } from './model'

export const xAmzTargetCodebuild20161006Listbuildbatchesforproject = new Elysia()
  .model({
    BuildBatchFilter: BuildBatchFilterSchema,
    BuildBatchIds: BuildBatchIdsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListBuildBatchesForProjectInput: ListBuildBatchesForProjectInputSchema,
    ListBuildBatchesForProjectOutput: ListBuildBatchesForProjectOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SortOrderType: SortOrderTypeSchema,
    StatusType: StatusTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatchesForProject',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetCodebuild20161006ListbuildbatchesforprojectModel.ListBuildBatchesForProjectQuery,
      headers:
        XAmzTargetCodebuild20161006ListbuildbatchesforprojectModel.ListBuildBatchesForProjectHeaders,
      body: 'ListBuildBatchesForProjectInput',
      response: {
        200: 'ListBuildBatchesForProjectOutput',
        480: 'InvalidInputException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the identifiers of the build batches for a specific project.',
        operationId: 'ListBuildBatchesForProject',
      },
    },
  )
