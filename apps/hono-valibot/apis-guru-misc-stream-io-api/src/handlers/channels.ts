import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ChannelGetOrCreateRequestSchema,
  ChannelStopWatchingRequestSchema,
  CreateCallRequestSchema,
  DeleteChannelsRequestSchema,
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
  .post('/channels', sValidator('json', QueryChannelsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/delete', sValidator('json', DeleteChannelsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/read', sValidator('json', MarkChannelsReadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/query', sValidator('json', ChannelGetOrCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id', sValidator('json', UpdateChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/channels/:type/:id', (c) => { throw new Error('Not implemented') })
  .patch('/channels/:type/:id', sValidator('json', UpdateChannelPartialRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/call', sValidator('json', CreateCallRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/event', sValidator('json', SendEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/file',
    sValidator(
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
    sValidator('param', v.object({ type: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/hide', sValidator('json', HideChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/image',
    sValidator(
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
    sValidator('param', v.object({ type: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/message', sValidator('json', SendMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/channels/:type/:id/messages', (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/query', sValidator('json', ChannelGetOrCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/read', sValidator('json', MarkReadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/show', sValidator('json', ShowChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/stop-watching',
    sValidator('json', ChannelStopWatchingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/truncate', sValidator('json', TruncateChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channels/:type/:id/unread', sValidator('json', MarkUnreadRequestSchema), (c) => { throw new Error('Not implemented') })
