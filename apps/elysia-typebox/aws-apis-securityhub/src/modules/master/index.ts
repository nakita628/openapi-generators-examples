import { Elysia } from 'elysia'
import {
  AcceptInvitationResponseSchema,
  AccountIdSchema,
  DisassociateFromMasterAccountResponseSchema,
  GetMasterAccountResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  InvitationSchema,
  LimitExceededExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { MasterModel } from './model'

export const master = new Elysia()
  .model({
    AcceptInvitationResponse: AcceptInvitationResponseSchema,
    AccountId: AccountIdSchema,
    DisassociateFromMasterAccountResponse: DisassociateFromMasterAccountResponseSchema,
    GetMasterAccountResponse: GetMasterAccountResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Invitation: InvitationSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .get('/master', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MasterModel.GetMasterAccountHeaders,
    response: {
      200: 'GetMasterAccountResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>This method is deprecated. Instead, use <code>GetAdministratorAccount</code>.</p> <p>The Security Hub console continues to use <code>GetMasterAccount</code>. It will eventually change to use <code>GetAdministratorAccount</code>. Any IAM policies that specifically control access to this function must continue to use <code>GetMasterAccount</code>. You should also add <code>GetAdministratorAccount</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>GetAdministratorAccount</code>.</p> <p>Provides the details for the Security Hub administrator account for the current member account.</p> <p>Can be used by both member accounts that are managed using Organizations and accounts that were invited manually.</p>',
      operationId: 'GetMasterAccount',
    },
  })
  .post('/master', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MasterModel.AcceptInvitationHeaders,
    body: MasterModel.AcceptInvitationBody,
    response: {
      200: 'AcceptInvitationResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'ResourceNotFoundException',
      484: 'InvalidAccessException',
    },
    detail: {
      tags: [],
      description:
        '<p>This method is deprecated. Instead, use <code>AcceptAdministratorInvitation</code>.</p> <p>The Security Hub console continues to use <code>AcceptInvitation</code>. It will eventually change to use <code>AcceptAdministratorInvitation</code>. Any IAM policies that specifically control access to this function must continue to use <code>AcceptInvitation</code>. You should also add <code>AcceptAdministratorInvitation</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>AcceptAdministratorInvitation</code>.</p> <p>Accepts the invitation to be a member account and be monitored by the Security Hub administrator account that the invitation was sent from.</p> <p>This operation is only used by member accounts that are not added through Organizations.</p> <p>When the member account accepts the invitation, permission is granted to the administrator account to view findings generated in the member account.</p>',
      operationId: 'AcceptInvitation',
    },
  })
  .post('/master/disassociate', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MasterModel.DisassociateFromMasterAccountHeaders,
    response: {
      200: 'DisassociateFromMasterAccountResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>This method is deprecated. Instead, use <code>DisassociateFromAdministratorAccount</code>.</p> <p>The Security Hub console continues to use <code>DisassociateFromMasterAccount</code>. It will eventually change to use <code>DisassociateFromAdministratorAccount</code>. Any IAM policies that specifically control access to this function must continue to use <code>DisassociateFromMasterAccount</code>. You should also add <code>DisassociateFromAdministratorAccount</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>DisassociateFromAdministratorAccount</code>.</p> <p>Disassociates the current Security Hub member account from the associated administrator account.</p> <p>This operation is only used by accounts that are not part of an organization. For organization accounts, only the administrator account can disassociate a member account.</p>',
      operationId: 'DisassociateFromMasterAccount',
    },
  })
