import { Elysia } from 'elysia'
import {
  AssociationEdgeTypeSchema,
  AssociationEntityArnSchema,
  AssociationSummariesSchema,
  AssociationSummarySchema,
  ExperimentEntityNameSchema,
  IamIdentitySchema,
  ListAssociationsRequestSchema,
  ListAssociationsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortAssociationsBySchema,
  SortOrderSchema,
  StringSchema,
  String256Schema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListassociationsModel } from './model'

export const xAmzTargetSagemakerListassociations = new Elysia()
  .model({
    AssociationEdgeType: AssociationEdgeTypeSchema,
    AssociationEntityArn: AssociationEntityArnSchema,
    AssociationSummaries: AssociationSummariesSchema,
    AssociationSummary: AssociationSummarySchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    IamIdentity: IamIdentitySchema,
    ListAssociationsRequest: ListAssociationsRequestSchema,
    ListAssociationsResponse: ListAssociationsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortAssociationsBy: SortAssociationsBySchema,
    SortOrder: SortOrderSchema,
    String: StringSchema,
    String256: String256Schema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListAssociations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListassociationsModel.ListAssociationsQuery,
    headers: XAmzTargetSagemakerListassociationsModel.ListAssociationsHeaders,
    body: 'ListAssociationsRequest',
    response: { 200: 'ListAssociationsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Lists the associations in your account and their properties.',
      operationId: 'ListAssociations',
    },
  })
