import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AlertNameSchema,
  AlertStatusSchema,
  AlertSummarySchema,
  AlertSummaryListSchema,
  AlertTypeSchema,
  ArnSchema,
  InternalServerExceptionSchema,
  ListAlertsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SensitivityThresholdSchema,
  TagMapSchema,
  TagValueSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListalertsModel } from './model'

export const listalerts = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AlertName: AlertNameSchema,
    AlertStatus: AlertStatusSchema,
    AlertSummary: AlertSummarySchema,
    AlertSummaryList: AlertSummaryListSchema,
    AlertType: AlertTypeSchema,
    Arn: ArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAlertsResponse: ListAlertsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SensitivityThreshold: SensitivityThresholdSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListAlerts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListalertsModel.ListAlertsQuery,
    headers: ListalertsModel.ListAlertsHeaders,
    body: ListalertsModel.ListAlertsBody,
    response: {
      200: 'ListAlertsResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'TooManyRequestsException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the alerts attached to a detector.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      operationId: 'ListAlerts',
    },
  })
