import { Hono } from 'hono'
import {
  postMessengerHandler,
  getMessengerExternalIdHandler,
  deleteMessengerExternalIdHandler,
  patchMessengerExternalIdHandler,
} from '../routes'

export const messengerHandler = new Hono()
  .post(
    '/messenger',
    postMessengerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messenger/:external_id',
    getMessengerExternalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messenger/:external_id',
    deleteMessengerExternalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messenger/:external_id',
    patchMessengerExternalIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
