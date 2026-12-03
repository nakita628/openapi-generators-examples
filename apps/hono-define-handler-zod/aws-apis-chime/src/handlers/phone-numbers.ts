import { Hono } from 'hono'
import {
  getPhoneNumbersPhoneNumberIdHandler,
  postPhoneNumbersPhoneNumberIdHandler,
  deletePhoneNumbersPhoneNumberIdHandler,
  getPhoneNumbersHandler,
  postPhoneNumbersPhoneNumberIdOperationRestoreHandler,
} from '../routes'

export const phoneNumbersHandler = new Hono()
  .get(
    '/phone-numbers/:phoneNumberId',
    getPhoneNumbersPhoneNumberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone-numbers/:phoneNumberId',
    postPhoneNumbersPhoneNumberIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone-numbers/:phoneNumberId',
    deletePhoneNumbersPhoneNumberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone-numbers',
    getPhoneNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone-numbers/:phoneNumberId#operation=restore',
    postPhoneNumbersPhoneNumberIdOperationRestoreHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
