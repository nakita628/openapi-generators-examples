import { Elysia } from 'elysia'
import {
  InferenceExperimentDescriptionSchema,
  InferenceExperimentListSchema,
  InferenceExperimentNameSchema,
  InferenceExperimentScheduleSchema,
  InferenceExperimentStatusSchema,
  InferenceExperimentStatusReasonSchema,
  InferenceExperimentSummarySchema,
  InferenceExperimentTypeSchema,
  ListInferenceExperimentsRequestSchema,
  ListInferenceExperimentsResponseSchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  RoleArnSchema,
  SortInferenceExperimentsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListinferenceexperimentsModel } from './model'

export const xAmzTargetSagemakerListinferenceexperiments = new Elysia()
  .model({
    InferenceExperimentDescription: InferenceExperimentDescriptionSchema,
    InferenceExperimentList: InferenceExperimentListSchema,
    InferenceExperimentName: InferenceExperimentNameSchema,
    InferenceExperimentSchedule: InferenceExperimentScheduleSchema,
    InferenceExperimentStatus: InferenceExperimentStatusSchema,
    InferenceExperimentStatusReason: InferenceExperimentStatusReasonSchema,
    InferenceExperimentSummary: InferenceExperimentSummarySchema,
    InferenceExperimentType: InferenceExperimentTypeSchema,
    ListInferenceExperimentsRequest: ListInferenceExperimentsRequestSchema,
    ListInferenceExperimentsResponse: ListInferenceExperimentsResponseSchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    RoleArn: RoleArnSchema,
    SortInferenceExperimentsBy: SortInferenceExperimentsBySchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListInferenceExperiments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListinferenceexperimentsModel.ListInferenceExperimentsQuery,
    headers: XAmzTargetSagemakerListinferenceexperimentsModel.ListInferenceExperimentsHeaders,
    body: 'ListInferenceExperimentsRequest',
    response: { 200: 'ListInferenceExperimentsResponse' },
    detail: {
      tags: [],
      description: 'Returns the list of all inference experiments.',
      operationId: 'ListInferenceExperiments',
    },
  })
