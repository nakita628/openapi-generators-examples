import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeactivateContactChannelRequestSchema,
  DeactivateContactChannelResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsDeactivatecontactchannelModel } from './model'

export const xAmzTargetSsmcontactsDeactivatecontactchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeactivateContactChannelRequest: DeactivateContactChannelRequestSchema,
    DeactivateContactChannelResult: DeactivateContactChannelResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.DeactivateContactChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsDeactivatecontactchannelModel.DeactivateContactChannelHeaders,
    body: 'DeactivateContactChannelRequest',
    response: {
      200: 'DeactivateContactChannelResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'To no longer receive Incident Manager engagements to a contact channel, you can deactivate the channel.',
      operationId: 'DeactivateContactChannel',
    },
  })
