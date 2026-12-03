import { Elysia } from 'elysia'
import {
  AffectedResourceSchema,
  DescribeProblemRequestSchema,
  DescribeProblemResponseSchema,
  EndTimeSchema,
  FeedbackSchema,
  FeedbackValueSchema,
  InsightsSchema,
  InternalServerExceptionSchema,
  LastRecurrenceTimeSchema,
  ProblemSchema,
  ProblemIdSchema,
  RecurringCountSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  SeverityLevelSchema,
  StartTimeSchema,
  StatusSchema,
  TitleSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDescribeproblemModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDescribeproblem = new Elysia()
  .model({
    AffectedResource: AffectedResourceSchema,
    DescribeProblemRequest: DescribeProblemRequestSchema,
    DescribeProblemResponse: DescribeProblemResponseSchema,
    EndTime: EndTimeSchema,
    Feedback: FeedbackSchema,
    FeedbackValue: FeedbackValueSchema,
    Insights: InsightsSchema,
    InternalServerException: InternalServerExceptionSchema,
    LastRecurrenceTime: LastRecurrenceTimeSchema,
    Problem: ProblemSchema,
    ProblemId: ProblemIdSchema,
    RecurringCount: RecurringCountSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SeverityLevel: SeverityLevelSchema,
    StartTime: StartTimeSchema,
    Status: StatusSchema,
    Title: TitleSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceDescribeproblemModel.DescribeProblemHeaders,
    body: 'DescribeProblemRequest',
    response: {
      200: 'DescribeProblemResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Describes an application problem.',
      operationId: 'DescribeProblem',
    },
  })
