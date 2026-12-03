import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  ContentClassifierSchema,
  ContentClassifiersSchema,
  DeleteHumanLoopResponseSchema,
  DescribeHumanLoopResponseSchema,
  FlowDefinitionArnSchema,
  HumanLoopArnSchema,
  HumanLoopNameSchema,
  HumanLoopOutputSchema,
  HumanLoopStatusSchema,
  InputContentSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StartHumanLoopResponseSchema,
  StopHumanLoopResponseSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { HumanLoopsModel } from './model'

export const humanLoops = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    ContentClassifier: ContentClassifierSchema,
    ContentClassifiers: ContentClassifiersSchema,
    DeleteHumanLoopResponse: DeleteHumanLoopResponseSchema,
    DescribeHumanLoopResponse: DescribeHumanLoopResponseSchema,
    FlowDefinitionArn: FlowDefinitionArnSchema,
    HumanLoopArn: HumanLoopArnSchema,
    HumanLoopName: HumanLoopNameSchema,
    HumanLoopOutput: HumanLoopOutputSchema,
    HumanLoopStatus: HumanLoopStatusSchema,
    InputContent: InputContentSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StartHumanLoopResponse: StartHumanLoopResponseSchema,
    StopHumanLoopResponse: StopHumanLoopResponseSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/human-loops/:HumanLoopName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HumanLoopsModel.DescribeHumanLoopParams,
    headers: HumanLoopsModel.DescribeHumanLoopHeaders,
    response: {
      200: 'DescribeHumanLoopResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about the specified human loop. If the human loop was deleted, this operation will return a <code>ResourceNotFoundException</code> error. ',
      operationId: 'DescribeHumanLoop',
    },
  })
  .delete('/human-loops/:HumanLoopName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HumanLoopsModel.DeleteHumanLoopParams,
    headers: HumanLoopsModel.DeleteHumanLoopHeaders,
    response: {
      200: 'DeleteHumanLoopResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified human loop for a flow definition.</p> <p>If the human loop was deleted, this operation will return a <code>ResourceNotFoundException</code>. </p>',
      operationId: 'DeleteHumanLoop',
    },
  })
  .post('/human-loops', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: HumanLoopsModel.StartHumanLoopHeaders,
    body: HumanLoopsModel.StartHumanLoopBody,
    response: {
      200: 'StartHumanLoopResponse',
      480: 'ValidationException',
      481: 'ThrottlingException',
      482: 'ServiceQuotaExceededException',
      483: 'InternalServerException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Starts a human loop, provided that at least one activation condition is met.',
      operationId: 'StartHumanLoop',
    },
  })
  .post('/human-loops/stop', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: HumanLoopsModel.StopHumanLoopHeaders,
    body: HumanLoopsModel.StopHumanLoopBody,
    response: {
      200: 'StopHumanLoopResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Stops the specified human loop.',
      operationId: 'StopHumanLoop',
    },
  })
