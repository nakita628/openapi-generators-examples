import { Hono } from 'hono'
import {
  getVerificationsByPhoneNumberPhoneNumberHandler,
  postVerificationsByPhoneNumberPhoneNumberActionsVerifyHandler,
  postVerificationsCallHandler,
  postVerificationsFlashcallHandler,
  postVerificationsPsd2Handler,
  postVerificationsSmsHandler,
  postVerificationsWhatsappHandler,
  getVerificationsVerificationIdHandler,
} from '../routes'

export const verificationsHandler = new Hono()
  .get(
    '/verifications/by_phone_number/:phone_number',
    getVerificationsByPhoneNumberPhoneNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verifications/by_phone_number/:phone_number/actions/verify',
    postVerificationsByPhoneNumberPhoneNumberActionsVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verifications/call',
    postVerificationsCallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verifications/flashcall',
    postVerificationsFlashcallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verifications/psd2',
    postVerificationsPsd2Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verifications/sms',
    postVerificationsSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verifications/whatsapp',
    postVerificationsWhatsappHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/verifications/:verification_id',
    getVerificationsVerificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
