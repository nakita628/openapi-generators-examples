import { Hono } from 'hono'
import {
  getTelephonyCredentialsHandler,
  postTelephonyCredentialsHandler,
  getTelephonyCredentialsTagsHandler,
  getTelephonyCredentialsIdHandler,
  deleteTelephonyCredentialsIdHandler,
  patchTelephonyCredentialsIdHandler,
  postTelephonyCredentialsIdActionsActionHandler,
  postTelephonyCredentialsIdTokenHandler,
} from '../routes'

export const telephonyCredentialsHandler = new Hono()
  .get(
    '/telephony_credentials',
    getTelephonyCredentialsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/telephony_credentials',
    postTelephonyCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/telephony_credentials/tags',
    getTelephonyCredentialsTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/telephony_credentials/:id',
    getTelephonyCredentialsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/telephony_credentials/:id',
    deleteTelephonyCredentialsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/telephony_credentials/:id',
    patchTelephonyCredentialsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/telephony_credentials/:id/actions/:action',
    postTelephonyCredentialsIdActionsActionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/telephony_credentials/:id/token',
    postTelephonyCredentialsIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
