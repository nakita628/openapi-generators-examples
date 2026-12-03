import { Elysia } from 'elysia'
import {
  DateSchema,
  EvaluationContextIdentifierSchema,
  EvaluationModeSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InvalidTimeRangeExceptionSchema,
  ListResourceEvaluationsPageItemLimitSchema,
  ListResourceEvaluationsRequestSchema,
  ListResourceEvaluationsResponseSchema,
  ResourceEvaluationSchema,
  ResourceEvaluationFiltersSchema,
  ResourceEvaluationIdSchema,
  ResourceEvaluationsSchema,
  StringSchema,
  TimeWindowSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceListresourceevaluationsModel } from './model'

export const xAmzTargetStarlingdoveserviceListresourceevaluations = new Elysia()
  .model({
    Date: DateSchema,
    EvaluationContextIdentifier: EvaluationContextIdentifierSchema,
    EvaluationMode: EvaluationModeSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidTimeRangeException: InvalidTimeRangeExceptionSchema,
    ListResourceEvaluationsPageItemLimit: ListResourceEvaluationsPageItemLimitSchema,
    ListResourceEvaluationsRequest: ListResourceEvaluationsRequestSchema,
    ListResourceEvaluationsResponse: ListResourceEvaluationsResponseSchema,
    ResourceEvaluation: ResourceEvaluationSchema,
    ResourceEvaluationFilters: ResourceEvaluationFiltersSchema,
    ResourceEvaluationId: ResourceEvaluationIdSchema,
    ResourceEvaluations: ResourceEvaluationsSchema,
    String: StringSchema,
    TimeWindow: TimeWindowSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.ListResourceEvaluations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetStarlingdoveserviceListresourceevaluationsModel.ListResourceEvaluationsQuery,
      headers:
        XAmzTargetStarlingdoveserviceListresourceevaluationsModel.ListResourceEvaluationsHeaders,
      body: 'ListResourceEvaluationsRequest',
      response: {
        200: 'ListResourceEvaluationsResponse',
        480: 'InvalidNextTokenException',
        481: 'InvalidParameterValueException',
        482: 'InvalidTimeRangeException',
      },
      detail: {
        tags: [],
        description: 'Returns a list of proactive resource evaluations.',
        operationId: 'ListResourceEvaluations',
      },
    },
  )
