import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'file?': type('string').describe('file field'),
            'user?': OnlyUserIDRequestSchema.describe('user for the request **server side only**'),
          }),
        ).or('null'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/file',
    sValidator('param', type({ type: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/hide', sValidator('json', HideChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/image',
    sValidator(
      'form',
      type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'file?': 'string',
            'upload_sizes?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'crop?': type("'top' | 'bottom' | 'left' | 'right' | 'center'").describe(
                      'Crop mode',
                    ),
                    'height?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .describe('Target image height'),
                    'resize?': type("'clip' | 'crop' | 'scale' | 'fill'").describe('Resize method'),
                    'width?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .describe('Target image width'),
                  }),
                ).array(),
              )
              .describe('field with JSON-encoded array of image size configurations'),
            'user?': OnlyUserIDRequestSchema,
          }),
        ).or('null'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/image',
    sValidator('param', type({ type: 'string', id: 'string' })),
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
