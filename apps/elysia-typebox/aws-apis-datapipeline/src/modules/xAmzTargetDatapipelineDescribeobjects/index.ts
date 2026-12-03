import { Elysia } from 'elysia'
import {
  DescribeObjectsInputSchema,
  DescribeObjectsOutputSchema,
  FieldSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  PipelineObjectSchema,
  PipelineObjectListSchema,
  BooleanSchema,
  FieldListSchema,
  FieldNameStringSchema,
  FieldStringValueSchema,
  IdSchema,
  IdListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineDescribeobjectsModel } from './model'

export const xAmzTargetDatapipelineDescribeobjects = new Elysia()
  .model({
    DescribeObjectsInput: DescribeObjectsInputSchema,
    DescribeObjectsOutput: DescribeObjectsOutputSchema,
    Field: FieldSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    PipelineObject: PipelineObjectSchema,
    PipelineObjectList: PipelineObjectListSchema,
    Boolean: BooleanSchema,
    FieldList: FieldListSchema,
    FieldNameString: FieldNameStringSchema,
    FieldStringValue: FieldStringValueSchema,
    Id: IdSchema,
    IdList: IdListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.DescribeObjects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDatapipelineDescribeobjectsModel.DescribeObjectsQuery,
    headers: XAmzTargetDatapipelineDescribeobjectsModel.DescribeObjectsHeaders,
    body: 'DescribeObjectsInput',
    response: {
      200: 'DescribeObjectsOutput',
      480: 'InternalServiceError',
      481: 'InvalidRequestException',
      482: 'PipelineNotFoundException',
      483: 'PipelineDeletedException',
    },
    detail: {
      tags: [],
      description:
        'Gets the object definitions for a set of objects associated with the pipeline. Object definitions are composed of a set of fields that define the properties of the object.',
      operationId: 'DescribeObjects',
    },
  })
