import { Hono } from 'hono'
import {
  getChatHandler,
  postChatRegisterHandler,
  optionsChatRegisterHandler,
  postChatMessagevisibilityHandler,
  postChatUsersSetenabledHandler,
} from '../routes'

export const chatHandler = new Hono()
  .get(
    '/chat',
    getChatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/register',
    postChatRegisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/chat/register',
    optionsChatRegisterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/messagevisibility',
    postChatMessagevisibilityHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/users/setenabled',
    postChatUsersSetenabledHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
