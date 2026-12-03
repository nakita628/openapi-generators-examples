import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateDestinationResponseSchema,
  DeleteDestinationResponseSchema,
  DescriptionSchema,
  DestinationArnSchema,
  DestinationListSchema,
  DestinationNameSchema,
  DestinationsSchema,
  ExpressionSchema,
  ExpressionTypeSchema,
  GetDestinationResponseSchema,
  InternalServerExceptionSchema,
  ListDestinationsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UpdateDestinationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DestinationsModel } from './model'

export const destinations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateDestinationResponse: CreateDestinationResponseSchema,
    DeleteDestinationResponse: DeleteDestinationResponseSchema,
    Description: DescriptionSchema,
    DestinationArn: DestinationArnSchema,
    DestinationList: DestinationListSchema,
    DestinationName: DestinationNameSchema,
    Destinations: DestinationsSchema,
    Expression: ExpressionSchema,
    ExpressionType: ExpressionTypeSchema,
    GetDestinationResponse: GetDestinationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListDestinationsResponse: ListDestinationsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDestinationResponse: UpdateDestinationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/destinations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DestinationsModel.ListDestinationsQuery,
    headers: DestinationsModel.ListDestinationsHeaders,
    response: {
      200: 'ListDestinationsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Lists the destinations registered to your AWS account.',
      operationId: 'ListDestinations',
    },
  })
  .post('/destinations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DestinationsModel.CreateDestinationHeaders,
    body: DestinationsModel.CreateDestinationBody,
    response: {
      201: 'CreateDestinationResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'InternalServerException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Creates a new destination that maps a device message to an AWS IoT rule.',
      operationId: 'CreateDestination',
    },
  })
  .get('/destinations/:Name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.GetDestinationParams,
    headers: DestinationsModel.GetDestinationHeaders,
    response: {
      200: 'GetDestinationResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Gets information about a destination.',
      operationId: 'GetDestination',
    },
  })
  .delete('/destinations/:Name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.DeleteDestinationParams,
    headers: DestinationsModel.DeleteDestinationHeaders,
    response: {
      204: 'DeleteDestinationResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ConflictException',
      485: 'ThrottlingException',
    },
    detail: { tags: [], description: 'Deletes a destination.', operationId: 'DeleteDestination' },
  })
  .patch('/destinations/:Name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.UpdateDestinationParams,
    headers: DestinationsModel.UpdateDestinationHeaders,
    body: DestinationsModel.UpdateDestinationBody,
    response: {
      204: 'UpdateDestinationResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates properties of a destination.',
      operationId: 'UpdateDestination',
    },
  })
