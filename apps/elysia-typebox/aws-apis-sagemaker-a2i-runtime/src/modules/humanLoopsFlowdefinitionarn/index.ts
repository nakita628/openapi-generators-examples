import { Elysia } from 'elysia'
import {
  FailureReasonSchema,
  FlowDefinitionArnSchema,
  HumanLoopNameSchema,
  HumanLoopStatusSchema,
  HumanLoopSummariesSchema,
  HumanLoopSummarySchema,
  InternalServerExceptionSchema,
  ListHumanLoopsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { HumanLoopsFlowdefinitionarnModel } from './model'

export const humanLoopsFlowdefinitionarn = new Elysia()
  .model({
    FailureReason: FailureReasonSchema,
    FlowDefinitionArn: FlowDefinitionArnSchema,
    HumanLoopName: HumanLoopNameSchema,
    HumanLoopStatus: HumanLoopStatusSchema,
    HumanLoopSummaries: HumanLoopSummariesSchema,
    HumanLoopSummary: HumanLoopSummarySchema,
    InternalServerException: InternalServerExceptionSchema,
    ListHumanLoopsResponse: ListHumanLoopsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/human-loops#FlowDefinitionArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HumanLoopsFlowdefinitionarnModel.ListHumanLoopsQuery,
    headers: HumanLoopsFlowdefinitionarnModel.ListHumanLoopsHeaders,
    response: {
      200: 'ListHumanLoopsResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about human loops, given the specified parameters. If a human loop was deleted, it will not be included.',
      operationId: 'ListHumanLoops',
    },
  })
