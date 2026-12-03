import { Hono } from 'hono'
import {
  postMessageSendHandler,
  postMessageSendbatchHandler,
  postMessageSyncHandler,
  postMessageSyncackHandler,
  postMessageHandler,
  postMessageEventHandler,
  postMessageEventsyncHandler,
} from '../routes'

export const messageHandler = new Hono()
  .post(
    '/message/send',
    postMessageSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message/sendbatch',
    postMessageSendbatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message/sync',
    postMessageSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message/syncack',
    postMessageSyncackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message',
    postMessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message/event',
    postMessageEventHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message/eventsync',
    postMessageEventsyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
