import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActivationStatusSchema,
  ChannelNameSchema,
  ChannelTypeSchema,
  ContactChannelAddressSchema,
  DataEncryptionExceptionSchema,
  GetContactChannelRequestSchema,
  GetContactChannelResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SimpleAddressSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsGetcontactchannelModel } from './model'

export const xAmzTargetSsmcontactsGetcontactchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ActivationStatus: ActivationStatusSchema,
    ChannelName: ChannelNameSchema,
    ChannelType: ChannelTypeSchema,
    ContactChannelAddress: ContactChannelAddressSchema,
    DataEncryptionException: DataEncryptionExceptionSchema,
    GetContactChannelRequest: GetContactChannelRequestSchema,
    GetContactChannelResult: GetContactChannelResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SimpleAddress: SimpleAddressSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.GetContactChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsGetcontactchannelModel.GetContactChannelHeaders,
    body: 'GetContactChannelRequest',
    response: {
      200: 'GetContactChannelResult',
      480: 'AccessDeniedException',
      481: 'DataEncryptionException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'List details about a specific contact channel.',
      operationId: 'GetContactChannel',
    },
  })
