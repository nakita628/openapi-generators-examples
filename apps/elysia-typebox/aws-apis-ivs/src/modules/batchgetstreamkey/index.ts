import { Elysia } from 'elysia'
import {
  BatchErrorSchema,
  BatchErrorsSchema,
  BatchGetStreamKeyResponseSchema,
  ChannelArnSchema,
  ResourceArnSchema,
  StreamKeySchema,
  StreamKeyArnSchema,
  StreamKeyValueSchema,
  StreamKeysSchema,
  TagValueSchema,
  TagsSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
} from '../../components/schemas'
import { BatchgetstreamkeyModel } from './model'

export const batchgetstreamkey = new Elysia()
  .model({
    BatchError: BatchErrorSchema,
    BatchErrors: BatchErrorsSchema,
    BatchGetStreamKeyResponse: BatchGetStreamKeyResponseSchema,
    ChannelArn: ChannelArnSchema,
    ResourceArn: ResourceArnSchema,
    StreamKey: StreamKeySchema,
    StreamKeyArn: StreamKeyArnSchema,
    StreamKeyValue: StreamKeyValueSchema,
    StreamKeys: StreamKeysSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
  })
  .post('/BatchGetStreamKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BatchgetstreamkeyModel.BatchGetStreamKeyHeaders,
    body: BatchgetstreamkeyModel.BatchGetStreamKeyBody,
    response: { 200: 'BatchGetStreamKeyResponse' },
    detail: {
      tags: [],
      description: 'Performs <a>GetStreamKey</a> on multiple ARNs simultaneously.',
      operationId: 'BatchGetStreamKey',
    },
  })
