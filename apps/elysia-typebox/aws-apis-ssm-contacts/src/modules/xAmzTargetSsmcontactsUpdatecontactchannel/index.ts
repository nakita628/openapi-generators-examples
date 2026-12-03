import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelNameSchema,
  ConflictExceptionSchema,
  ContactChannelAddressSchema,
  DataEncryptionExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SimpleAddressSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  UpdateContactChannelRequestSchema,
  UpdateContactChannelResultSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsUpdatecontactchannelModel } from './model'

export const xAmzTargetSsmcontactsUpdatecontactchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelName: ChannelNameSchema,
    ConflictException: ConflictExceptionSchema,
    ContactChannelAddress: ContactChannelAddressSchema,
    DataEncryptionException: DataEncryptionExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SimpleAddress: SimpleAddressSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateContactChannelRequest: UpdateContactChannelRequestSchema,
    UpdateContactChannelResult: UpdateContactChannelResultSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.UpdateContactChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsUpdatecontactchannelModel.UpdateContactChannelHeaders,
    body: 'UpdateContactChannelRequest',
    response: {
      200: 'UpdateContactChannelResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'DataEncryptionException',
      483: 'InternalServerException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description: "Updates a contact's contact channel.",
      operationId: 'UpdateContactChannel',
    },
  })
