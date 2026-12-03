import { Hono } from 'hono'
import {
  getSipPhonesHandler,
  postSipPhonesHandler,
  deleteSipPhonesPhoneIdHandler,
  patchSipPhonesPhoneIdHandler,
} from '../routes'

export const sipPhonesHandler = new Hono()
  .get(
    '/sip_phones',
    getSipPhonesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sip_phones',
    postSipPhonesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sip_phones/:phoneId',
    deleteSipPhonesPhoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sip_phones/:phoneId',
    patchSipPhonesPhoneIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
