import { Elysia } from 'elysia'
import {
  CreateDimensionResponseSchema,
  DeleteDimensionResponseSchema,
  DescribeDimensionResponseSchema,
  DimensionArnSchema,
  DimensionNameSchema,
  DimensionNamesSchema,
  DimensionStringValueSchema,
  DimensionStringValuesSchema,
  DimensionTypeSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListDimensionsResponseSchema,
  NextTokenSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateDimensionResponseSchema,
} from '../../components/schemas'
import { DimensionsModel } from './model'

export const dimensions = new Elysia()
  .model({
    CreateDimensionResponse: CreateDimensionResponseSchema,
    DeleteDimensionResponse: DeleteDimensionResponseSchema,
    DescribeDimensionResponse: DescribeDimensionResponseSchema,
    DimensionArn: DimensionArnSchema,
    DimensionName: DimensionNameSchema,
    DimensionNames: DimensionNamesSchema,
    DimensionStringValue: DimensionStringValueSchema,
    DimensionStringValues: DimensionStringValuesSchema,
    DimensionType: DimensionTypeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListDimensionsResponse: ListDimensionsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateDimensionResponse: UpdateDimensionResponseSchema,
  })
  .get('/dimensions/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DimensionsModel.DescribeDimensionParams,
    headers: DimensionsModel.DescribeDimensionHeaders,
    response: {
      200: 'DescribeDimensionResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides details about a dimension that is defined in your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDimension</a> action.</p>',
      operationId: 'DescribeDimension',
    },
  })
  .post('/dimensions/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DimensionsModel.CreateDimensionParams,
    headers: DimensionsModel.CreateDimensionHeaders,
    body: DimensionsModel.CreateDimensionBody,
    response: {
      200: 'CreateDimensionResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'LimitExceededException',
      483: 'ResourceAlreadyExistsException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Create a dimension that you can use to limit the scope of a metric used in a security profile for IoT Device Defender. For example, using a <code>TOPIC_FILTER</code> dimension, you can narrow down the scope of the metric only to MQTT topics whose name match the pattern specified in the dimension.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDimension</a> action.</p>',
      operationId: 'CreateDimension',
    },
  })
  .delete('/dimensions/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DimensionsModel.DeleteDimensionParams,
    headers: DimensionsModel.DeleteDimensionHeaders,
    response: {
      200: 'DeleteDimensionResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified dimension from your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDimension</a> action.</p>',
      operationId: 'DeleteDimension',
    },
  })
  .patch('/dimensions/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DimensionsModel.UpdateDimensionParams,
    headers: DimensionsModel.UpdateDimensionHeaders,
    body: DimensionsModel.UpdateDimensionBody,
    response: {
      200: 'UpdateDimensionResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the definition for a dimension. You cannot change the type of a dimension after it is created (you can delete it and recreate it).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDimension</a> action.</p>',
      operationId: 'UpdateDimension',
    },
  })
  .get('/dimensions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DimensionsModel.ListDimensionsQuery,
    headers: DimensionsModel.ListDimensionsHeaders,
    response: {
      200: 'ListDimensionsResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>List the set of dimensions that are defined for your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDimensions</a> action.</p>',
      operationId: 'ListDimensions',
    },
  })
