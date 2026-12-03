import { Hono } from 'hono'
import {
  postPhoneNumbersHandler,
  getPhoneNumbersPhoneNumberIdHandler,
  deletePhoneNumbersPhoneNumberIdHandler,
  patchPhoneNumbersPhoneNumberIdHandler,
  postPhoneNumbersPhoneNumberIdPrepareVerificationHandler,
  postPhoneNumbersPhoneNumberIdAttemptVerificationHandler,
} from '../routes'

export const phoneNumbersHandler = new Hono()
  .post(
    '/phone_numbers',
    postPhoneNumbersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/:phone_number_id',
    getPhoneNumbersPhoneNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone_numbers/:phone_number_id',
    deletePhoneNumbersPhoneNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone_numbers/:phone_number_id',
    patchPhoneNumbersPhoneNumberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone_numbers/:phone_number_id/prepare_verification',
    postPhoneNumbersPhoneNumberIdPrepareVerificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone_numbers/:phone_number_id/attempt_verification',
    postPhoneNumbersPhoneNumberIdAttemptVerificationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
