import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelNameSchema,
  ChannelTypeSchema,
  ConflictExceptionSchema,
  ContactChannelAddressSchema,
  CreateContactChannelRequestSchema,
  CreateContactChannelResultSchema,
  DataEncryptionExceptionSchema,
  DeferActivationSchema,
  IdempotencyTokenSchema,
  InternalServerExceptionSchema,
  SimpleAddressSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsCreatecontactchannelModel } from './model'

export const xAmzTargetSsmcontactsCreatecontactchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelName: ChannelNameSchema,
    ChannelType: ChannelTypeSchema,
    ConflictException: ConflictExceptionSchema,
    ContactChannelAddress: ContactChannelAddressSchema,
    CreateContactChannelRequest: CreateContactChannelRequestSchema,
    CreateContactChannelResult: CreateContactChannelResultSchema,
    DataEncryptionException: DataEncryptionExceptionSchema,
    DeferActivation: DeferActivationSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    SimpleAddress: SimpleAddressSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.CreateContactChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsCreatecontactchannelModel.CreateContactChannelHeaders,
    body: 'CreateContactChannelRequest',
    response: {
      200: 'CreateContactChannelResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'DataEncryptionException',
      483: 'InternalServerException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'A contact channel is the method that Incident Manager uses to engage your contact.',
      operationId: 'CreateContactChannel',
    },
  })
