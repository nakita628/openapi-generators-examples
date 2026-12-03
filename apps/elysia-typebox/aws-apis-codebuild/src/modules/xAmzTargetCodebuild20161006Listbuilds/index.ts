import { Elysia } from 'elysia'
import {
  BuildIdsSchema,
  InvalidInputExceptionSchema,
  ListBuildsInputSchema,
  ListBuildsOutputSchema,
  NonEmptyStringSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListbuildsModel } from './model'

export const xAmzTargetCodebuild20161006Listbuilds = new Elysia()
  .model({
    BuildIds: BuildIdsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListBuildsInput: ListBuildsInputSchema,
    ListBuildsOutput: ListBuildsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.ListBuilds', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodebuild20161006ListbuildsModel.ListBuildsQuery,
    headers: XAmzTargetCodebuild20161006ListbuildsModel.ListBuildsHeaders,
    body: 'ListBuildsInput',
    response: { 200: 'ListBuildsOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description: 'Gets a list of build IDs, with each build ID representing a single build.',
      operationId: 'ListBuilds',
    },
  })
