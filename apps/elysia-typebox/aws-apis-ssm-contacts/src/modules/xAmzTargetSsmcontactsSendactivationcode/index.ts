import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DataEncryptionExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SendActivationCodeRequestSchema,
  SendActivationCodeResultSchema,
  ServiceQuotaExceededExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsSendactivationcodeModel } from './model'

export const xAmzTargetSsmcontactsSendactivationcode = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataEncryptionException: DataEncryptionExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SendActivationCodeRequest: SendActivationCodeRequestSchema,
    SendActivationCodeResult: SendActivationCodeResultSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.SendActivationCode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsSendactivationcodeModel.SendActivationCodeHeaders,
    body: 'SendActivationCodeRequest',
    response: {
      200: 'SendActivationCodeResult',
      480: 'AccessDeniedException',
      481: 'DataEncryptionException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "Sends an activation code to a contact channel. The contact can use this code to activate the contact channel in the console or with the <code>ActivateChannel</code> operation. Incident Manager can't engage a contact channel until it has been activated.",
      operationId: 'SendActivationCode',
    },
  })
