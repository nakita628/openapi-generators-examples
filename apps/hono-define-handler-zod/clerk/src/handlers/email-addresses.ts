import { Hono } from 'hono'
import {
  postEmailAddressesHandler,
  getEmailAddressesEmailAddressIdHandler,
  deleteEmailAddressesEmailAddressIdHandler,
  patchEmailAddressesEmailAddressIdHandler,
  postEmailAddressesEmailAddressIdPrepareVerificationHandler,
  postEmailAddressesEmailAddressIdAttemptVerificationHandler,
} from '../routes'

export const emailAddressesHandler = new Hono()
  .post(
    '/email_addresses',
    postEmailAddressesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email_addresses/:email_address_id',
    getEmailAddressesEmailAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/email_addresses/:email_address_id',
    deleteEmailAddressesEmailAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/email_addresses/:email_address_id',
    patchEmailAddressesEmailAddressIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email_addresses/:email_address_id/prepare_verification',
    postEmailAddressesEmailAddressIdPrepareVerificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email_addresses/:email_address_id/attempt_verification',
    postEmailAddressesEmailAddressIdAttemptVerificationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
