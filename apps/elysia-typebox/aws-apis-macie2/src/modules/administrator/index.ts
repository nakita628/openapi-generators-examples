import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  GetAdministratorAccountResponseSchema,
  InternalServerExceptionSchema,
  InvitationSchema,
  RelationshipStatusSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  StringSchema,
  TimestampIso8601Schema,
} from '../../components/schemas'
import { AdministratorModel } from './model'

export const administrator = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DisassociateFromAdministratorAccountResponse:
      DisassociateFromAdministratorAccountResponseSchema,
    GetAdministratorAccountResponse: GetAdministratorAccountResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    Invitation: InvitationSchema,
    RelationshipStatus: RelationshipStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    String: StringSchema,
    TimestampIso8601: TimestampIso8601Schema,
  })
  .post('/administrator/disassociate', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdministratorModel.DisassociateFromAdministratorAccountHeaders,
    response: {
      200: 'DisassociateFromAdministratorAccountResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Disassociates a member account from its Amazon Macie administrator account.',
      operationId: 'DisassociateFromAdministratorAccount',
    },
  })
  .get('/administrator', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdministratorModel.GetAdministratorAccountHeaders,
    response: {
      200: 'GetAdministratorAccountResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about the Amazon Macie administrator account for an account.',
      operationId: 'GetAdministratorAccount',
    },
  })
