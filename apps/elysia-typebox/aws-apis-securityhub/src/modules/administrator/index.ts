import { Elysia } from 'elysia'
import {
  AcceptAdministratorInvitationResponseSchema,
  AccountIdSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  GetAdministratorAccountResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  InvitationSchema,
  LimitExceededExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { AdministratorModel } from './model'

export const administrator = new Elysia()
  .model({
    AcceptAdministratorInvitationResponse: AcceptAdministratorInvitationResponseSchema,
    AccountId: AccountIdSchema,
    DisassociateFromAdministratorAccountResponse:
      DisassociateFromAdministratorAccountResponseSchema,
    GetAdministratorAccountResponse: GetAdministratorAccountResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Invitation: InvitationSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .get('/administrator', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdministratorModel.GetAdministratorAccountHeaders,
    response: {
      200: 'GetAdministratorAccountResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides the details for the Security Hub administrator account for the current member account.</p> <p>Can be used by both member accounts that are managed using Organizations and accounts that were invited manually.</p>',
      operationId: 'GetAdministratorAccount',
    },
  })
  .post('/administrator', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdministratorModel.AcceptAdministratorInvitationHeaders,
    body: AdministratorModel.AcceptAdministratorInvitationBody,
    response: {
      200: 'AcceptAdministratorInvitationResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'ResourceNotFoundException',
      484: 'InvalidAccessException',
    },
    detail: {
      tags: [],
      description:
        '<p>Accepts the invitation to be a member account and be monitored by the Security Hub administrator account that the invitation was sent from.</p> <p>This operation is only used by member accounts that are not added through Organizations.</p> <p>When the member account accepts the invitation, permission is granted to the administrator account to view findings generated in the member account.</p>',
      operationId: 'AcceptAdministratorInvitation',
    },
  })
  .post('/administrator/disassociate', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdministratorModel.DisassociateFromAdministratorAccountHeaders,
    response: {
      200: 'DisassociateFromAdministratorAccountResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disassociates the current Security Hub member account from the associated administrator account.</p> <p>This operation is only used by accounts that are not part of an organization. For organization accounts, only the administrator account can disassociate a member account.</p>',
      operationId: 'DisassociateFromAdministratorAccount',
    },
  })
