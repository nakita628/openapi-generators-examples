import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteContactChannelRequestSchema,
  DeleteContactChannelResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsDeletecontactchannelModel } from './model'

export const xAmzTargetSsmcontactsDeletecontactchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteContactChannelRequest: DeleteContactChannelRequestSchema,
    DeleteContactChannelResult: DeleteContactChannelResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.DeleteContactChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsDeletecontactchannelModel.DeleteContactChannelHeaders,
    body: 'DeleteContactChannelRequest',
    response: {
      200: 'DeleteContactChannelResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "To no longer receive engagements on a contact channel, you can delete the channel from a contact. Deleting the contact channel removes it from the contact's engagement plan. If you delete the only contact channel for a contact, you won't be able to engage that contact during an incident.",
      operationId: 'DeleteContactChannel',
    },
  })
