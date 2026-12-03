import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  ByteValueSchema,
  DatasourcePackageIngestStateSchema,
  DatasourcePackageIngestStatesSchema,
  DatasourcePackageUsageInfoSchema,
  EmailAddressSchema,
  GraphArnSchema,
  InternalServerExceptionSchema,
  InvitationTypeSchema,
  ListInvitationsResponseSchema,
  MemberDetailSchema,
  MemberDetailListSchema,
  MemberDisabledReasonSchema,
  MemberStatusSchema,
  PaginationTokenSchema,
  PercentageSchema,
  TimestampSchema,
  ValidationExceptionSchema,
  VolumeUsageByDatasourcePackageSchema,
} from '../../components/schemas'
import { InvitationsModel } from './model'

export const invitations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    ByteValue: ByteValueSchema,
    DatasourcePackageIngestState: DatasourcePackageIngestStateSchema,
    DatasourcePackageIngestStates: DatasourcePackageIngestStatesSchema,
    DatasourcePackageUsageInfo: DatasourcePackageUsageInfoSchema,
    EmailAddress: EmailAddressSchema,
    GraphArn: GraphArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvitationType: InvitationTypeSchema,
    ListInvitationsResponse: ListInvitationsResponseSchema,
    MemberDetail: MemberDetailSchema,
    MemberDetailList: MemberDetailListSchema,
    MemberDisabledReason: MemberDisabledReasonSchema,
    MemberStatus: MemberStatusSchema,
    PaginationToken: PaginationTokenSchema,
    Percentage: PercentageSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
    VolumeUsageByDatasourcePackage: VolumeUsageByDatasourcePackageSchema,
  })
  .post('/invitations/list', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: InvitationsModel.ListInvitationsQuery,
    headers: InvitationsModel.ListInvitationsHeaders,
    body: InvitationsModel.ListInvitationsBody,
    response: {
      200: 'ListInvitationsResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the list of open and accepted behavior graph invitations for the member account. This operation can only be called by an invited member account.</p> <p>Open invitations are invitations that the member account has not responded to.</p> <p>The results do not include behavior graphs for which the member account declined the invitation. The results also do not include behavior graphs that the member account resigned from or was removed from.</p>',
      operationId: 'ListInvitations',
    },
  })
