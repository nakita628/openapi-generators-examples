import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorSchema,
  ChannelGetOrCreateRequestSchema,
  ChannelStateResponseSchema,
  ChannelStopWatchingRequestSchema,
  ChannelsResponseSchema,
  CreateCallRequestSchema,
  CreateCallResponseSchema,
  DeleteChannelResponseSchema,
  DeleteChannelsRequestSchema,
  DeleteChannelsResponseSchema,
  EventResponseSchema,
  FileDeleteResponseSchema,
  FileUploadRequestSchema,
  FileUploadResponseSchema,
  GetManyMessagesResponseSchema,
  HideChannelRequestSchema,
  HideChannelResponseSchema,
  ImageUploadResponseSchema,
  MarkChannelsReadRequestSchema,
  MarkReadRequestSchema,
  MarkReadResponseSchema,
  MarkUnreadRequestSchema,
  MessageWithPendingMetadataResponseSchema,
  OnlyUserIDRequestSchema,
  QueryChannelsRequestSchema,
  ResponseSchema,
  SendEventRequestSchema,
  SendMessageRequestSchema,
  ShowChannelRequestSchema,
  ShowChannelResponseSchema,
  StopWatchingResponseSchema,
  TruncateChannelRequestSchema,
  TruncateChannelResponseSchema,
  UpdateChannelPartialRequestSchema,
  UpdateChannelPartialResponseSchema,
  UpdateChannelRequestSchema,
  UpdateChannelResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const channelsHandler = new Hono()
  .post(
    '/channels',
    describeRoute({
      description: 'Query channels with filter query',
      operationId: 'QueryChannels',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChannelsResponseSchema)) },
          },
          description: 'Channels list',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Query channels',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(QueryChannelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/delete',
    describeRoute({
      description: 'Allows to delete several channels at once asynchronously',
      operationId: 'DeleteChannels',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteChannelsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Deletes channels asynchronously',
      tags: ['Channels', 'GDPR'],
    }),
    validator('json', toStandardSchemaV1(DeleteChannelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/read',
    describeRoute({
      description:
        'Marks channels as read up to the specific message. If no channels is given, mark all channel as read',
      operationId: 'MarkChannelsRead',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MarkReadResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Mark channels as read',
      tags: ['Channels', 'Messages'],
    }),
    validator('json', toStandardSchemaV1(MarkChannelsReadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/query',
    describeRoute({
      description:
        'This method creates a channel or returns an existing one with matching attributes',
      operationId: 'GetOrCreateChannel_type_1',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChannelStateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get or create channel (type)',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(ChannelGetOrCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id',
    describeRoute({
      description: 'Change channel data',
      operationId: 'UpdateChannel',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateChannelResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Update channel',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(UpdateChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id',
    describeRoute({
      description: 'Deletes channel',
      operationId: 'DeleteChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteChannelResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete channel',
      tags: ['Channels'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:type/:id',
    describeRoute({
      description: 'Updates certain fields of the channel',
      operationId: 'UpdateChannelPartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateChannelPartialResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Partially update channel',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(UpdateChannelPartialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/call',
    describeRoute({
      description: 'Creates a call',
      operationId: 'CreateCall',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateCallResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Create a call',
    }),
    validator('json', toStandardSchemaV1(CreateCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/event',
    describeRoute({
      description: 'Sends event to the channel',
      operationId: 'SendEvent',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Send event',
      tags: ['Events'],
    }),
    validator('json', toStandardSchemaV1(SendEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/file',
    describeRoute({
      description: 'Uploads file',
      operationId: 'UploadFile',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileUploadResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Upload file',
      tags: ['Messages', 'Files'],
    }),
    validator('form', toStandardSchemaV1(FileUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/file',
    describeRoute({
      description: 'Deletes previously uploaded file',
      operationId: 'DeleteFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileDeleteResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete file',
      tags: ['Messages', 'Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: Type.String(), id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/hide',
    describeRoute({
      description: 'Marks channel as hidden for current user',
      operationId: 'HideChannel',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HideChannelResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Hide channel',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(HideChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/image',
    describeRoute({
      description: 'Uploads image',
      operationId: 'UploadImage',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageUploadResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Upload image',
      tags: ['Messages', 'Files'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            file: Type.Optional(Type.String()),
            upload_sizes: Type.Optional(
              Type.Array(
                Type.Object({
                  crop: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('top'),
                        Type.Literal('bottom'),
                        Type.Literal('left'),
                        Type.Literal('right'),
                        Type.Literal('center'),
                      ],
                      { description: 'Crop mode' },
                    ),
                  ),
                  height: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  resize: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('clip'),
                        Type.Literal('crop'),
                        Type.Literal('scale'),
                        Type.Literal('fill'),
                      ],
                      { description: 'Resize method' },
                    ),
                  ),
                  width: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                { description: 'field with JSON-encoded array of image size configurations' },
              ),
            ),
            user: Type.Optional(OnlyUserIDRequestSchema),
          }),
          Type.Null(),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/image',
    describeRoute({
      description: 'Deletes previously uploaded image',
      operationId: 'DeleteImage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileDeleteResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete image',
      tags: ['Messages', 'Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: Type.String(), id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/message',
    describeRoute({
      description: 'Sends new message to the specified channel',
      operationId: 'SendMessage',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessageWithPendingMetadataResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Send new message',
      tags: ['Messages'],
    }),
    validator('json', toStandardSchemaV1(SendMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:type/:id/messages',
    describeRoute({
      description: 'Returns list messages found by IDs',
      operationId: 'GetManyMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetManyMessagesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get many messages',
      tags: ['Messages'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/query',
    describeRoute({
      description:
        'This method creates a channel or returns an existing one with matching attributes',
      operationId: 'GetOrCreateChannel_type_id_0',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChannelStateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get or create channel (type, id)',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(ChannelGetOrCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/read',
    describeRoute({
      description: 'Marks channel as read up to the specific message',
      operationId: 'MarkRead',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MarkReadResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Mark read',
      tags: ['Channels', 'Messages'],
    }),
    validator('json', toStandardSchemaV1(MarkReadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/show',
    describeRoute({
      description: 'Shows previously hidden channel',
      operationId: 'ShowChannel',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShowChannelResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Show channel',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(ShowChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/stop-watching',
    describeRoute({
      description: 'Call this method to stop receiving channel events',
      operationId: 'StopWatchingChannel',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StopWatchingResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Stop watching channel',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(ChannelStopWatchingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/truncate',
    describeRoute({
      description: 'Truncates channel',
      operationId: 'TruncateChannel',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TruncateChannelResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Truncate channel',
      tags: ['Channels'],
    }),
    validator('json', toStandardSchemaV1(TruncateChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/unread',
    describeRoute({
      description: 'Marks channel as unread from a specific message',
      operationId: 'MarkUnread',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ResponseSchema)) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Mark unread',
      tags: ['Channels', 'Messages'],
    }),
    validator('json', toStandardSchemaV1(MarkUnreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
