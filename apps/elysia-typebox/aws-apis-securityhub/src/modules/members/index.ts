import { Elysia } from 'elysia'
import {
  AccountDetailsSchema,
  AccountIdSchema,
  CreateMembersResponseSchema,
  DeleteMembersResponseSchema,
  DisassociateMembersResponseSchema,
  GetMembersResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  InviteMembersResponseSchema,
  LimitExceededExceptionSchema,
  ListMembersResponseSchema,
  MemberSchema,
  MemberListSchema,
  NonEmptyStringSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResultSchema,
  ResultListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { MembersModel } from './model'

export const members = new Elysia()
  .model({
    AccountDetails: AccountDetailsSchema,
    AccountId: AccountIdSchema,
    CreateMembersResponse: CreateMembersResponseSchema,
    DeleteMembersResponse: DeleteMembersResponseSchema,
    DisassociateMembersResponse: DisassociateMembersResponseSchema,
    GetMembersResponse: GetMembersResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InviteMembersResponse: InviteMembersResponseSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListMembersResponse: ListMembersResponseSchema,
    Member: MemberSchema,
    MemberList: MemberListSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Result: ResultSchema,
    ResultList: ResultListSchema,
    Timestamp: TimestampSchema,
  })
  .get('/members', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MembersModel.ListMembersQuery,
    headers: MembersModel.ListMembersHeaders,
    response: {
      200: 'ListMembersResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists details about all member accounts for the current Security Hub administrator account.</p> <p>The results include both member accounts that belong to an organization and member accounts that were invited manually.</p>',
      operationId: 'ListMembers',
    },
  })
  .post('/members', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MembersModel.CreateMembersHeaders,
    body: MembersModel.CreateMembersBody,
    response: {
      200: 'CreateMembersResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'InvalidAccessException',
      484: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a member association in Security Hub between the specified accounts and the account used to make the request, which is the administrator account. If you are integrated with Organizations, then the administrator account is designated by the organization management account.</p> <p> <code>CreateMembers</code> is always used to add accounts that are not organization members.</p> <p>For accounts that are managed using Organizations, <code>CreateMembers</code> is only used in the following cases:</p> <ul> <li> <p>Security Hub is not configured to automatically add new organization accounts.</p> </li> <li> <p>The account was disassociated or deleted in Security Hub.</p> </li> </ul> <p>This action can only be used by an account that has Security Hub enabled. To enable Security Hub, you can use the <code>EnableSecurityHub</code> operation.</p> <p>For accounts that are not organization members, you create the account association and then send an invitation to the member account. To send the invitation, you use the <code>InviteMembers</code> operation. If the account owner accepts the invitation, the account becomes a member account in Security Hub.</p> <p>Accounts that are managed using Organizations do not receive an invitation. They automatically become a member account in Security Hub.</p> <ul> <li> <p>If the organization account does not have Security Hub enabled, then Security Hub and the default standards are automatically enabled. Note that Security Hub cannot be enabled automatically for the organization management account. The organization management account must enable Security Hub before the administrator account enables it as a member account.</p> </li> <li> <p>For organization accounts that already have Security Hub enabled, Security Hub does not make any other changes to those accounts. It does not change their enabled standards or controls.</p> </li> </ul> <p>A permissions policy is added that permits the administrator account to view the findings generated in the member account.</p> <p>To remove the association between the administrator and member accounts, use the <code>DisassociateFromMasterAccount</code> or <code>DisassociateMembers</code> operation.</p>',
      operationId: 'CreateMembers',
    },
  })
  .post('/members/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MembersModel.DeleteMembersHeaders,
    body: MembersModel.DeleteMembersBody,
    response: {
      200: 'DeleteMembersResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified member accounts from Security Hub.</p> <p>Can be used to delete member accounts that belong to an organization as well as member accounts that were invited manually.</p>',
      operationId: 'DeleteMembers',
    },
  })
  .post('/members/disassociate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MembersModel.DisassociateMembersHeaders,
    body: MembersModel.DisassociateMembersBody,
    response: {
      200: 'DisassociateMembersResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disassociates the specified member accounts from the associated administrator account.</p> <p>Can be used to disassociate both accounts that are managed using Organizations and accounts that were invited manually.</p>',
      operationId: 'DisassociateMembers',
    },
  })
  .post('/members/get', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MembersModel.GetMembersHeaders,
    body: MembersModel.GetMembersBody,
    response: {
      200: 'GetMembersResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the details for the Security Hub member accounts for the specified account IDs.</p> <p>An administrator account can be either the delegated Security Hub administrator account for an organization or an administrator account that enabled Security Hub manually.</p> <p>The results include both member accounts that are managed using Organizations and accounts that were invited manually.</p>',
      operationId: 'GetMembers',
    },
  })
  .post('/members/invite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MembersModel.InviteMembersHeaders,
    body: MembersModel.InviteMembersBody,
    response: {
      200: 'InviteMembersResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Invites other Amazon Web Services accounts to become member accounts for the Security Hub administrator account that the invitation is sent from.</p> <p>This operation is only used to invite accounts that do not belong to an organization. Organization accounts do not receive invitations.</p> <p>Before you can use this action to invite a member, you must first use the <code>CreateMembers</code> action to create the member account in Security Hub.</p> <p>When the account owner enables Security Hub and accepts the invitation to become a member account, the administrator account can view the findings generated from the member account.</p>',
      operationId: 'InviteMembers',
    },
  })
