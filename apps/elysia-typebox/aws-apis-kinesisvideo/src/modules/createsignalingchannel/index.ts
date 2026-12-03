import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountChannelLimitExceededExceptionSchema,
  ClientLimitExceededExceptionSchema,
  CreateSignalingChannelOutputSchema,
  InvalidArgumentExceptionSchema,
  MessageTtlSecondsSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsPerResourceExceededLimitExceptionSchema,
} from '../../components/schemas'
import { CreatesignalingchannelModel } from './model'

export const createsignalingchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountChannelLimitExceededException: AccountChannelLimitExceededExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    CreateSignalingChannelOutput: CreateSignalingChannelOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    MessageTtlSeconds: MessageTtlSecondsSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    TagsPerResourceExceededLimitException: TagsPerResourceExceededLimitExceptionSchema,
  })
  .post('/createSignalingChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatesignalingchannelModel.CreateSignalingChannelHeaders,
    body: CreatesignalingchannelModel.CreateSignalingChannelBody,
    response: {
      200: 'CreateSignalingChannelOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'AccountChannelLimitExceededException',
      483: 'ResourceInUseException',
      484: 'AccessDeniedException',
      485: 'TagsPerResourceExceededLimitException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a signaling channel. </p> <p> <code>CreateSignalingChannel</code> is an asynchronous operation.</p>',
      operationId: 'CreateSignalingChannel',
    },
  })
