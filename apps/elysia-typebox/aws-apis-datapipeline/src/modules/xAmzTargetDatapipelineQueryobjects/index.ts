import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  OperatorSchema,
  OperatorTypeSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  QuerySchema,
  QueryObjectsInputSchema,
  QueryObjectsOutputSchema,
  SelectorSchema,
  SelectorListSchema,
  BooleanSchema,
  IdSchema,
  IdListSchema,
  IntSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineQueryobjectsModel } from './model'

export const xAmzTargetDatapipelineQueryobjects = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Operator: OperatorSchema,
    OperatorType: OperatorTypeSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    Query: QuerySchema,
    QueryObjectsInput: QueryObjectsInputSchema,
    QueryObjectsOutput: QueryObjectsOutputSchema,
    Selector: SelectorSchema,
    SelectorList: SelectorListSchema,
    Boolean: BooleanSchema,
    Id: IdSchema,
    IdList: IdListSchema,
    Int: IntSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.QueryObjects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDatapipelineQueryobjectsModel.QueryObjectsQuery,
    headers: XAmzTargetDatapipelineQueryobjectsModel.QueryObjectsHeaders,
    body: 'QueryObjectsInput',
    response: {
      200: 'QueryObjectsOutput',
      480: 'PipelineNotFoundException',
      481: 'PipelineDeletedException',
      482: 'InternalServiceError',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Queries the specified pipeline for the names of objects that match the specified set of conditions.',
      operationId: 'QueryObjects',
    },
  })
