import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const channelsHandler = new Hono()
  .post(
    '/channels',
    describeRoute({
      description: 'Query channels with filter query',
      operationId: 'QueryChannels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ChannelsResponseSchema) } },
          description: 'Channels list',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', QueryChannelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/delete',
    describeRoute({
      description: 'Allows to delete several channels at once asynchronously',
      operationId: 'DeleteChannels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeleteChannelsResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', DeleteChannelsRequestSchema),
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
          content: { 'application/json': { schema: resolver(MarkReadResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', MarkChannelsReadRequestSchema),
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
          content: { 'application/json': { schema: resolver(ChannelStateResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', ChannelGetOrCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id',
    describeRoute({
      description: 'Change channel data',
      operationId: 'UpdateChannel',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UpdateChannelResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', UpdateChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id',
    describeRoute({
      description: 'Deletes channel',
      operationId: 'DeleteChannel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteChannelResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
          content: { 'application/json': { schema: resolver(UpdateChannelPartialResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', UpdateChannelPartialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/call',
    describeRoute({
      description: 'Creates a call',
      operationId: 'CreateCall',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CreateCallResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', CreateCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/event',
    describeRoute({
      description: 'Sends event to the channel',
      operationId: 'SendEvent',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EventResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', SendEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/file',
    describeRoute({
      description: 'Uploads file',
      operationId: 'UploadFile',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FileUploadResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.partial(
            v.object({
              file: v.pipe(v.string(), v.description('file field')),
              user: v.pipe(
                OnlyUserIDRequestSchema,
                v.description('user for the request **server side only**'),
              ),
            }),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/file',
    describeRoute({
      description: 'Deletes previously uploaded file',
      operationId: 'DeleteFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileDeleteResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('param', v.object({ type: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/hide',
    describeRoute({
      description: 'Marks channel as hidden for current user',
      operationId: 'HideChannel',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HideChannelResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', HideChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/image',
    describeRoute({
      description: 'Uploads image',
      operationId: 'UploadImage',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ImageUploadResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.partial(
            v.object({
              file: v.string(),
              upload_sizes: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        crop: v.pipe(
                          v.picklist(['top', 'bottom', 'left', 'right', 'center']),
                          v.description('Crop mode'),
                        ),
                        height: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description('Target image height'),
                        ),
                        resize: v.pipe(
                          v.picklist(['clip', 'crop', 'scale', 'fill']),
                          v.description('Resize method'),
                        ),
                        width: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description('Target image width'),
                        ),
                      }),
                    ),
                  ),
                ),
                v.description('field with JSON-encoded array of image size configurations'),
              ),
              user: OnlyUserIDRequestSchema,
            }),
          ),
        ),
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
          content: { 'application/json': { schema: resolver(FileDeleteResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('param', v.object({ type: v.string(), id: v.string() })),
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
            'application/json': { schema: resolver(MessageWithPendingMetadataResponseSchema) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', SendMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:type/:id/messages',
    describeRoute({
      description: 'Returns list messages found by IDs',
      operationId: 'GetManyMessages',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetManyMessagesResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
          content: { 'application/json': { schema: resolver(ChannelStateResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', ChannelGetOrCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/read',
    describeRoute({
      description: 'Marks channel as read up to the specific message',
      operationId: 'MarkRead',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MarkReadResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', MarkReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/show',
    describeRoute({
      description: 'Shows previously hidden channel',
      operationId: 'ShowChannel',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ShowChannelResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', ShowChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/stop-watching',
    describeRoute({
      description: 'Call this method to stop receiving channel events',
      operationId: 'StopWatchingChannel',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(StopWatchingResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', ChannelStopWatchingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/truncate',
    describeRoute({
      description: 'Truncates channel',
      operationId: 'TruncateChannel',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TruncateChannelResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', TruncateChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/unread',
    describeRoute({
      description: 'Marks channel as unread from a specific message',
      operationId: 'MarkUnread',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', MarkUnreadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
