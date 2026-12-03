import { Hono } from 'hono'
import {
  postMessagesMetadataFiltersHandler,
  getMessagesIDHandler,
  getMessagesIDMetadataHandler,
  postMessagesIDMetadataHandler,
  getMessagesIDMetadataCollectionsHandler,
} from '../routes'

export const messagesHandler = new Hono()
  .post(
    '/messages/metadata/filters',
    postMessagesMetadataFiltersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:ID',
    getMessagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:ID/metadata',
    getMessagesIDMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:ID/metadata',
    postMessagesIDMetadataHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:ID/metadata/collections',
    getMessagesIDMetadataCollectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
