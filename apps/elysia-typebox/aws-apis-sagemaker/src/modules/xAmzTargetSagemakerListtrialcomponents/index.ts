import { Elysia } from 'elysia'
import {
  ExperimentEntityNameSchema,
  IamIdentitySchema,
  ListTrialComponentsRequestSchema,
  ListTrialComponentsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortOrderSchema,
  SortTrialComponentsBySchema,
  SourceTypeSchema,
  StringSchema,
  String256Schema,
  TimestampSchema,
  TrialComponentArnSchema,
  TrialComponentPrimaryStatusSchema,
  TrialComponentSourceSchema,
  TrialComponentSourceArnSchema,
  TrialComponentStatusSchema,
  TrialComponentStatusMessageSchema,
  TrialComponentSummariesSchema,
  TrialComponentSummarySchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListtrialcomponentsModel } from './model'

export const xAmzTargetSagemakerListtrialcomponents = new Elysia()
  .model({
    ExperimentEntityName: ExperimentEntityNameSchema,
    IamIdentity: IamIdentitySchema,
    ListTrialComponentsRequest: ListTrialComponentsRequestSchema,
    ListTrialComponentsResponse: ListTrialComponentsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortOrder: SortOrderSchema,
    SortTrialComponentsBy: SortTrialComponentsBySchema,
    SourceType: SourceTypeSchema,
    String: StringSchema,
    String256: String256Schema,
    Timestamp: TimestampSchema,
    TrialComponentArn: TrialComponentArnSchema,
    TrialComponentPrimaryStatus: TrialComponentPrimaryStatusSchema,
    TrialComponentSource: TrialComponentSourceSchema,
    TrialComponentSourceArn: TrialComponentSourceArnSchema,
    TrialComponentStatus: TrialComponentStatusSchema,
    TrialComponentStatusMessage: TrialComponentStatusMessageSchema,
    TrialComponentSummaries: TrialComponentSummariesSchema,
    TrialComponentSummary: TrialComponentSummarySchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListTrialComponents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListtrialcomponentsModel.ListTrialComponentsQuery,
    headers: XAmzTargetSagemakerListtrialcomponentsModel.ListTrialComponentsHeaders,
    body: 'ListTrialComponentsRequest',
    response: { 200: 'ListTrialComponentsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Lists the trial components in your account. You can sort the list by trial component name or creation time. You can filter the list to show only components that were created in a specific time range. You can also filter on one of the following:</p> <ul> <li> <p> <code>ExperimentName</code> </p> </li> <li> <p> <code>SourceArn</code> </p> </li> <li> <p> <code>TrialName</code> </p> </li> </ul>',
      operationId: 'ListTrialComponents',
    },
  })
