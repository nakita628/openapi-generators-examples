import { Elysia } from 'elysia'
import {
  ExperimentArnSchema,
  ExperimentEntityNameSchema,
  ExperimentSourceSchema,
  ExperimentSourceArnSchema,
  ExperimentSummariesSchema,
  ExperimentSummarySchema,
  ListExperimentsRequestSchema,
  ListExperimentsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SortExperimentsBySchema,
  SortOrderSchema,
  SourceTypeSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListexperimentsModel } from './model'

export const xAmzTargetSagemakerListexperiments = new Elysia()
  .model({
    ExperimentArn: ExperimentArnSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ExperimentSource: ExperimentSourceSchema,
    ExperimentSourceArn: ExperimentSourceArnSchema,
    ExperimentSummaries: ExperimentSummariesSchema,
    ExperimentSummary: ExperimentSummarySchema,
    ListExperimentsRequest: ListExperimentsRequestSchema,
    ListExperimentsResponse: ListExperimentsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SortExperimentsBy: SortExperimentsBySchema,
    SortOrder: SortOrderSchema,
    SourceType: SourceTypeSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListExperiments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListexperimentsModel.ListExperimentsQuery,
    headers: XAmzTargetSagemakerListexperimentsModel.ListExperimentsHeaders,
    body: 'ListExperimentsRequest',
    response: { 200: 'ListExperimentsResponse' },
    detail: {
      tags: [],
      description:
        'Lists all the experiments in your account. The list can be filtered to show only experiments that were created in a specific time range. The list can be sorted by experiment name or creation time.',
      operationId: 'ListExperiments',
    },
  })
