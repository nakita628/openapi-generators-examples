import { Hono } from 'hono'
import {
  putPhoneNumberPhoneNumberIdContactFlowHandler,
  postPhoneNumberClaimHandler,
  getPhoneNumberPhoneNumberIdHandler,
  putPhoneNumberPhoneNumberIdHandler,
  deletePhoneNumberPhoneNumberIdHandler,
  deletePhoneNumberPhoneNumberIdContactFlowInstanceIdHandler,
  postPhoneNumberListHandler,
  postPhoneNumberSearchAvailableHandler,
} from '../routes'

export const phoneNumberHandler = new Hono()
  .put(
    '/phone-number/:PhoneNumberId/contact-flow',
    putPhoneNumberPhoneNumberIdContactFlowHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone-number/claim',
    postPhoneNumberClaimHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone-number/:PhoneNumberId',
    getPhoneNumberPhoneNumberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/phone-number/:PhoneNumberId',
    putPhoneNumberPhoneNumberIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone-number/:PhoneNumberId',
    deletePhoneNumberPhoneNumberIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone-number/:PhoneNumberId/contact-flow#instanceId',
    deletePhoneNumberPhoneNumberIdContactFlowInstanceIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/phone-number/list',
    postPhoneNumberListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone-number/search-available',
    postPhoneNumberSearchAvailableHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
