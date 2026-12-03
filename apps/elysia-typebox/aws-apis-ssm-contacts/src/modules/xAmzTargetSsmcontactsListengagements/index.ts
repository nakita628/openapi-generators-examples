import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateTimeSchema,
  EngagementSchema,
  EngagementsListSchema,
  IncidentIdSchema,
  InternalServerExceptionSchema,
  ListEngagementsRequestSchema,
  ListEngagementsResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  SenderSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  TimeRangeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsListengagementsModel } from './model'

export const xAmzTargetSsmcontactsListengagements = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTime: DateTimeSchema,
    Engagement: EngagementSchema,
    EngagementsList: EngagementsListSchema,
    IncidentId: IncidentIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListEngagementsRequest: ListEngagementsRequestSchema,
    ListEngagementsResult: ListEngagementsResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    Sender: SenderSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimeRange: TimeRangeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.ListEngagements', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSsmcontactsListengagementsModel.ListEngagementsQuery,
    headers: XAmzTargetSsmcontactsListengagementsModel.ListEngagementsHeaders,
    body: 'ListEngagementsRequest',
    response: {
      200: 'ListEngagementsResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists all engagements that have happened in an incident.',
      operationId: 'ListEngagements',
    },
  })
