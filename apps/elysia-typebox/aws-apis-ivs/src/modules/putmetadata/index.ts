import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelNotBroadcastingSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { PutmetadataModel } from './model'

export const putmetadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelNotBroadcasting: ChannelNotBroadcastingSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/PutMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutmetadataModel.PutMetadataHeaders,
    body: PutmetadataModel.PutMetadataBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ChannelNotBroadcasting',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Inserts metadata into the active stream of the specified channel. At most 5 requests per second per channel are allowed, each with a maximum 1 KB payload. (If 5 TPS is not sufficient for your needs, we recommend batching your data into a single PutMetadata call.) At most 155 requests per second per account are allowed. Also see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/metadata.html">Embedding Metadata within a Video Stream</a> in the <i>Amazon IVS User Guide</i>.',
      operationId: 'PutMetadata',
    },
  })
