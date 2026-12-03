import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActivateContactChannelRequestSchema,
  ActivateContactChannelResultSchema,
  ActivationCodeSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsActivatecontactchannelModel } from './model'

export const xAmzTargetSsmcontactsActivatecontactchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ActivateContactChannelRequest: ActivateContactChannelRequestSchema,
    ActivateContactChannelResult: ActivateContactChannelResultSchema,
    ActivationCode: ActivationCodeSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.ActivateContactChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsActivatecontactchannelModel.ActivateContactChannelHeaders,
    body: 'ActivateContactChannelRequest',
    response: {
      200: 'ActivateContactChannelResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "Activates a contact's contact channel. Incident Manager can't engage a contact until the contact channel has been activated.",
      operationId: 'ActivateContactChannel',
    },
  })
