import { Elysia } from 'elysia'
import {
  BatchDeleteBuildsInputSchema,
  BatchDeleteBuildsOutputSchema,
  BuildIdsSchema,
  BuildNotDeletedSchema,
  BuildsNotDeletedSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006BatchdeletebuildsModel } from './model'

export const xAmzTargetCodebuild20161006Batchdeletebuilds = new Elysia()
  .model({
    BatchDeleteBuildsInput: BatchDeleteBuildsInputSchema,
    BatchDeleteBuildsOutput: BatchDeleteBuildsOutputSchema,
    BuildIds: BuildIdsSchema,
    BuildNotDeleted: BuildNotDeletedSchema,
    BuildsNotDeleted: BuildsNotDeletedSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.BatchDeleteBuilds', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006BatchdeletebuildsModel.BatchDeleteBuildsHeaders,
    body: 'BatchDeleteBuildsInput',
    response: { 200: 'BatchDeleteBuildsOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description: 'Deletes one or more builds.',
      operationId: 'BatchDeleteBuilds',
    },
  })
