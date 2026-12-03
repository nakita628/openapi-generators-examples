import { Hono } from 'hono'
import {
  getMessagingProfilesHandler,
  postMessagingProfilesHandler,
  getMessagingProfilesIdHandler,
  deleteMessagingProfilesIdHandler,
  patchMessagingProfilesIdHandler,
  getMessagingProfilesIdMetricsHandler,
  getMessagingProfilesIdPhoneNumbersHandler,
  getMessagingProfilesIdShortCodesHandler,
} from '../routes'

export const messagingProfilesHandler = new Hono()
  .get(
    '/messaging_profiles',
    getMessagingProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging_profiles',
    postMessagingProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging_profiles/:id',
    getMessagingProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messaging_profiles/:id',
    deleteMessagingProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging_profiles/:id',
    patchMessagingProfilesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging_profiles/:id/metrics',
    getMessagingProfilesIdMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging_profiles/:id/phone_numbers',
    getMessagingProfilesIdPhoneNumbersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging_profiles/:id/short_codes',
    getMessagingProfilesIdShortCodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
