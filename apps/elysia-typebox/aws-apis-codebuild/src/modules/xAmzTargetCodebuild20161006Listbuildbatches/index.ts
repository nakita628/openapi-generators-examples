import { Elysia } from 'elysia'
import {
  BuildBatchFilterSchema,
  BuildBatchIdsSchema,
  InvalidInputExceptionSchema,
  ListBuildBatchesInputSchema,
  ListBuildBatchesOutputSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  SortOrderTypeSchema,
  StatusTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListbuildbatchesModel } from './model'

export const xAmzTargetCodebuild20161006Listbuildbatches = new Elysia()
  .model({
    BuildBatchFilter: BuildBatchFilterSchema,
    BuildBatchIds: BuildBatchIdsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListBuildBatchesInput: ListBuildBatchesInputSchema,
    ListBuildBatchesOutput: ListBuildBatchesOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    SortOrderType: SortOrderTypeSchema,
    StatusType: StatusTypeSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.ListBuildBatches', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodebuild20161006ListbuildbatchesModel.ListBuildBatchesQuery,
    headers: XAmzTargetCodebuild20161006ListbuildbatchesModel.ListBuildBatchesHeaders,
    body: 'ListBuildBatchesInput',
    response: { 200: 'ListBuildBatchesOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description: 'Retrieves the identifiers of your build batches in the current region.',
      operationId: 'ListBuildBatches',
    },
  })
