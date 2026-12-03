import { Elysia } from 'elysia'
import {
  ExperimentEntityNameSchema,
  ListTrialsRequestSchema,
  ListTrialsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortOrderSchema,
  SortTrialsBySchema,
  SourceTypeSchema,
  TimestampSchema,
  TrialArnSchema,
  TrialSourceSchema,
  TrialSourceArnSchema,
  TrialSummariesSchema,
  TrialSummarySchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListtrialsModel } from './model'

export const xAmzTargetSagemakerListtrials = new Elysia()
  .model({
    ExperimentEntityName: ExperimentEntityNameSchema,
    ListTrialsRequest: ListTrialsRequestSchema,
    ListTrialsResponse: ListTrialsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortOrder: SortOrderSchema,
    SortTrialsBy: SortTrialsBySchema,
    SourceType: SourceTypeSchema,
    Timestamp: TimestampSchema,
    TrialArn: TrialArnSchema,
    TrialSource: TrialSourceSchema,
    TrialSourceArn: TrialSourceArnSchema,
    TrialSummaries: TrialSummariesSchema,
    TrialSummary: TrialSummarySchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListTrials', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListtrialsModel.ListTrialsQuery,
    headers: XAmzTargetSagemakerListtrialsModel.ListTrialsHeaders,
    body: 'ListTrialsRequest',
    response: { 200: 'ListTrialsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Lists the trials in your account. Specify an experiment name to limit the list to the trials that are part of that experiment. Specify a trial component name to limit the list to the trials that associated with that trial component. The list can be filtered to show only trials that were created in a specific time range. The list can be sorted by trial name or creation time.',
      operationId: 'ListTrials',
    },
  })
