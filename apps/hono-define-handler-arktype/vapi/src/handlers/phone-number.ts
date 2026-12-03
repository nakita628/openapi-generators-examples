import { Hono } from 'hono'
import {
  getPhoneNumberHandler,
  postPhoneNumberHandler,
  getPhoneNumberIdHandler,
  deletePhoneNumberIdHandler,
  patchPhoneNumberIdHandler,
} from '../routes'

export const phoneNumberHandler = new Hono()
  .get(
    '/phone-number',
    getPhoneNumberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone-number',
    postPhoneNumberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone-number/:id',
    getPhoneNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone-number/:id',
    deletePhoneNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone-number/:id',
    patchPhoneNumberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
