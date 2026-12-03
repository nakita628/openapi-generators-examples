import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActivationStatusSchema,
  ChannelNameSchema,
  ChannelTypeSchema,
  ContactChannelSchema,
  ContactChannelAddressSchema,
  ContactChannelListSchema,
  DataEncryptionExceptionSchema,
  InternalServerExceptionSchema,
  ListContactChannelsRequestSchema,
  ListContactChannelsResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  SimpleAddressSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsListcontactchannelsModel } from './model'

export const xAmzTargetSsmcontactsListcontactchannels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ActivationStatus: ActivationStatusSchema,
    ChannelName: ChannelNameSchema,
    ChannelType: ChannelTypeSchema,
    ContactChannel: ContactChannelSchema,
    ContactChannelAddress: ContactChannelAddressSchema,
    ContactChannelList: ContactChannelListSchema,
    DataEncryptionException: DataEncryptionExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListContactChannelsRequest: ListContactChannelsRequestSchema,
    ListContactChannelsResult: ListContactChannelsResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SimpleAddress: SimpleAddressSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.ListContactChannels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSsmcontactsListcontactchannelsModel.ListContactChannelsQuery,
    headers: XAmzTargetSsmcontactsListcontactchannelsModel.ListContactChannelsHeaders,
    body: 'ListContactChannelsRequest',
    response: {
      200: 'ListContactChannelsResult',
      480: 'AccessDeniedException',
      481: 'DataEncryptionException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists all contact channels for the specified contact.',
      operationId: 'ListContactChannels',
    },
  })
