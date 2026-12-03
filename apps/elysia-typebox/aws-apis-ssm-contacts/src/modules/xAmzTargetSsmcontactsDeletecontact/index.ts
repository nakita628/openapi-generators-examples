import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteContactRequestSchema,
  DeleteContactResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsDeletecontactModel } from './model'

export const xAmzTargetSsmcontactsDeletecontact = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteContactRequest: DeleteContactRequestSchema,
    DeleteContactResult: DeleteContactResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.DeleteContact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsDeletecontactModel.DeleteContactHeaders,
    body: 'DeleteContactRequest',
    response: {
      200: 'DeleteContactResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ConflictException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'To remove a contact from Incident Manager, you can delete the contact. Deleting a contact removes them from all escalation plans and related response plans. Deleting an escalation plan removes it from all related response plans. You will have to recreate the contact and its contact channels before you can use it again.',
      operationId: 'DeleteContact',
    },
  })
