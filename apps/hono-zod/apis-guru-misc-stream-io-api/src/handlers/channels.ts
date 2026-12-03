import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            file: z.string().meta({ description: 'file field' }).exactOptional(),
            user: OnlyUserIDRequestSchema.meta({
              description: 'user for the request **server side only**',
            }).exactOptional(),
          })
          .nullable(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/file',
    sValidator('param', z.object({ type: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/:type/:id/hide', sValidator('json', HideChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/image',
    sValidator(
      'form',
      z.preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            file: z.string().exactOptional(),
            upload_sizes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    crop: z
                      .enum(['top', 'bottom', 'left', 'right', 'center'])
                      .meta({ description: 'Crop mode' })
                      .exactOptional(),
                    height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'Target image height' })
                      .exactOptional(),
                    resize: z
                      .enum(['clip', 'crop', 'scale', 'fill'])
                      .meta({ description: 'Resize method' })
                      .exactOptional(),
                    width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'Target image width' })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({ description: 'field with JSON-encoded array of image size configurations' })
              .exactOptional(),
            user: OnlyUserIDRequestSchema.exactOptional(),
          })
          .nullable(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/image',
    sValidator('param', z.object({ type: z.string(), id: z.string() })),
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
