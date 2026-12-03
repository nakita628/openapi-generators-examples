import { Elysia } from 'elysia'
import {
  BlueprintNamesSchema,
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListBlueprintsRequestSchema,
  ListBlueprintsResponseSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
  PageSizeSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListblueprintsModel } from './model'

export const xAmzTargetAwsglueListblueprints = new Elysia()
  .model({
    BlueprintNames: BlueprintNamesSchema,
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListBlueprintsRequest: ListBlueprintsRequestSchema,
    ListBlueprintsResponse: ListBlueprintsResponseSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    PageSize: PageSizeSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListBlueprints', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListblueprintsModel.ListBlueprintsQuery,
    headers: XAmzTargetAwsglueListblueprintsModel.ListBlueprintsHeaders,
    body: 'ListBlueprintsRequest',
    response: {
      200: 'ListBlueprintsResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Lists all the blueprint names in an account.',
      operationId: 'ListBlueprints',
    },
  })
