import { Hono } from 'hono'
import {
  postChannelsHandler,
  postChannelsDeleteHandler,
  postChannelsReadHandler,
  postChannelsTypeQueryHandler,
  postChannelsTypeIdHandler,
  deleteChannelsTypeIdHandler,
  patchChannelsTypeIdHandler,
  postChannelsTypeIdCallHandler,
  postChannelsTypeIdEventHandler,
  postChannelsTypeIdFileHandler,
  deleteChannelsTypeIdFileHandler,
  postChannelsTypeIdHideHandler,
  postChannelsTypeIdImageHandler,
  deleteChannelsTypeIdImageHandler,
  postChannelsTypeIdMessageHandler,
  getChannelsTypeIdMessagesHandler,
  postChannelsTypeIdQueryHandler,
  postChannelsTypeIdReadHandler,
  postChannelsTypeIdShowHandler,
  postChannelsTypeIdStopWatchingHandler,
  postChannelsTypeIdTruncateHandler,
  postChannelsTypeIdUnreadHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .post(
    '/channels',
    postChannelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/delete',
    postChannelsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/read',
    postChannelsReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/query',
    postChannelsTypeQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id',
    postChannelsTypeIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:type/:id',
    deleteChannelsTypeIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channels/:type/:id',
    patchChannelsTypeIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/call',
    postChannelsTypeIdCallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/event',
    postChannelsTypeIdEventHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/file',
    postChannelsTypeIdFileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:type/:id/file',
    deleteChannelsTypeIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/hide',
    postChannelsTypeIdHideHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/image',
    postChannelsTypeIdImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:type/:id/image',
    deleteChannelsTypeIdImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/message',
    postChannelsTypeIdMessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:type/:id/messages',
    getChannelsTypeIdMessagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/query',
    postChannelsTypeIdQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/read',
    postChannelsTypeIdReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/show',
    postChannelsTypeIdShowHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/stop-watching',
    postChannelsTypeIdStopWatchingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/truncate',
    postChannelsTypeIdTruncateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:type/:id/unread',
    postChannelsTypeIdUnreadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
