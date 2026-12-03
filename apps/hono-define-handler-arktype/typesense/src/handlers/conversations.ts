import { Hono } from 'hono'
import {
  getConversationsModelsHandler,
  postConversationsModelsHandler,
  getConversationsModelsModelIdHandler,
  putConversationsModelsModelIdHandler,
  deleteConversationsModelsModelIdHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .get(
    '/conversations/models',
    getConversationsModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/models',
    postConversationsModelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/models/:modelId',
    getConversationsModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/models/:modelId',
    putConversationsModelsModelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/models/:modelId',
    deleteConversationsModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
