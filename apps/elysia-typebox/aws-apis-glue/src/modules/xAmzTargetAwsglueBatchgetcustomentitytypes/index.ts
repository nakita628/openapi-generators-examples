import { Elysia } from 'elysia'
import {
  BatchGetCustomEntityTypesRequestSchema,
  BatchGetCustomEntityTypesResponseSchema,
  ContextWordsSchema,
  CustomEntityTypeSchema,
  CustomEntityTypeNamesSchema,
  CustomEntityTypesSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueBatchgetcustomentitytypesModel } from './model'

export const xAmzTargetAwsglueBatchgetcustomentitytypes = new Elysia()
  .model({
    BatchGetCustomEntityTypesRequest: BatchGetCustomEntityTypesRequestSchema,
    BatchGetCustomEntityTypesResponse: BatchGetCustomEntityTypesResponseSchema,
    ContextWords: ContextWordsSchema,
    CustomEntityType: CustomEntityTypeSchema,
    CustomEntityTypeNames: CustomEntityTypeNamesSchema,
    CustomEntityTypes: CustomEntityTypesSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueBatchgetcustomentitytypesModel.BatchGetCustomEntityTypesHeaders,
    body: 'BatchGetCustomEntityTypesRequest',
    response: {
      200: 'BatchGetCustomEntityTypesResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the details for the custom patterns specified by a list of names.',
      operationId: 'BatchGetCustomEntityTypes',
    },
  })
