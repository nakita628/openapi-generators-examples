import { Hono } from 'hono'
import {
  postChannelHandler,
  postChannelInfoHandler,
  postChannelDeleteHandler,
  postChannelSubscriberAddHandler,
  postChannelSubscriberRemoveHandler,
  postChannelSubscriberRemoveAllHandler,
  postChannelMessagesyncHandler,
  getChannelMaxMessageSeqHandler,
  getChannelLastMessageHandler,
  postChannelBlacklistAddHandler,
  postChannelBlacklistSetHandler,
  postChannelBlacklistRemoveHandler,
  postChannelBlacklistRemoveAllHandler,
  postChannelWhitelistAddHandler,
  postChannelWhitelistSetHandler,
  postChannelWhitelistRemoveHandler,
  postChannelWhitelistRemoveAllHandler,
  getChannelWhitelistHandler,
} from '../routes'

export const channelHandler = new Hono()
  .post(
    '/channel',
    postChannelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/info',
    postChannelInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/delete',
    postChannelDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/subscriber_add',
    postChannelSubscriberAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/subscriber_remove',
    postChannelSubscriberRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/subscriber_remove_all',
    postChannelSubscriberRemoveAllHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/messagesync',
    postChannelMessagesyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel/max_message_seq',
    getChannelMaxMessageSeqHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel/last_message',
    getChannelLastMessageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/blacklist_add',
    postChannelBlacklistAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/blacklist_set',
    postChannelBlacklistSetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/blacklist_remove',
    postChannelBlacklistRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/blacklist_remove_all',
    postChannelBlacklistRemoveAllHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/whitelist_add',
    postChannelWhitelistAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/whitelist_set',
    postChannelWhitelistSetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/whitelist_remove',
    postChannelWhitelistRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/whitelist_remove_all',
    postChannelWhitelistRemoveAllHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel/whitelist',
    getChannelWhitelistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
