import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  BatchGetMembershipDatasourcesResponseSchema,
  ConflictExceptionSchema,
  DatasourcePackageIngestHistorySchema,
  GraphArnSchema,
  InternalServerExceptionSchema,
  LastIngestStateChangeDatesSchema,
  MembershipDatasourcesSchema,
  MembershipDatasourcesListSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  TimestampForCollectionSchema,
  UnprocessedGraphSchema,
  UnprocessedGraphListSchema,
  UnprocessedReasonSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { MembershipModel } from './model'

export const membership = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    BatchGetMembershipDatasourcesResponse: BatchGetMembershipDatasourcesResponseSchema,
    ConflictException: ConflictExceptionSchema,
    DatasourcePackageIngestHistory: DatasourcePackageIngestHistorySchema,
    GraphArn: GraphArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    LastIngestStateChangeDates: LastIngestStateChangeDatesSchema,
    MembershipDatasources: MembershipDatasourcesSchema,
    MembershipDatasourcesList: MembershipDatasourcesListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    TimestampForCollection: TimestampForCollectionSchema,
    UnprocessedGraph: UnprocessedGraphSchema,
    UnprocessedGraphList: UnprocessedGraphListSchema,
    UnprocessedReason: UnprocessedReasonSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/membership/datasources/get', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MembershipModel.BatchGetMembershipDatasourcesHeaders,
    body: MembershipModel.BatchGetMembershipDatasourcesBody,
    response: {
      200: 'BatchGetMembershipDatasourcesResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Gets information on the data source package history for an account.',
      operationId: 'BatchGetMembershipDatasources',
    },
  })
  .post('/membership/removal', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MembershipModel.DisassociateMembershipHeaders,
    body: MembershipModel.DisassociateMembershipBody,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the member account from the specified behavior graph. This operation can only be called by an invited member account that has the <code>ENABLED</code> status.</p> <p> <code>DisassociateMembership</code> cannot be called by an organization account in the organization behavior graph. For the organization behavior graph, the Detective administrator account determines which organization accounts to enable or disable as member accounts.</p>',
      operationId: 'DisassociateMembership',
    },
  })
