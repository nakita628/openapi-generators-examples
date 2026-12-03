import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DisassociateFromMasterAccountResponseSchema,
  GetMasterAccountResponseSchema,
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
import { MasterModel } from './model'

export const master = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DisassociateFromMasterAccountResponse: DisassociateFromMasterAccountResponseSchema,
    GetMasterAccountResponse: GetMasterAccountResponseSchema,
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
  .post('/master/disassociate', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MasterModel.DisassociateFromMasterAccountHeaders,
    response: {
      200: 'DisassociateFromMasterAccountResponse',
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
        '(Deprecated) Disassociates a member account from its Amazon Macie administrator account. This operation has been replaced by the <link  linkend="DisassociateFromAdministratorAccount">DisassociateFromAdministratorAccount</link> operation.',
      operationId: 'DisassociateFromMasterAccount',
    },
  })
  .get('/master', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MasterModel.GetMasterAccountHeaders,
    response: {
      200: 'GetMasterAccountResponse',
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
        '(Deprecated) Retrieves information about the Amazon Macie administrator account for an account. This operation has been replaced by the <link  linkend="GetAdministratorAccount">GetAdministratorAccount</link> operation.',
      operationId: 'GetMasterAccount',
    },
  })
