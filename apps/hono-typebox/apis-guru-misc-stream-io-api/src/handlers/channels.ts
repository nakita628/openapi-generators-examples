import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ChannelGetOrCreateRequestSchema,
  ChannelStopWatchingRequestSchema,
  CreateCallRequestSchema,
  DeleteChannelsRequestSchema,
  FileUploadRequestSchema,
  HideChannelRequestSchema,
  MarkChannelsReadRequestSchema,
  MarkReadRequestSchema,
  MarkUnreadRequestSchema,
  OnlyUserIDRequestSchema,
  QueryChannelsRequestSchema,
  SendEventRequestSchema,
  SendMessageRequestSchema,
  ShowChannelRequestSchema,
  TruncateChannelRequestSchema,
  UpdateChannelPartialRequestSchema,
  UpdateChannelRequestSchema,
} from '../components'

export const channelsHandler = new Hono()
  .post('/channels', tbValidator('json', QueryChannelsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/delete', tbValidator('json', DeleteChannelsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/read', tbValidator('json', MarkChannelsReadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/query', tbValidator('json', ChannelGetOrCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id', tbValidator('json', UpdateChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/channels/:type/:id', (c) => { throw new Error('Not implemented') })
  .patch('/channels/:type/:id', tbValidator('json', UpdateChannelPartialRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/call', tbValidator('json', CreateCallRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/event', tbValidator('json', SendEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/file', tbValidator('form', FileUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/channels/:type/:id/file',
    tbValidator('param', Type.Object({ type: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/hide', tbValidator('json', HideChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/image',
    tbValidator(
      'form',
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
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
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
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/image',
    tbValidator('param', Type.Object({ type: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/message', tbValidator('json', SendMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/channels/:type/:id/messages', (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/query',
    tbValidator('json', ChannelGetOrCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/read', tbValidator('json', MarkReadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/show', tbValidator('json', ShowChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/stop-watching',
    tbValidator('json', ChannelStopWatchingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/truncate',
    tbValidator('json', TruncateChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/unread', tbValidator('json', MarkUnreadRequestSchema), (c) => { throw new Error('Not implemented') })
