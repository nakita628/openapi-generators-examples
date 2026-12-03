import { Elysia } from 'elysia'
import {
  BuildIdsSchema,
  BuildNotDeletedSchema,
  BuildsNotDeletedSchema,
  DeleteBuildBatchInputSchema,
  DeleteBuildBatchOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DeletebuildbatchModel } from './model'

export const xAmzTargetCodebuild20161006Deletebuildbatch = new Elysia()
  .model({
    BuildIds: BuildIdsSchema,
    BuildNotDeleted: BuildNotDeletedSchema,
    BuildsNotDeleted: BuildsNotDeletedSchema,
    DeleteBuildBatchInput: DeleteBuildBatchInputSchema,
    DeleteBuildBatchOutput: DeleteBuildBatchOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.DeleteBuildBatch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006DeletebuildbatchModel.DeleteBuildBatchHeaders,
    body: 'DeleteBuildBatchInput',
    response: { 200: 'DeleteBuildBatchOutput', 480: 'InvalidInputException' },
    detail: { tags: [], description: 'Deletes a batch build.', operationId: 'DeleteBuildBatch' },
  })
